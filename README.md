# Dexa AI

Clinic Review Engine funnel for Martha Ozokwelu. GLP-1 and peptide clinic owners.

## Design system

One system across every route: paper `#f3efe6`, sheet `#faf7f0`, ink `#1c211d`, pine `#2f6b58`. Outfit for display, Newsreader italic for the conceptual line, DM Mono for kickers and numbers.

## Routes

| Path | Purpose |
|---|---|
| `/` | Landing. Every CTA goes to `/book` |
| `/book` | 50/50 split to `/book-a` or `/book-b` |
| `/book-a` | Calendar only |
| `/book-b` | VSL slides, then calendar |
| `/go` | Alias to `/book` |
| `/thank-you` | Prep + pre-call deck |
| `/letter` | Sales letter |
| `/slides` | Deck index |
| `/slides/vsl` | Fullscreen VSL |
| `/slides/precall` | Fullscreen pre-call |
| `/privacy` | Privacy |
| `/terms` | Terms |

Calendar URL lives in `src/data.ts` as `GHL_BOOKING_CALENDAR_URL`. Empty until Martha's GHL calendar is wired. The designed placeholder collects name, email, and phone, then mailtos `ecomnozok@gmail.com`.

## Local

```
bun install
bun run dev
```
