/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export for Amazon S3 + CloudFront hosting.
  // Redirects, clean URL rewrites, and security headers are enforced at CloudFront edge
  // (see infra/aws/cloudfront-viewer-request.js and docs/AWS_MIGRATION_RUNBOOK.md).
  output: 'export',

  // ── SEO: enforce no trailing slash so /page/ redirects to /page
  // This prevents duplicate content from both URL forms being indexed.
  trailingSlash: false,

  typescript: {
    ignoreBuildErrors: false,
  },
  images: {
    unoptimized: true,
  },
  devIndicators: {
    appIsrStatus: false,
  },
}
export default nextConfig
