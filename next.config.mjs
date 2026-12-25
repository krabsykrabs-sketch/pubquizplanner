import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

/** @type {import('next').NextConfig} */
const nextConfig = {
  // next/image is not used anywhere. This also takes the public /_next/image
  // optimizer endpoint offline (recurring critical advisories, 2026).
  images: { unoptimized: true },
  async redirects() {
    return [
      {
        // Former opengraph-image file-convention URL (cached by social sites);
        // the share image now lives at a stable /<locale>/og-image route.
        source: '/:locale/opengraph-image-:hash/:id*',
        destination: '/:locale/og-image',
        permanent: true,
      },
      {
        source: '/:locale/opengraph-image-:hash',
        destination: '/:locale/og-image',
        permanent: true,
      },
      {
        source: '/en',
        destination: '/de',
        permanent: true,
      },
      {
        source: '/en/:path*',
        destination: '/de/:path*',
        permanent: true,
      },
      {
        source: '/fragen/:slug*',
        destination: '/de/fragen/:slug*',
        permanent: true,
      },
      {
        source: '/impressum',
        destination: '/de/impressum',
        permanent: true,
      },
      {
        source: '/datenschutz',
        destination: '/de/datenschutz',
        permanent: true,
      },
      {
        source: '/credits',
        destination: '/de/credits',
        permanent: true,
      },
      {
        source: '/generator',
        destination: '/de/generator',
        permanent: true,
      },
    ];
  },
};

export default withNextIntl(nextConfig);
