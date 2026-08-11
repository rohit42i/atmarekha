export const MANGA_WORKER_URL = 'https://tiny-pond-c959.rohitbaswaraj.workers.dev';

export function mangaFileUrl(bucket, path) {
  if (!['chapter-pages', 'covers'].includes(bucket)) {
    throw new Error('Invalid manga storage bucket');
  }

  const cleanPath = String(path).replace(/^\/+/, '');
  return `${MANGA_WORKER_URL}/${bucket}/${cleanPath
    .split('/')
    .map(encodeURIComponent)
    .join('/')}`;
}
