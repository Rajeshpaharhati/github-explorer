const BASE_URL = 'https://api.github.com';

export async function fetchUser(username) {
  const res = await fetch(`${BASE_URL}/users/${username}`);
  if (!res.ok) {
    if (res.status === 404) throw new Error(`User "${username}" not found.`);
    throw new Error(`GitHub API error: ${res.status}`);
  }
  return res.json();
}

export async function fetchRepos(username) {
  const res = await fetch(
    `${BASE_URL}/users/${username}/repos?sort=updated&per_page=30`
  );
  if (!res.ok) {
    if (res.status === 404) throw new Error(`User "${username}" not found.`);
    throw new Error(`GitHub API error: ${res.status}`);
  }
  return res.json();
}
