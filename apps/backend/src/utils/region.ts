// 简单的 platform -> cluster 映射
// 参考 Riot 路由：account-v1 使用 americas/asia/europe；
// LoL 的 summoner-v4 使用平台路由（euw1、na1、kr 等）；match-v5 使用集群路由
export function getClusterForPlatform(platform: string): 'americas' | 'europe' | 'asia' {
  const p = platform.toLowerCase();
  if (['na1', 'br1', 'la1', 'la2', 'oc1'].includes(p)) return 'americas';
  if (['euw1', 'eun1', 'tr1', 'ru'].includes(p)) return 'europe';
  if (['kr', 'jp1'].includes(p)) return 'asia';
  return 'europe';
}