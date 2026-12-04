# Supabase health check

GitHub Actions checks the existing public Bahloul Grill menu read every six hours,
at 00:37, 06:37, 12:37 and 18:37 UTC. It can also be run using **Run workflow**.
It runs on GitHub, independently of the website and the owner's computer.

The workflow uses repository variables `SUPABASE_URL` and
`SUPABASE_PUBLISHABLE_KEY`. The latter must be a public `sb_publishable_` key.
No service-role key, user login, package installation, database writes or policy
changes are needed. Each run calls the existing read-only `get_public_menu_bootstrap`
RPC once using POST, with a 20-second timeout and
no retries. Direct table access remains revoked. The current response is about
28 KB (roughly 3.4 MB per month at four checks daily); no images are downloaded.
A non-200 response or empty menu fails the run in the Actions log.

To disable it, open Actions → Supabase health check → Disable workflow.
If the public key is rotated, update the repository variable too.

## Limits

- This reduces inactivity risk; it does not guarantee uptime or replace backups.
- GitHub may delay scheduled jobs. In public repositories, GitHub automatically
  disables scheduled workflows after 60 days without repository activity. Check
  the workflow status and re-enable it if GitHub disables it.
- Supabase can still pause a free project; paid plans exclude inactivity pausing.
- Failure notification delivery depends on the owner's GitHub notification settings.

Sources:
- https://supabase.com/docs/guides/platform/free-project-pausing
- https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows#schedule
