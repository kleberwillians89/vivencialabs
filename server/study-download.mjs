export async function signStudy(env, fetchImpl) {
  const base = new URL(env.SUPABASE_URL);
  if (base.protocol !== 'https:' || !env.SUPABASE_SECRET_KEY || !env.MATERIALS_BUCKET || !env.STUDY_OBJECT_PATH) throw new Error('Storage configuration missing');
  const path = [env.MATERIALS_BUCKET, ...env.STUDY_OBJECT_PATH.split('/')].map(encodeURIComponent).join('/');
  const response = await fetchImpl(new URL(`/storage/v1/object/sign/${path}`, base), {
    method: 'POST', headers: { 'Content-Type': 'application/json', apikey: env.SUPABASE_SECRET_KEY, Authorization: `Bearer ${env.SUPABASE_SECRET_KEY}` },
    body: JSON.stringify({ expiresIn: 300 }), signal: AbortSignal.timeout(10000),
  });
  const result = await response.json();
  if (!response.ok || typeof result.signedURL !== 'string') throw new Error('Signing failed');
  const url = new URL(result.signedURL.startsWith('/object/') ? `/storage/v1${result.signedURL}` : result.signedURL, base);
  if (url.origin !== base.origin || !url.pathname.startsWith('/storage/v1/object/sign/')) throw new Error('Invalid signed URL');
  url.searchParams.set('download', env.STUDY_OBJECT_PATH.split('/').pop());
  return url.href;
}
