# NeelStack AWS Migration Runbook (S3 + CloudFront + Route 53 + ACM + GitHub Actions)

This runbook captures the exact AWS infrastructure setup and DNS cutover checklist matching the static Next.js build (`./out`) configured in `next.config.mjs`.

## 1. Prerequisites & GitHub Repository Variables
Before provisioning, ensure you have:
- An authenticated AWS CLI session (`aws login` or `aws sso login`).
- **Cloudflare DNS Export** (export all `A`, `AAAA`, `CNAME`, `MX`, `TXT`, and `SRV` records first so company email `contact@neelstack.com` and domain verifications never drop).
- Lower Cloudflare DNS TTLs to `60s–300s` at least 24 hours before DNS cutover.

Set the following **GitHub Repository Variables** (`Settings -> Secrets and variables -> Actions -> Variables`):
- `NEXT_PUBLIC_SITE_URL`: `https://neelstack.com`
- `NEXT_PUBLIC_FORM_ENDPOINT`: *(e.g. `https://api.web3forms.com/submit` or Formspree endpoint)*
- `NEXT_PUBLIC_WEB3FORMS_KEY`: *(if using Web3Forms)*
- `GOOGLE_SITE_VERIFICATION`: *(optional if not using DNS TXT verification)*
- `AWS_DEPLOY_ROLE_ARN`: IAM OIDC deploy role ARN created below
- `AWS_S3_BUCKET`: `neelstack-website-prod` (or your chosen bucket name)
- `CLOUDFRONT_DISTRIBUTION_ID`: CloudFront Distribution ID created below
- `ENABLE_INDEXNOW_DEPLOY_PING`: `'true'` (optional, pings Bing IndexNow after `main` deploys)

---

## 2. AWS Provisioning Checklist

### A. Private S3 Bucket (`us-east-1` or `ap-south-1` — versioning enabled)
- Create bucket with **Block all public access = ON** and **Bucket Versioning = ON** (enables instant object rollback).
- Do **not** enable S3 Static Website Hosting; CloudFront accesses the REST endpoint privately via **Origin Access Control (OAC)**.

### B. ACM SSL Certificate (MUST be in `us-east-1`)
1. In AWS Certificate Manager (**`us-east-1` N. Virginia**), request a public certificate for:
   - `neelstack.com`
   - `www.neelstack.com`
2. Choose **DNS Validation**.
3. Copy the CNAME validation record(s) into Cloudflare temporarily **and** into Route 53 so the certificate reaches **`Issued`** status before DNS cutover.

