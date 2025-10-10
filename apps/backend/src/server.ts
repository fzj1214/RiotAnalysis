import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { riotService } from './services/riot';
import { getClusterForPlatform } from './utils/region';
import { invokeClaudeMessages } from './services/bedrock';

dotenv.config();

const app = express();
const PORT = process.env.PORT ? Number(process.env.PORT) : 3001;

app.use(express.json());
app.use(cors({ origin: '*'}));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// 根据召唤师名称获取 Summoner 信息（platform region: na1/euw1/kr 等）
app.get('/api/summoner/by-name', async (req, res) => {
  try {
    const name = String(req.query.name || '');
    const region = String(req.query.region || 'euw1');
    if (!name) return res.status(400).json({ error: 'name is required' });

    const apiKey = process.env.RIOT_API_KEY;
    if (!apiKey) return res.status(500).json({ error: 'RIOT_API_KEY not configured' });

    const summoner = await riotService.getSummonerByName(region, name, apiKey);
    res.json(summoner);
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'unknown error' });
  }
});

// 根据 Summoner 名称获取近期比赛 ID 列表（match-v5 需要大区集群 americas/europe/asia）
app.get('/api/matches/by-name', async (req, res) => {
  try {
    const name = String(req.query.name || '');
    const region = String(req.query.region || 'euw1'); // platform region
    const count = Number(req.query.count || 5);
    if (!name) return res.status(400).json({ error: 'name is required' });

    const apiKey = process.env.RIOT_API_KEY;
    if (!apiKey) return res.status(500).json({ error: 'RIOT_API_KEY not configured' });

    const summoner = await riotService.getSummonerByName(region, name, apiKey);
    const cluster = getClusterForPlatform(region);
    const matchIds = await riotService.getMatchIdsByPuuid(cluster, summoner.puuid, count, apiKey);
    res.json({ matchIds, cluster, region, puuid: summoner.puuid });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'unknown error' });
  }
});

// 根据比赛 ID 获取比赛详情（需要 cluster）
app.get('/api/matches/:id', async (req, res) => {
  try {
    const id = String(req.params.id);
    const cluster = String(req.query.cluster || 'europe');
    const apiKey = process.env.RIOT_API_KEY;
    if (!apiKey) return res.status(500).json({ error: 'RIOT_API_KEY not configured' });

    const match = await riotService.getMatchById(cluster, id, apiKey);
    res.json(match);
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'unknown error' });
  }
});

// 基于 Bedrock 的 AI 建议（示例）：传入 prompt，返回模型输出
app.post('/api/ai/suggest', async (req, res) => {
  try {
    const prompt = String(req.body?.prompt || '');
    if (!prompt) return res.status(400).json({ error: 'prompt is required' });

    const modelId = process.env.BEDROCK_MODEL_ID || 'anthropic.claude-3-haiku-20240307-v1:0';
    const result = await invokeClaudeMessages(modelId, prompt);
    res.json({ modelId, output: result.output });
  } catch (err: any) {
    res.status(500).json({ error: err?.message || 'unknown error' });
  }
});

app.listen(PORT, () => {
  console.log(`[backend] server started on http://localhost:${PORT}`);
});