# Zainab's portfolio

Next.js (static export), Tailwind CSS, Motion, and an AI chat assistant that runs as a Netlify Function.

## Edit your details

Everything is in two files, and the chatbot reads the same ones:

- `src/content/profile.ts`: intro, services, process, skills, contact links
- `src/content/projects.ts`: projects

`npm run check:todo` lists every placeholder that is still left.

## Run it

```bash
npm install
npm run dev        # the site only, http://localhost:3000
npm run dev:chat   # the site and the chatbot, http://localhost:8888
```

The chatbot needs a Claude API key from https://platform.claude.com. Copy `.env.example` to `.env` and put it there. Never commit it.

## Publish on Netlify

1. Fill in the placeholders and run `npm run build`.
2. Import the repository in Netlify. `netlify.toml` holds the settings.
3. Add `ANTHROPIC_API_KEY` under the site's environment variables.
4. Set a monthly spend limit in the Claude Console. The chat's rate limit is per visitor, so it doesn't cap the total cost.
5. In the deploy log, check that the rate limit rule for `/api/chat` was applied.

The model is set at the top of `netlify/functions/chat.mts`.