### C. CloudFront Function (`viewer-request`)
1. Open **CloudFront -> Functions -> Create function** (`neelstack-url-rewrite-and-redirects`, runtime **`cloudfront-js-2.0`**).
2. Paste [infra/aws/cloudfront-viewer-request.js](file:///d:/NeelStack/website/infra/aws/cloudfront-viewer-request.js).
3. Publish the function.

### D. CloudFront Response Headers Policy
Create a Response Headers Policy (`neelstack-security-headers`) setting:
- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `Referrer-Policy: strict-origin-when-cross-origin`
- `Permissions-Policy: camera=(), microphone=(), geolocation=()`
- `Strict-Transport-Security: max-age=31536000; includeSubDomains`

### E. CloudFront Distribution
1. **Origin:** Private S3 bucket (`*.s3.<region>.amazonaws.com`) with **Origin Access Control (OAC)** (`Signing behavior: Sign requests`). Update the S3 bucket policy using CloudFront's generated `AWS:SourceArn` policy statement.
2. **Default Cache Behavior:**
   - Viewer protocol policy: **Redirect HTTP to HTTPS**
   - Allowed HTTP methods: **GET, HEAD**
   - Compress objects automatically: **Yes** (`gzip` + `brotli`)
   - Cache policy: **CachingOptimized** (`Origin` honors `Cache-Control` headers set by `deploy-aws.yml`)
   - Response headers policy: `neelstack-security-headers`
   - Function associations (`Viewer request`): `neelstack-url-rewrite-and-redirects`
3. **Alternate Domain Names (CNAMEs):** `neelstack.com`, `www.neelstack.com`
4. **Custom SSL Certificate:** Select the `Issued` ACM certificate from `us-east-1`.
5. **Custom Error Responses (Critical for SEO — No Soft 404):**
   - HTTP Error Code `403` -> Customize Error Response: Yes -> Response Page Path: `/404.html` -> **HTTP Response Code: `404`**
   - HTTP Error Code `404` -> Customize Error Response: Yes -> Response Page Path: `/404.html` -> **HTTP Response Code: `404`**

### F. GitHub Actions OIDC Role (No Static Access Keys)
1. In **IAM -> Identity providers**, ensure `https://token.actions.githubusercontent.com` (audience `sts.amazonaws.com`) exists.
2. Create an IAM role trusting `repo:NeelStack/website:*` (or scoped to `ref:refs/heads/main`) with least-privilege permissions:
   - `s3:ListBucket`, `s3:GetObject`, `s3:PutObject`, `s3:DeleteObject` scoped to `arn:aws:s3:::<AWS_S3_BUCKET>` and `arn:aws:s3:::<AWS_S3_BUCKET>/*`
   - `cloudfront:CreateInvalidation` scoped to `arn:aws:cloudfront::<ACCOUNT_ID>:distribution/<CLOUDFRONT_DISTRIBUTION_ID>`

---

## 3. Direct-to-Prod Pre-Cutover Testing, GoDaddy Cutover & Rollback

### A. Pre-Cutover Verification (Before Changing GoDaddy Nameservers)
1. **Do NOT change GoDaddy nameservers until CloudFront is created and ACM SSL (`us-east-1`) is `ISSUED`.**
2. Once `deploy-aws.yml` pushes `./out` (or after running `node infra/aws/complete-cloudfront-setup.mjs`), test directly on `https://<dist-id>.cloudfront.net/`:
   - Confirm homepage (`/`), `/services`, `/products/dhruvaos`, `/blog/...`, `/sitemap.xml`, `/robots.txt`, and `/nonexistent-test -> HTTP 404` work cleanly.
3. Verify exact production custom-domain behavior (`neelstack.com`, `www` -> apex `301`, `/team` -> `/about#leadership` `301`, security headers, SSL certificate) **before public DNS changes**:
   ```powershell
   $cfIp = (Resolve-DnsName <dist-id>.cloudfront.net -Type A | Select-Object -First 1).IPAddress
   curl.exe -I --resolve neelstack.com:443:$cfIp https://neelstack.com/
   curl.exe -I --resolve www.neelstack.com:443:$cfIp https://www.neelstack.com/services/
   curl.exe -I --resolve neelstack.com:443:$cfIp https://neelstack.com/team
   curl.exe -I --resolve neelstack.com:443:$cfIp https://neelstack.com/nonexistent-test-page
   ```
   *(Optional for full browser inspection before cutover: temporarily map `<cfIp> neelstack.com www.neelstack.com` in `C:\Windows\System32\drivers\etc\hosts` as Administrator, browse `https://neelstack.com`, then delete those lines.)*

### B. GoDaddy -> AWS Route 53 Cutover (Direct to Prod)
1. Verify Route 53 Hosted Zone `Z09137031G3VMRX0A0KAB` directly before switching registrar NS:
   ```powershell
   nslookup neelstack.com ns-1336.awsdns-39.org
   nslookup -type=mx neelstack.com ns-1336.awsdns-39.org
   ```
2. In **GoDaddy -> My Domains -> `neelstack.com` -> DNS -> Nameservers -> Change Nameservers -> "I'll use my own nameservers"**, replace the existing Cloudflare nameservers (`dion.ns.cloudflare.com`, `rayne.ns.cloudflare.com`) with:
   - `ns-1336.awsdns-39.org`
   - `ns-493.awsdns-61.com`
   - `ns-1005.awsdns-61.net`
   - `ns-1771.awsdns-29.co.uk`

### C. Post-Cutover Verification & Rollback
- Verify live DNS & HTTP responses (`nslookup -type=ns neelstack.com`, `https://neelstack.com`, `www -> apex` 301, `/team -> /about#leadership` 301, security headers), send a test email to `contact@neelstack.com`, submit a live form inquiry, and run `pnpm run submit:indexnow -- --all`.
- Keep Vercel + Cloudflare intact for 48–72 hours before decommissioning.
- **Rollback:**
  - *Content rollback:* Re-run the previous green commit in GitHub Actions or restore S3 object versions + invalidate CloudFront `/*`.
  - *DNS rollback:* Point GoDaddy nameservers back to Cloudflare (`dion.ns.cloudflare.com`, `rayne.ns.cloudflare.com`) to restore Vercel immediately.

---

## 4. Provisioned Production Resources (Account `974913402736`) & GoDaddy Cutover

### Live Provisioned Infrastructure (`NeelStack` Prod Account `974913402736`)
- **CloudFront Distribution:** `E1O3MWN0A41111` -> `https://d2o8ztcvn6pd58.cloudfront.net` *(Status: `Deployed`; Aliases bound: `neelstack.com`, `www.neelstack.com`; ACM SSL attached)*
- **S3 Bucket (`ap-south-1`):** `neelstack-website-prod-974913402736` *(Block Public Access ON, Versioning ON, AES-256, latest `./out` synced)*
- **CloudFront OAC:** `neelstack-website-s3-oac` (`E2OUZWQL36RCVL`)
- **CloudFront Function (`LIVE`):** `arn:aws:cloudfront::974913402736:function/neelstack-url-rewrite-and-redirects`
- **CloudFront Response Headers Policy:** `neelstack-security-headers` (`d6662625-f2e1-4fc3-a691-36206a1120d2`)
- **ACM Certificate (`us-east-1`):** `arn:aws:acm:us-east-1:974913402736:certificate/2bed0299-5415-4de7-b6c1-14330f2d21f4` *(Status: **`ISSUED`** — validated in Cloudflare + Route 53)*
- **Route 53 Hosted Zone:** `Z09137031G3VMRX0A0KAB` (`neelstack.com.` — **20 records synced**)
  - Contains `A`/`AAAA` Aliases -> `d2o8ztcvn6pd58.cloudfront.net.`, preserved `MX` (`secureserver.net`), `SPF`, `google-site-verification`, `openai-business-profile`, `_dmarc`, `email`, `secureserver1._domainkey`, `secureserver2._domainkey`, `_autodiscover._tcp`, `_domainconnect`, `resend._domainkey`, `send.neelstack.com`, and both ACM validation CNAMEs.
  - **Route 53 NameServers:**
    - `ns-1336.awsdns-39.org`
    - `ns-493.awsdns-61.com`
    - `ns-1005.awsdns-61.net`
    - `ns-1771.awsdns-29.co.uk`
- **IAM OIDC Deploy Role:** `arn:aws:iam::974913402736:role/neelstack-github-actions-website-prod`
- **GitHub Repo Variables (`NeelStack/website`):** `AWS_DEPLOY_ROLE_ARN`, `AWS_S3_BUCKET`, `CLOUDFRONT_DISTRIBUTION_ID`, `NEXT_PUBLIC_SITE_URL`

### Final Go-Live Steps (Only User / Registrar Actions Remaining)
1. **Switch GoDaddy Nameservers to Route 53:**
   - In **GoDaddy -> My Domains -> `neelstack.com` -> DNS -> Nameservers -> Change Nameservers -> "I'll use my own nameservers"**, replace Cloudflare's (`dion.ns.cloudflare.com`, `rayne.ns.cloudflare.com`) with:
     `ns-1336.awsdns-39.org`, `ns-493.awsdns-61.com`, `ns-1005.awsdns-61.net`, `ns-1771.awsdns-29.co.uk`.
2. **Optional — Configure Inline Form Endpoint & IndexNow Ping:**
   - Add GitHub repository variables `NEXT_PUBLIC_FORM_ENDPOINT` (and `NEXT_PUBLIC_WEB3FORMS_KEY` if using Web3Forms) and `ENABLE_INDEXNOW_DEPLOY_PING=true` in `NeelStack/website`.
3. **Commit & Push Code to `main`:**
   - Commit and push your branch updates into `main` so [deploy-aws.yml](file:///d:/NeelStack/website/.github/workflows/deploy-aws.yml) stays synced with what is already live on S3.
4. **Verify Live Cutover & Decommission Old Setup (After 48–72h):**
   - Confirm `nslookup -type=ns neelstack.com` resolves to `awsdns`, test email to `contact@neelstack.com`, run `pnpm run submit:indexnow -- --all`, and check Google Search Console.
   - Remove `neelstack.com` / archive Vercel project `website` (`prj_COg2TMzEqAgPfad50A2F0WZtwYZ8` — **keep `toolvines`**), delete only the `neelstack.com` Cloudflare zone (`408345d45bb1e36ac8800e63e359f727` — **keep `toolvines.com`**), delete legacy GitHub secrets (`RESEND_API_KEY`, etc.), and delete unused draft `neelstack-*` resources in `445137568583`.

