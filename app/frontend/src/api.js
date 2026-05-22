const BASE = '/api';

async function request(method, path, body) {
  const opts = {
    method,
    headers: { 'Content-Type': 'application/json' }
  };
  if (body !== undefined) opts.body = JSON.stringify(body);

  const res = await fetch(`${BASE}${path}`, opts);
  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || `HTTP ${res.status}`);
  }
  return res.json();
}

export const getHabits = () => request('GET', '/habits');
export const createHabit = (name, description) => request('POST', '/habits', { name, description });
export const deleteHabit = (id) => request('DELETE', `/habits/${id}`);
export const toggleCompletion = (habitId, date, isCurrentlyCompleted) =>
  request(isCurrentlyCompleted ? 'DELETE' : 'POST', `/completions/${habitId}/${date}`);
