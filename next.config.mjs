/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      // הדומיין של ה-WordPress שלך (ה־staging מהצילום)
      { protocol: 'https', hostname: 'mindsetjewelry6.wpcomstaging.com' },

      // אופציונלי: אם WP מגיש תמונות דרך ה-CDN של wp.com (Jetpack),
      // הוסף גם את הדומיינים הבאים כדי להימנע משגיאת "host not configured":
      { protocol: 'https', hostname: 'i0.wp.com' },
      { protocol: 'https', hostname: 'i1.wp.com' },
      { protocol: 'https', hostname: 'i2.wp.com' }
    ]
  }
};

export default nextConfig;
