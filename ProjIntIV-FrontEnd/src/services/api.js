import Constants from 'expo-constants';
import { Platform } from 'react-native';

function getBaseUrl() {
  if (Platform.OS === 'web') {
    return 'http://localhost:8080';
  }

  if (Platform.OS === 'android') {
    return 'http://10.0.2.2:8080';
  }

  const hostUri =
    Constants.expoConfig?.hostUri ||
    Constants.manifest2?.extra?.expoClient?.hostUri ||
    Constants.manifest?.debuggerHost;

  const host = hostUri?.split(':')[0];
  return host ? `http://${host}:8080` : 'http://localhost:8080';
}

const BASE_URL = getBaseUrl();
const TIMEOUT_MS = 8000;

async function request(method, path, body) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  const options = {
    method,
    headers: { 'Content-Type': 'application/json' },
    signal: controller.signal,
  };
  if (body) options.body = JSON.stringify(body);

  try {
    const response = await fetch(`${BASE_URL}${path}`, options);
    clearTimeout(timer);

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const message = data.erro || 'Erro na requisição';
      throw new Error(message);
    }
    return data;
  } catch (e) {
    clearTimeout(timer);
    if (e.name === 'AbortError') {
      throw new Error('Tempo esgotado. Verifique se o servidor está rodando.');
    }
    throw e;
  }
}

const api = {
  get: (path) => request('GET', path),
  post: (path, body) => request('POST', path, body),
  put: (path, body) => request('PUT', path, body),
  delete: (path) => request('DELETE', path),
};

export default api;
