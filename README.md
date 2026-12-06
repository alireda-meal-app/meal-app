# meal-app source (recovered 2026-12-06)

The original build files were lost when the sandbox was reset. What is here now is
recovered from the live Worker.

- deployed.js      the deployed bundle pulled from the Cloudflare API. THIS IS THE
                   SOURCE OF TRUTH for the server code (worker/router, Room Durable
                   Object, auth, push). Everything else is extracted from it.
- app.html         the page HTML (extracted from the `var HTML = ` literal)
- account.js       the account/login overlay (extracted from `var PWA_ACCOUNT_JS`)
- sw.js            the service worker (extracted from `var PWA_SW`)
- jsread.py        reads JS string/template literals (handles surrogate pairs)
- build.py         re-embeds app.html / account.js / sw.js into deployed.js and
                   writes deploy/worker.js
- deploy/          wrangler.jsonc (DO binding ROOMS + D1 binding DB) and worker.js

Deploy:
  cd /tmp/meal/deploy
  CLOUDFLARE_API_TOKEN=$(cat /tmp/cf_token.txt) CLOUDFLARE_ACCOUNT_ID=efc857f9aba06e3ea796db83aa24fcf4 \
    npx --yes wrangler@4 deploy

Editing the server code: edit deployed.js directly (it is readable JS), then run
build.py so the UI files stay in sync. Editing the UI: edit app.html/account.js/sw.js,
run build.py.

/tmp/cf_token.txt is a workspace-local file and disappears with the sandbox. If it
is gone, create a new token at dash.cloudflare.com/profile/api-tokens (Workers
Scripts:Edit + D1:Edit) and save it back to that path.
