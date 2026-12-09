# Keys and secrets

- The guide says which key each side takes and what its variable is called. A browser takes the
  public key; a server takes the secret key. The CLI key, which uploads source maps at build time,
  is secret.
- `get_project_keys` has the public key; `create_api_key` shows a secret key's value once. Never
  ask the person to paste one.
- A public key may go in a gitignored local env file and the host's settings. A secret key goes
  only in the server or build environment: never in source, a client bundle, a committed file, or
  your reply.
- Check that a variable is set without printing it: `[ -n "$NAME" ] && echo set || echo missing`.
- Write each variable, without its value, to `.env.example` (or the app's equivalent).
- If the guide says a person creates a key, leave that step to them and say where in the handover.
- A secret key found in git history or a client bundle is leaked: tell the person, and offer to
  rotate it (`create_api_key` for the new one, then `revoke_api_key` for the old one) once they say
  yes. Removing it from the code does not un-leak it.
