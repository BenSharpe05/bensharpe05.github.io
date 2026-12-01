# Connecting Cloudflare Pages (one-time setup)

This gives the site a live address and a **preview link for every pull request**. It takes about
10 minutes and is free. You only do this once.

## 1. Create a Cloudflare account

1. Go to https://dash.cloudflare.com/sign-up and sign up with your email.
2. Verify your email address from the message Cloudflare sends.
3. If it asks what you want to do, skip the "add a domain" step. You don't need a domain yet.

## 2. Create the Pages project

1. In the Cloudflare dashboard, open **Workers & Pages** in the left sidebar
   (it may be under **Compute**).
2. Click **Create**, then choose the **Pages** tab, then **Import an existing Git repository**
   (the button may say **Connect to Git**). Don't pick "Workers" or "Upload assets".
3. Click **Connect GitHub**. A GitHub window opens:
   - Choose your account (**BenSharpe05**).
   - Choose **Only select repositories** and pick **bensharpe05.github.io**.
   - Click **Install & Authorize**.
4. Back in Cloudflare, select **bensharpe05.github.io** and click **Begin setup**.

## 3. Build settings

Fill in the form exactly like this:

| Setting | Value |
| --- | --- |
| Project name | `bensharpe` (this becomes `bensharpe.pages.dev`; if taken, try `ben-sharpe`) |
| Production branch | `main` |
| Framework preset | **Astro** |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | leave empty |

Open **Environment variables (advanced)** and add one variable:

| Variable name | Value |
| --- | --- |
| `NODE_VERSION` | `22.23.5` |

Click **Save and Deploy**. The first build takes 1 to 2 minutes.

> The first build runs on `main`, which only has the README until the foundations pull request
> is merged, so it may fail or show an empty page. That's expected. The pull request's own
> preview build is the one to look at.

## 4. Check preview links are on

1. In your new project, go to **Settings → Builds** (or **Builds & deployments**).
2. Under **Preview branch control** (it may be called **Branch deployments**), make sure it says
   **All non-production branches**.
3. Make sure **Pull request comments** (if shown) is enabled.

## 5. Tell Claude the address

Reply in the thread with the address Cloudflare shows (e.g. `https://bensharpe.pages.dev`).
If it isn't `bensharpe.pages.dev`, Claude will update `astro.config.mjs` to match.

## What happens from now on

- Every pull request gets a comment from Cloudflare with a **preview link** within a couple of
  minutes. Click it to see the change live before approving.
- Merging a pull request into `main` updates the live site automatically.
- If a Cloudflare build fails, the pull request shows a red ✗ next to "Cloudflare Pages".
