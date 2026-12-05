import { pacificDay } from './schedule.mjs';
const secret = process.env.REFRESH_SECRET;
if (!secret || secret.length < 32) throw new Error('Required workflow settings are missing');
// The site no longer displays program search results. Refresh only the shared
// channel uploads and YouTube popular list, without using search quota.
const refreshed = await fetch('https://broadcast-channel-guide.pages.dev/api/scheduled-video-refresh', {
  method: 'POST', headers: { Authorization: `Bearer ${secret}`, 'Content-Type': 'application/json' },
  body: JSON.stringify({ day: pacificDay(), searchesReserved: 0 })
});
if (!refreshed.ok) throw new Error(`Video refresh failed (${refreshed.status})`);
const outcome = await refreshed.json();
if (!outcome.refreshed) throw new Error('YouTube feed was unavailable; previous data was retained');
console.log('Scheduled refresh completed without program searches');
