# Hue Got This 🎨

> Slay the day with the right colors.

**Live demo:** https://hue-got-this.netlify.app

A curated outfit color matching tool that helps you stop guessing what colors go together for different occasions.

---

## The Problem

Most people default to the same 3 outfits not because they lack clothes, but because they lack confidence in pairing colors.

Based on a [25-respondent survey](https://forms.gle/Tqy1cavsR4PxqhwJ8) from tier-1 Indian cities:

- **88%** have avoided wearing clothes because they weren't sure what matched
- **72%** are not fully confident choosing colors for occasions
- **52%** ask friends or use trial and error to figure out combinations
- **56%** rate weddings as the hardest occasion to dress for

The real problem isn't styling, it's **confidence in pairing colors**.

---

## The Solution

Hue Got This is a zero-friction web app that curates outfit color combinations across 6 occasion categories. Users pick a vibe, tap a combo, and shop the look on Google Shopping in one click. No signup, no upload, no learning curve.

---

## Key Features

- **6 occasion categories**: Wardrobe Basics, Corporate Cool, Brunch Vibes, Festive Glow, Date Night, Party Non-Stop
- **500+ curated top + bottom combinations** built using color theory rules
- **Like button** on every combination for engagement tracking
- **One-click Shop Look flow** that opens Google Shopping with the right search query
- **Welcome popup** sets the tone on every visit
- **Shareable URLs** per occasion (`/#date-night`, `/#brunch-vibes`)
- **Mobile-optimized** layout

---

## Product Decisions

| Decision | Why |
|----------|-----|
| Curated combinations over AI generation | Quality + speed at MVP scale |
| No signup required | Remove activation friction |
| 6 occasion categories chosen from survey data | Weddings, Parties, Date Night ranked hardest |
| Gender selection at shopping step (not upfront) | Reduce decision fatigue on entry |
| Two-piece combinations only (top + bottom) | Focused MVP scope |
| Static data over dynamic generation | Fast loads, easy to scale curation |

---

## Tech Stack

- HTML, CSS, JavaScript (vanilla)
- Google Analytics 4 for event tracking
- Hosted on Netlify

---

## Metrics Tracked

**North Star Metric:** Google Search Clicks per Session

The full discovery-to-shopping funnel is instrumented with 5 custom events:

- `tab_select` - tracks which occasions get explored
- `combo_like` - taste signal
- `shop_look_open` - shopping intent
- `google_search` - conversion event (NSM)
- `welcome_dismiss` - onboarding completion

---

## Roadmap (v2)

Based on survey signals, the next features to build are:

- **Save favorites** (56% of users requested)
- **Skin tone matching** (frequent qualitative ask)
- **Festival-specific occasions** like Diwali and weddings (56% rated weddings hardest)
- **Personalization** based on past activity (44% wanted)
- **Trending combinations** of the week (52% wanted)

---

## Screenshots

**Welcome popup** — sets the tone on first visit

![Welcome popup](screenshots/pop-up.png)

**Brunch Vibes** — occasion tabs and curated combo grid

![Homepage with Brunch Vibes combo grid](screenshots/homepage.png)

**Shop this look** — gender selector and one-click Google Shopping flow

![Shop Look modal with gender selector](screenshots/shop-the-look.png)

---

## Help Shape v2 🚀

Hue Got This is a live project, and user input is directly shaping what gets built next.

If you tried the live app, I'd love your honest feedback (takes 5 minutes):

👉 **[Feedback form](https://forms.gle/2tU4e8z5DVByxP8CA)**

Your input shapes what gets built next, from features to occasions to fixes.

**Beta tester signup:** Want to try v2 first? Drop your email or Instagram handle in the feedback form.

---

## About the Builder

Built by **Manjari Vishwakarma** as a 0→1 portfolio project to validate a real user problem, ship an MVP, and learn from real users.

[LinkedIn](https://www.linkedin.com/in/manjari-vishwakarma/) | [GitHub](https://github.com/debugeverylimit)
