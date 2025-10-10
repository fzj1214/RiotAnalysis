import axios from 'axios';

const RIOT_BASES = {
  summoner: (platform: string) => `https://${platform}.api.riotgames.com/lol/summoner/v4`,
  match: (cluster: string) => `https://${cluster}.api.riotgames.com/lol/match/v5`,
};

export const riotService = {
  async getSummonerByName(platform: string, name: string, apiKey: string) {
    const url = `${RIOT_BASES.summoner(platform)}/summoners/by-name/${encodeURIComponent(name)}`;
    const { data } = await axios.get(url, {
      headers: { 'X-Riot-Token': apiKey },
    });
    return data;
  },

  async getMatchIdsByPuuid(cluster: string, puuid: string, count: number, apiKey: string) {
    const url = `${RIOT_BASES.match(cluster)}/matches/by-puuid/${encodeURIComponent(puuid)}/ids?count=${count}`;
    const { data } = await axios.get(url, {
      headers: { 'X-Riot-Token': apiKey },
    });
    return data as string[];
  },

  async getMatchById(cluster: string, matchId: string, apiKey: string) {
    const url = `${RIOT_BASES.match(cluster)}/matches/${encodeURIComponent(matchId)}`;
    const { data } = await axios.get(url, {
      headers: { 'X-Riot-Token': apiKey },
    });
    return data;
  },
};