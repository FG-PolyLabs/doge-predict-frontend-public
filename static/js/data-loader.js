// Fetches a JSON file: tries GitHub raw first, falls back to GCS.
async function loadJsonData(filename) {
  const { gcsBucket, githubDataRepo } = window.DATA_CONFIG || {};

  // --- Try GitHub raw ---
  if (githubDataRepo) {
    const githubUrl = `https://raw.githubusercontent.com/${githubDataRepo}/main/${filename}?t=${Date.now()}`;
    try {
      const res = await fetch(githubUrl);
      if (res.ok) return await res.json();
      console.warn(`[data-loader] GitHub returned ${res.status} for ${filename}, falling back to GCS`);
    } catch (e) {
      console.warn(`[data-loader] GitHub fetch threw for ${filename}:`, e);
    }
  }

  // --- Fall back to GCS ---
  if (!gcsBucket) throw new Error('DATA_CONFIG.gcsBucket is not set');
  const gcsUrl = `https://storage.googleapis.com/${gcsBucket}/${filename}?t=${Date.now()}`;
  const gcsRes = await fetch(gcsUrl);
  if (!gcsRes.ok) throw new Error(`GCS fetch failed for ${filename}: ${gcsRes.status}`);
  return await gcsRes.json();
}
