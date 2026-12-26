# badminton-worker

Cloudflare Worker source backup for the badminton system.

## Role

This Worker acts as the API gateway between the badminton PWA and Google Apps Script web apps. It handles browser CORS preflight requests and forwards requests to the configured Apps Script endpoint.

For POST requests, a JSON payload with `target: "store"` is routed to the store Apps Script endpoint. Other requests use the default Apps Script endpoint.

## Cloudflare environment variables

Configure these variables in the Cloudflare Worker environment. Do not commit their values to this repository.

| Variable | Purpose |
| --- | --- |
| `APPS_SCRIPT_URL` | Default Google Apps Script web app endpoint |
| `STORE_APPS_SCRIPT_URL` | Store-related Google Apps Script web app endpoint |
| `ALLOW_ORIGIN` | Allowed browser origin for CORS responses; defaults to `*` when unset |

## Deployment boundary

This repository is a source-code backup and review location. Changes here do not automatically update or deploy the Cloudflare Worker. Production deployment and Cloudflare environment configuration remain separate operations.

## Source

`worker.js` is preserved from the Worker source supplied for this backup. No behavior changes are included in this initial backup.
