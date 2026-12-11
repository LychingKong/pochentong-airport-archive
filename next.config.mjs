/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // The browser reuses a page it loaded in the last 30 seconds, so going
    // back to it is instant instead of waiting for the server again.
    // router.refresh() (after an edit, delete or sign-in/out) clears this.
    staleTimes: { dynamic: 30 },
  },
};
export default nextConfig;
