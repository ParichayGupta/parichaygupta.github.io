/** @type {import('next').NextConfig} */
const isGithubActions = process.env.GITHUB_ACTIONS === 'true';
const isStaticExport = isGithubActions || process.env.NEXT_EXPORT === 'true';
const repoName = process.env.GITHUB_REPOSITORY?.split('/')[1] || '';
const isUserSite = repoName.endsWith('.github.io');

const explicitBasePath = process.env.NEXT_PUBLIC_BASE_PATH?.trim();
const rawBasePath =
  explicitBasePath && explicitBasePath.length > 0
    ? explicitBasePath
    : isGithubActions && repoName && !isUserSite
      ? `/${repoName}`
      : '';
const basePath = rawBasePath && rawBasePath !== '/' ? rawBasePath.replace(/\/$/, '') : '';

const resolvedApiUrl = (
  process.env.VITE_API_URL ||
  process.env.NEXT_PUBLIC_API_URL ||
  ''
)
  .trim()
  .replace(/\/$/, '');

const nextConfig = {
  distDir: process.env.NEXT_DIST_DIR || '.next',
  output: isStaticExport ? 'export' : undefined,
  trailingSlash: isStaticExport,
  basePath: basePath || undefined,
  assetPrefix: basePath ? `${basePath}/` : undefined,
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
    VITE_API_URL: resolvedApiUrl,
    NEXT_PUBLIC_API_URL: resolvedApiUrl,
  },
  images: {
    unoptimized: true,
  },
  experimental: {
    cpus: 1,
    webpackBuildWorker: false,
  },
};

export default nextConfig;
