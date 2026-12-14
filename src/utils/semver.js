/**
 * Utilitas pembanding versi Semantic Versioning (major.minor.patch).
 */

export function normalizeVersion(version) {
  return String(version || '')
    .trim()
    .replace(/^v/i, '')
    .split('-')[0]
    .trim();
}

/**
 * Mengembalikan 1 jika a > b, -1 jika a < b, 0 jika sama.
 */
export function compareVersions(a, b) {
  const pa = normalizeVersion(a).split('.').map(n => parseInt(n, 10) || 0);
  const pb = normalizeVersion(b).split('.').map(n => parseInt(n, 10) || 0);
  const len = Math.max(3, pa.length, pb.length);
  for (let i = 0; i < len; i++) {
    const va = pa[i] || 0;
    const vb = pb[i] || 0;
    if (va > vb) return 1;
    if (va < vb) return -1;
  }
  return 0;
}

/**
 * Parse payload rilis terbaru dari GitHub Releases API terhadap versi lokal aktif.
 */
export function parseGithubRelease(data, currentVersion) {
  const current = normalizeVersion(currentVersion || '0.0.0');
  const latestVersion = normalizeVersion(data?.tag_name || data?.name || '');
  const cmp = latestVersion ? compareVersions(latestVersion, current) : 0;
  const assets = Array.isArray(data?.assets) ? data.assets : [];
  const zipAsset =
    assets.find(a => /-extension\.zip$/i.test(String(a?.name || ''))) ||
    assets.find(a => /\.zip$/i.test(String(a?.name || '')));

  return {
    success: Boolean(latestVersion),
    currentVersion: current,
    latestVersion,
    tagName: String(data?.tag_name || latestVersion),
    hasUpdate: cmp > 0,
    isAheadOfRemote: cmp < 0,
    releaseUrl: String(data?.html_url || 'https://github.com/Abubkr12/Mentari-Unpam/releases/latest'),
    zipDownloadUrl: String(zipAsset?.browser_download_url || ''),
    zipFileName: String(zipAsset?.name || ''),
    releaseNotes: String(data?.body || '').slice(0, 600),
    publishedAt: data?.published_at || '',
    checkedAt: Date.now(),
    fromCache: false
  };
}
