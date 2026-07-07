# Quote Builder

A stateless proposal generator for freelancers. Fill one form, get a five-section English proposal, and print it to an A4 PDF straight from the browser.

## What it produces

1. Cover and project overview
2. Quote: line items with hours, rate, and a computed total
3. Timeline with milestones
4. Terms: payment schedule, revision rounds, and out-of-scope handling
5. About me and contact details

## How it works

- Everything runs in the browser. No accounts, no database, no saved data. Refreshing the page clears the form.
- The proposal is built by filling a fixed template with your input. There is no AI involved.
- The PDF comes from your browser's Print to PDF, styled with print CSS for clean A4 page breaks.

## Run locally

```
npm run dev
```

Then open the printed URL. The app is plain HTML, CSS, and JavaScript in `public/`, so any static file server works.

## Deploy

Deploys to Vercel as a static site. `vercel.json` points the output at `public/`.

## Credits

Built with Claude Code and ai-workbench.
