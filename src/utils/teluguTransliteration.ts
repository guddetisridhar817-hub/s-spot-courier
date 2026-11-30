import {API} from '@/src/site';

const transliterationCache = new Map<string, string>();

export async function transliterateWordToTelugu(word: string): Promise<string> {
  const clean = word.trim();
  if (!clean || !/^[a-zA-Z]{1,40}$/.test(clean)) {
    return word;
  }

  const cacheKey = clean.toLowerCase();
  const cached = transliterationCache.get(cacheKey);
  if (cached) {
    return cached;
  }

  try {
    const res = await fetch(`${API}/transliterate?text=${encodeURIComponent(clean)}`);
    if (res.ok) {
      const data = (await res.json()) as {suggestion?: string};
      if (data.suggestion && data.suggestion !== clean) {
        transliterationCache.set(cacheKey, data.suggestion);
        return data.suggestion;
      }
    }
  } catch {
    // Fall through to direct request attempt
  }

  try {
    const res = await fetch(
      `https://inputtools.google.com/request?text=${encodeURIComponent(
        clean
      )}&itc=te-t-i0-und&num=1&cp=0&cs=1&ie=utf-8&oe=utf-8`
    );
    if (res.ok) {
      const data = (await res.json()) as unknown;
      if (
        Array.isArray(data) &&
        data[0] === 'SUCCESS' &&
        Array.isArray(data[1]) &&
        Array.isArray(data[1][0]) &&
        Array.isArray(data[1][0][1]) &&
        typeof data[1][0][1][0] === 'string'
      ) {
        const result = data[1][0][1][0];
        transliterationCache.set(cacheKey, result);
        return result;
      }
    }
  } catch {
    // Keep original word when offline or unreachable
  }

  return word;
}
