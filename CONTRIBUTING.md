# Contributing

Useful contributions, most useful first:

1. **A result that still looks generic.** Open an issue with your request and a screenshot. These drive most changes.
2. **A check that is wrong.** Send the smallest page that shows it.
3. **A world, product or kind for the library** in `skills/find-ui-references/library`. A world needs a real source and a way it could work as an interface, in one sentence. A product needs a published, openly licensed package. Run `node tools/check-library.mjs` after changing products.
4. **A motion pattern or a layout** you have seen work in a shipped product, with a link to that product.

## Set up

```bash
git clone https://github.com/aprian1337/ui-skills && cd ui-skills
npm install
npx playwright install chromium
npm test
```

To try your copy in Claude Code, run `claude --plugin-dir .` from this folder.

## Changing a skill

- Give a reason with each instruction. Agents follow a reason into cases the rule did not foresee.
- Prefer a mechanism with numbers to an adjective.
- Do not add a rule that only bans a look. Models move to the next most common one. Say where the better choice comes from.
- Keep each `SKILL.md` short enough to read in one go, and put details in `references/`.
- Run the same request with and without your change, with the same model, and put both screenshots in the pull request.

## Changing a script

- No dependencies besides Playwright.
- "Broken" means someone cannot use or read the page. A matter of looks is a "tell". If the script cannot be sure, it is a "note".
- Add a case to `tests/`. A new tell must stay quiet on every page in `examples/` that is meant to pass.
- `browser.mjs` exists three times so that each skill works alone. Keep the copies the same; a test checks.
