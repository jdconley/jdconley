# JD Conley

Product-oriented engineering leader. I build software people want.

- **[Website](https://www.jdconley.com)**
- **[LinkedIn](https://www.linkedin.com/in/jdconley)**
- **[X / Twitter](https://twitter.com/wackie)**
- **[Hacker News](https://news.ycombinator.com/user?id=jconley)**

Based in **South Lake Tahoe, CA**. I’ve been shipping software for **25+ years**. I’m a **Y Combinator alum**, and I lead **Meanwhile**.

## What I do

- **Engineering leadership**: building and coaching teams that ship
- **Architecture**: pragmatic systems that scale without over-engineering
- **Product + execution**: tight feedback loops, measurable outcomes
- **Hard problems**: performance, reliability, observability, “this is on fire”

## Highlights

- **Meanwhile**: I started it in 2026 and lead it. Websites, apps, and back office tools for small businesses, nonprofits and local government, kept current.
- **AfterHour** Head of Engineering, 2022 to 2026. Consumer finance social, AI trading, AI product development workflows.
- **Brava**: VP and Head of Software Engineering. Complex consumer IoT + custom Linux OS; acquired in 2019 by [Middleby](https://www.google.com/finance/quote/MIDD:NASDAQ) (`$MIDD`).
- **RealCrowd**: Co-founder / CTO. Direct commercial real estate investing marketplace (YC Summer 2013).
- **Disney / Playdom**: Principal engineer; shipped profitable games and platform tech.

## How I work (principles)

- **First principles**: start with the real problem, not the default solution
- **Serve the customer**: build what people want, not what engineers want
- **Don’t over-engineer**: keep optionality, ship, then iterate
- **Ship often**: feedback is the engine
- **Assume good intentions**: fix systems and communication before blame
- **Over-communicate**: alignment beats heroics

## What I’m up to now

I started **[Meanwhile](https://meanwhile.so)** in 2026. We build websites, apps, and back office tools for the people SaaS forgot: small businesses run by their owners. Restaurants, charters, dog trainers, CRE syndicators. The folks who've been stuck with templates for thirty years because a real shop wanted a year of their revenue. With AI, a small team can ship a fully branded stack in days and keep it current month after month. We build for nonprofits and local government too.

We're making custom software affordable for owner-operators today. The bigger bet is that everyone in every business gets software built for how they actually work.

Need something built? [Start a project with Meanwhile](https://meanwhile.so/contact).

I also make my own apps through my company, [Conley Chaos](https://conleychaos.com/apps). There are four of them right now, and the code for all of them is on GitHub. Plowdown and Spike Jam are on the App Store in the US and many other countries, and Scorebug Live and Pounce are in the US store.

- **[Plowdown](https://plowdown.conleychaos.com)** is a snowblower game. Eight or more machines share one map, and everything you clear turns your color. Throw your snow at rivals to jam them, and keep going to bury them. It plays in any web browser, and it's free [on the App Store](https://apps.apple.com/app/id6849408307) for iPhone and iPad, with no ads, nothing to buy and no account. [Code](https://github.com/jdconley/snowblowergame).
- **[Scorebug Live](https://scorebug.live)** streams volleyball with the score on screen. Each team gets one link for its schedule, scores and live video, so the grandparents can watch in a browser. Film from an iPhone or iPad, and keep score on the camera, an Apple Watch or a second phone. It's [on the App Store](https://apps.apple.com/app/id6835267544). Scoring, recording and watching are free, every team gets a free trial stream, and after that streaming needs a plan. [Code](https://github.com/jdconley/scorebug).
- **[Spike Jam](https://spikejam.com)** is arcade volleyball where you hit the ball so hard the floor breaks. One tap to play, an eight-chapter story, and you can yell at the ref. It's free [on the App Store](https://apps.apple.com/app/id6839752535) for iPhone and iPad, with no ads and nothing to buy. [Code](https://github.com/jdconley/spike-jam).
- **[Pounce](https://play.conleychaos.com)** is family game night, every night. Five games, plus four new puzzles every day that are the same for the whole family. Put the table on the TV and each phone holds just its own cards. It's [on the App Store](https://apps.apple.com/app/id6829560061) for iPhone, iPad and Apple TV, and it plays in any web browser. New players get 14 days to host, guests join free, and Pounce Pass covers the rest. [Code](https://github.com/jdconley/pounce).

## Recent projects

- **[A Better Time](https://www.jdconley.com/a-better-time)**: A gentler clock that follows the sun. Explore your location’s optimal time.
- **[wodbrains](https://github.com/jdconley/wodbrains)**: Builds a smart timer from any workout: paste text, drop a screenshot, share a URL, or describe what you want.
- **[deadhand](https://github.com/jdconley/deadhand)**: Remote command and control for Cursor AI local agents.
- **[jdconley](https://github.com/jdconley/jdconley)**: This repo: jdconley.com plus build-in-public logs and tooling.

## How this repo is “built in public”

My site publishes real build artifacts (plans + redacted transcripts) so you can inspect the process end-to-end:

- [https://www.jdconley.com/how-this-is-built](https://www.jdconley.com/how-this-is-built)

Local commits auto-refresh website log artifacts through a Husky `pre-commit` hook (`pnpm run logs:sync:site` + staged log outputs). For a one-off bypass, use `HUSKY=0 git commit ...`.

If you’re here for the code and workflows, see `DEVELOPING.md`.
