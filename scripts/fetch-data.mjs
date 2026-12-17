// Fetches GitHub and LeetCode stats into src/data/live.json before a build.
// Each source is fetched on its own: if one fails, its last saved values are
// kept, so the site still builds with slightly older numbers.
//
//   GITHUB_TOKEN=... node scripts/fetch-data.mjs
//
// In GitHub Actions the workflow passes its own GITHUB_TOKEN, which sees only
// public activity, the same as a visitor to github.com/isaacpua.

import { readFileSync, writeFileSync } from 'node:fs';

const GITHUB_USER = 'isaacpua';
const LEETCODE_USER = 'isaacpua';
const OUT = new URL('../src/data/live.json', import.meta.url);

const previous = (() => {
  try {
    return JSON.parse(readFileSync(OUT, 'utf8'));
  } catch {
    return {};
  }
})();

async function github() {
  const token = process.env.GITHUB_TOKEN;
  if (!token) throw new Error('GITHUB_TOKEN is not set');
  const headers = {
    Authorization: `Bearer ${token}`,
    'User-Agent': 'isaacpua.com build',
  };

  const gql = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { ...headers, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      query: `query($login: String!) {
        user(login: $login) {
          followers { totalCount }
          contributionsCollection {
            contributionCalendar {
              totalContributions
              weeks { contributionDays { date contributionCount } }
            }
          }
        }
      }`,
      variables: { login: GITHUB_USER },
    }),
  }).then((r) => r.json());
  if (!gql.data?.user) throw new Error(JSON.stringify(gql.errors ?? gql));
  const user = gql.data.user;
  const cal = user.contributionsCollection.contributionCalendar;

  const repos = await fetch(
    `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=pushed`,
    { headers },
  ).then((r) => {
    if (!r.ok) throw new Error(`repos HTTP ${r.status}`);
    return r.json();
  });

  const own = repos.filter(
    (r) => !r.fork && !r.private && r.name.toLowerCase() !== GITHUB_USER,
  );
  const languages = {};
  for (const r of own) {
    if (r.language) languages[r.language] = (languages[r.language] ?? 0) + 1;
  }

  return {
    totalContributions: cal.totalContributions,
    followers: user.followers.totalCount,
    publicRepos: own.length,
    days: cal.weeks
      .flatMap((w) => w.contributionDays)
      .map((d) => [d.date, d.contributionCount]),
    languages: Object.entries(languages)
      .sort((a, b) => b[1] - a[1])
      .map(([name, count]) => ({ name, count })),
    repos: own.map((r) => ({
      name: r.name,
      description: r.description ?? '',
      url: r.html_url,
      homepage: r.homepage || '',
      language: r.language ?? '',
      stars: r.stargazers_count,
      forks: r.forks_count,
      pushedAt: r.pushed_at,
      archived: r.archived,
    })),
  };
}

async function leetcode() {
  const res = await fetch('https://leetcode.com/graphql', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Referer: 'https://leetcode.com',
      'User-Agent': 'Mozilla/5.0 (isaacpua.com build)',
    },
    body: JSON.stringify({
      query: `query($u: String!) {
        allQuestionsCount { difficulty count }
        matchedUser(username: $u) {
          profile { ranking }
          submitStatsGlobal { acSubmissionNum { difficulty count } }
          userCalendar { streak totalActiveDays submissionCalendar }
          languageProblemCount { languageName problemsSolved }
        }
        recentAcSubmissionList(username: $u, limit: 8) { title titleSlug timestamp }
      }`,
      variables: { u: LEETCODE_USER },
    }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const { data, errors } = await res.json();
  if (!data?.matchedUser) throw new Error(JSON.stringify(errors));
  const u = data.matchedUser;
  const solved = Object.fromEntries(
    u.submitStatsGlobal.acSubmissionNum.map((d) => [d.difficulty, d.count]),
  );
  const total = Object.fromEntries(
    data.allQuestionsCount.map((d) => [d.difficulty, d.count]),
  );
  const calendar = JSON.parse(u.userCalendar.submissionCalendar || '{}');

  return {
    ranking: u.profile.ranking,
    streak: u.userCalendar.streak,
    activeDays: u.userCalendar.totalActiveDays,
    solved: {
      all: solved.All ?? 0,
      easy: solved.Easy ?? 0,
      medium: solved.Medium ?? 0,
      hard: solved.Hard ?? 0,
    },
    total: {
      all: total.All ?? 0,
      easy: total.Easy ?? 0,
      medium: total.Medium ?? 0,
      hard: total.Hard ?? 0,
    },
    days: Object.entries(calendar)
      .map(([ts, n]) => [
        new Date(Number(ts) * 1000).toISOString().slice(0, 10),
        Number(n),
      ])
      .sort((a, b) => (a[0] < b[0] ? -1 : 1)),
    languages: u.languageProblemCount
      .sort((a, b) => b.problemsSolved - a.problemsSolved)
      .map((l) => ({ name: l.languageName, count: l.problemsSolved })),
    recent: data.recentAcSubmissionList.map((s) => ({
      title: s.title,
      url: `https://leetcode.com/problems/${s.titleSlug}/`,
      date: new Date(Number(s.timestamp) * 1000).toISOString().slice(0, 10),
    })),
  };
}

const out = { ...previous };
let failed = 0;
for (const [key, fn] of Object.entries({ github, leetcode })) {
  try {
    out[key] = { ...(await fn()), fetchedAt: new Date().toISOString() };
    console.log(`${key}: updated`);
  } catch (err) {
    failed++;
    console.warn(`${key}: kept previous data (${err.message})`);
  }
}
writeFileSync(OUT, JSON.stringify(out, null, 2) + '\n');
if (failed === 2 && !previous.github) process.exit(1);
