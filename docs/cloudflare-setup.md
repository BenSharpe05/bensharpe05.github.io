# Connecting Cloudflare (one-time setup)

This gives the site a live address and a **preview link on every pull request**. It takes about
10 minutes and is free. You only do this once.

The site runs on **Cloudflare Workers** (Cloudflare's current way to host sites). Its older
product, Pages, is now labelled "legacy", so we don't use it.

## 1. Create a Cloudflare account

1. Go to https://dash.cloudflare.com/sign-up and sign up with your email.
2. Verify your email address from the message Cloudflare sends.
3. If it asks you to add a domain, skip it. You don't need a domain yet.

## 2. Connect the GitHub repository

1. In the Cloudflare dashboard, open **Workers & Pages** in the left sidebar
   (it may sit under **Compute**).
2. Click **Create application**. You'll see **Make something new**.
3. Click **Connect GitHub**. Don't click "Continue to Pages" at the bottom.
4. A GitHub window opens:
   - Choose your account (**BenSharpe05**).
   - Choose **Only select repositories** and pick **portfolio**.
   - Click **Install & Authorize**.
5. Back in Cloudflare, select **portfolio** from the list.

## 3. Build settings

Fill in the form like this. Anything not listed, leave as it is.

| Setting | Value |
| --- | --- |
| Project name | `bensharpe` (must be exactly this; it matches `wrangler.jsonc` in the code) |
| Build command | `npm run build` |
| Deploy command | `npx wrangler deploy` (usually filled in already) |
| Enable preview builds | ticked (under **Advanced settings**; usually already on) |
| Preview command | `npx wrangler preview` (usually filled in already) |
| Protect with Cloudflare Access | leave unticked, so preview links open without a login |
| Path / root directory | leave as `/` |

Also under **Advanced settings**, add one **build variable**:

| Variable name | Value |
| --- | --- |
| `NODE_VERSION` | `22.23.5` |

Click **Deploy**.

> The first build runs on `main`, which only has the README until the foundations pull request
> is merged, so it will probably fail. That's expected and harmless. The pull request's own
> preview build is the one to look at.

## 4. Check that preview builds are on

1. Open your new **bensharpe** Worker, then **Settings → Build**.
2. Make sure preview builds are still enabled (this setting may be labelled **Enable preview
   builds** or **Builds for non-production branches**).
3. Under **Domains & Routes**, make sure the **workers.dev** address is enabled. Preview links
   need it. Since launch, the site's code forwards visitors on that address to bensharpe.dev.

## 5. Tell Claude the address

On the Worker's overview page you'll see an address like
`https://bensharpe.<your-name>.workers.dev`. Reply in the thread with it, and Claude will put it
in the site's settings.

## What happens from now on

- Every pull request gets a comment from Cloudflare with a **preview link**. Click it to see the
  change live before approving.
- Merging a pull request into `main` updates the live site automatically.
- If a Cloudflare build fails, the pull request shows a red ✗ next to the Cloudflare check.
- At launch, your own domain (e.g. `bensharpe.dev`) gets attached to the same Worker.
