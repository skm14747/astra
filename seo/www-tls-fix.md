# Fix www TLS for astradestiny.com (AdSense blocker)

**Problem:** Certificate SAN is `astradestiny.com` only. `https://www.astradestiny.com` fails hostname verification **before** any app redirect runs.

**Already in repo (works only after cert is valid):**
- `vercel.json` host redirect: `www.astradestiny.com` → `https://astradestiny.com/$1` (301)
- `src/middleware.ts` www → apex 301

## Do this on the host (Vercel)

1. Vercel → Project → **Settings → Domains**
2. Add **`www.astradestiny.com`** if missing
3. Point DNS: `www` CNAME → `cname.vercel-dns.com` (or Vercel’s shown target)
4. Wait until Vercel shows **Valid Configuration** + certificate covering **both** apex and `www`
5. Verify:
   ```bash
   openssl s_client -connect www.astradestiny.com:443 -servername www.astradestiny.com </dev/null 2>/dev/null | openssl x509 -noout -ext subjectAltName
   curl -sI https://www.astradestiny.com/ | head -5
   ```
   Expect SAN includes `www.astradestiny.com` and a **301/308** to `https://astradestiny.com/`.

Do **not** submit AdSense until step 5 passes in a normal browser with no certificate warning.
