export async function api(path, method = 'GET', body, signal) {
  const response = await fetch('/api' + path, {
    method, signal, credentials: 'same-origin',
    headers: { 'Content-Type': 'application/json', 'X-Date-App': '1' },
    body: method === 'GET' ? undefined : JSON.stringify(body ?? {}),
  });
  const data = await response.json().catch(() => null);
  if (response.status === 401 && !path.startsWith('/auth/')) window.dispatchEvent(new Event('date:expired'));
  if (!response.ok) throw new Error(data?.error || 'Không thể kết nối máy chủ');
  return data;
}
