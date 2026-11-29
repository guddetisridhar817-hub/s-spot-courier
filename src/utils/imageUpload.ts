export function getSafeImageDataUrl(raw?: string | null): string | null {
  if (!raw || typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  if (trimmed.length > 2_500_000) return null;
  if (!/^data:image\/(?:jpeg|jpg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(trimmed)) {
    return null;
  }
  return trimmed;
}

export async function compressImageFileToDataUrl(file: File): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('దయచేసి కేవలం ఫోటో ఫైల్ (JPG/PNG/WebP) మాత్రమే ఎంచుకోండి.');
  }
  if (file.size > 10 * 1024 * 1024) {
    throw new Error('ఫోటో సైజ్ 10MB కంటే తక్కువగా ఉండాలి.');
  }

  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('ఫోటో చదవడంలో లోపం జరిగింది.'));
      }
    };
    reader.onerror = () => reject(new Error('ఫోటో చదవడంలో లోపం జరిగింది.'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const el = new Image();
    el.onload = () => resolve(el);
    el.onerror = () => reject(new Error('చెల్లని ఇమేజ్ ఫైల్.'));
    el.src = rawDataUrl;
  });

  const maxSide = 960;
  let targetW = img.naturalWidth || img.width;
  let targetH = img.naturalHeight || img.height;

  if (targetW > maxSide || targetH > maxSide) {
    if (targetW >= targetH) {
      targetH = Math.round((targetH * maxSide) / targetW);
      targetW = maxSide;
    } else {
      targetW = Math.round((targetW * maxSide) / targetH);
      targetH = maxSide;
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, targetW);
  canvas.height = Math.max(1, targetH);
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('బ్రౌజర్ ఇమేజ్ ప్రాసెసింగ్ సపోర్ట్ చేయలేదు.');
  }
  ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

  const compressed = canvas.toDataURL('image/jpeg', 0.8);
  const safe = getSafeImageDataUrl(compressed);
  if (!safe) {
    throw new Error('ఫోటో కంప్రెస్ చేయడంలో లోపం జరిగింది.');
  }
  return safe;
}
