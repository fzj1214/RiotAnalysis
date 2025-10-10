import React, { useState } from 'react';
import { postAISuggest } from '@/services/api';

export const AISuggestPage: React.FC = () => {
  const [prompt, setPrompt] = useState('帮我根据最近 5 场比赛给出上分建议');
  const [modelId, setModelId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [output, setOutput] = useState<string | null>(null);

  const onSubmit = async () => {
    setError(null);
    setOutput(null);
    try {
      setLoading(true);
      const resp = await postAISuggest(prompt, modelId || undefined);
      setOutput(resp.data?.output || JSON.stringify(resp.data, null, 2));
    } catch (e: any) {
      setError(e?.response?.data?.error || e?.message || '请求失败');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-black text-white px-4 py-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">AI 上分建议</h1>

        <textarea
          className="w-full h-40 p-3 rounded bg-gray-800 border border-gray-700 mb-3"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
        />

        <input
          className="w-full p-2 rounded bg-gray-800 border border-gray-700 mb-3"
          placeholder="可选：指定模型 ID（默认使用后端环境变量）"
          value={modelId}
          onChange={(e) => setModelId(e.target.value)}
        />

        <button
          onClick={onSubmit}
          className="px-4 py-2 rounded bg-green-600 hover:bg-green-700 disabled:opacity-50"
          disabled={loading || !prompt.trim()}
        >
          生成建议
        </button>

        {error && <div className="mt-4 text-red-400">{error}</div>}

        {loading && <div className="mt-4">生成中...</div>}

        {output && (
          <div className="mt-6 bg-white/10 p-4 rounded">
            <h2 className="text-xl font-semibold mb-2">AI 输出</h2>
            <pre className="text-sm whitespace-pre-wrap">{output}</pre>
          </div>
        )}
      </div>
    </div>
  );
};