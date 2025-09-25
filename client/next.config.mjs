/** @type {import('next').NextConfig} */
const nextConfig = {
      images: {
        remotePatterns: [
          {
            protocol: 'https', // Specify the protocol (e.g., 'https')
            hostname: 'example.com', // The exact hostname of the external domain
            port: '', // Optionally specify a port if needed
            pathname: '/account123/**', // Optionally specify a path pattern
          },
          {
            protocol: 'https',
            hostname: 'images.unsplash.com', // Another example domain
          },
        ],
      },
      
    };
export default nextConfig;
