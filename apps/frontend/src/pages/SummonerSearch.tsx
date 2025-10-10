import React, { useState } from 'react';
import { getSummonerByName, getMatchesByName, getMatchById } from '@/services/api';

const PLATFORMS = ['euw1', 'eun1', 'na1', 'kr', 'jp1', 'br1', 'la1', 'la2', 'oc1', 'tr1', 'ru'];

export const SummonerSearch: React.FC = () => {
  const [name, setName] = useState('');
  const [region, setRegion] = useState('euw1');
  const [count, setCount] = useState(5);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [summoner, setSummoner] = useState<any | null>(null);
  const [matchInfo, setMatchInfo] = useState<{ matchIds: string[]; cluster: string } | null>(null);
  const [selectedMatch, setSelectedMatch] = useState<any | null>(null);

  const onSearch = async () => {
    setError(null);
    setSelectedMatch(null);
    try {
      setLoading(true);
      const s = await getSummonerByName(name.trim(), region);
      setSummoner(s.data);
      const m = await getMatchesByName(name.trim(), region, count);
      setMatchInfo({ matchIds: m.data.matchIds, cluster: m.data.cluster });
    } catch (e: any) {
      setError(e?.response?.data?.error || e?.message || '请求失败');
    } finally {
      setLoading(false);
    }
  };

  const onSelectMatch = async (id: string) => {
    setError(null);
    try {
      setLoading(true);
      if (!matchInfo) return;
      const resp = await getMatchById(id, matchInfo.cluster);
      setSelectedMatch(resp.data);
    } catch (e: any) {
      setError(e?.response?.data?.error || e?.message || '请求失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white px-4 py-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">召唤师查询</h1>
        <div className="flex flex-col sm:flex-row gap-3 mb-4">
          <input
            className="flex-1 px-3 py-2 rounded bg-gray-800 border border-gray-700"
            placeholder="召唤师名称"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <select
            className="px-3 py-2 rounded bg-gray-800 border border-gray-700"
            value={region}
            onChange={(e) => setRegion(e.target.value)}
          >
            {PLATFORMS.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
          <input
            type="number"
            min={1}
            max={20}
            className="w-24 px-3 py-2 rounded bg-gray-800 border border-gray-700"
            value={count}
            onChange={(e) => setCount(Number(e.target.value))}
            placeholder="场次"
          />
          <button
            onClick={onSearch}
            className="px-4 py-2 rounded bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
            disabled={loading || !name.trim()}
          >
            查询
          </button>
        </div>

        {error && <div className="mb-4 text-red-400">{error}</div>}

        {loading && <div className="mb-4">加载中...</div>}

        {summoner && (
          <div className="mb-6 bg-white/10 p-4 rounded">
            <h2 className="text-xl font-semibold mb-2">召唤师信息</h2>
            <pre className="text-sm whitespace-pre-wrap">{JSON.stringify(summoner, null, 2)}</pre>
          </div>
        )}

        {matchInfo && (
          <div className="mb-6 bg-white/10 p-4 rounded">
            <h2 className="text-xl font-semibold mb-2">最近比赛（cluster: {matchInfo.cluster}）</h2>
            <ul className="space-y-2">
              {matchInfo.matchIds.map((id) => (
                <li key={id} className="flex items-center justify-between">
                  <span className="text-sm truncate mr-3">{id}</span>
                  <button
                    className="px-3 py-1 rounded bg-yellow-600 hover:bg-yellow-700"
                    onClick={() => onSelectMatch(id)}
                  >
                    查看详情
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {selectedMatch && (
          <div className="mb-6 bg-white/10 p-4 rounded">
            <h2 className="text-xl font-semibold mb-2">比赛详情</h2>
            <pre className="text-sm whitespace-pre-wrap">{JSON.stringify(selectedMatch, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  );
};