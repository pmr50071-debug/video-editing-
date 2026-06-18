/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['localhost', 'editpro-ai.s3.amazonaws.com'],
    remotePatterns: [
      { protocol: 'https', hostname: '**' }
    ]
  },
  experimental: {
    serverActions: true
  },
  webpack: (config) => {
    config.module.rules.push({
      test: /\.wasm$/,
      type: 'webassembly/async'
    });
    return config;
  }
};

module.exports = nextConfig;