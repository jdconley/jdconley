---
title: The Snowblower Game That Never Worked
date: 2026-12-22
slug: snowblower-game-that-never-worked
description: "I started a snowblower game quite a long time ago and it never worked. This month I threw away the code and had Claude start over. It's called Plowdown, and you can play it now."
tags:
  - games
  - rust
  - ai
draft: false
ogImage: /blog-assets/og/snowblower-game-that-never-worked-v1.jpg
ogImageAlt: "PLOWDOWN. A polar bear in ski goggles drives a red ride-on snowblower down a snowy mountain."
---

I started a snowblower game quite a long time ago. It never worked.

This month I threw away all the code and had Claude start over from the original design. I asked for an .io-style game that runs on the web and as a native iPhone app. Agents wrote the code. I played it and pushed back.

It works now. It started out as "Snowblower" and ended up as Plowdown.

![A polar bear in ski goggles and a red scarf drives a red ride-on snowblower through deep snow.](/blog-assets/plowdown/polar-bear.jpg)

## How it plays

Eight or more snowblowers share one map. Everything you clear turns your color. Clear a zone and it pays points, shared by everyone who helped. You start with a shovel and work up to a big ride-on.

All that snow has to go somewhere. (I live in South Lake Tahoe. This is not a theoretical problem.) In the game you throw it at your rivals. That jams them. Keep going and you bury them.

![A round of Plowdown. A pink ride-on sits in a cleared pink zone, with messages that say "You buried Black Ice Walt" and "You jammed Cocoa Norm".](/blog-assets/plowdown/buried.jpg)

After about two minutes the sun comes out. Everything melts and the bonfires pay double. Then it's over. A round takes about two and a half minutes.

![Late in the same round. Snowblowers throw snow across a map covered in color, under a message that says "Sun's out! Bonfires pay 2×".](/blog-assets/plowdown/sun.jpg)

One thumb steers and the chute aims itself. There are three maps: Maple Street, The Courtyards, and MegaMart.

## My cursor was in the wrong place

One of my notes was about steering on desktop. It used the mouse, and I didn't like it. My cursor kept being in unexpected places. So I asked how the snake games do it.

Now it's keyboard first, and the mouse just points the way.

## One set of rules

I also asked for Rust instead of TypeScript. There is one set of game rules, written in Rust, and it runs in three places: on the server (a Cloudflare Worker with Durable Objects), in the browser as WebAssembly, and in the native iOS app.

The drawing is WebGL on the web and Metal on iOS. The sounds are all synthesized in code. There are no audio files.

The code is [on GitHub](https://github.com/jdconley/snowblowergame), under the MIT license.

## Go play it

Plowdown runs in any browser right now. Play online and bots fill the empty machines, or play offline. Send a friend the link and they join from their browser.

It's free. No ads, nothing to buy, no account, and it doesn't collect any data. The iPhone and iPad app is [on the App Store](https://apps.apple.com/app/id6849408307).

[Go clear some snow →](https://plowdown.conleychaos.com)
