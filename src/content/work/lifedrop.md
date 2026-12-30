---
title: LifeDrop
summary: A blood donor network that lives inside WhatsApp, because that is where families already ask for help.
role: Founder and CEO
tags: ['WhatsApp', 'AI', 'health-tech', 'product']
status: live
year: 2026
liveUrl: https://lifedropcm.site/
cover: ../../assets/covers/lifedrop.png
featured: true
order: 1
metrics: ['Live, about 200 users so far', '3rd place, MTN YaMo Pitch Season 4 South West regionals', 'Inherits the Ayodah network: 3 partner hospitals']
---

## Problem

When a hospital in Cameroon runs out of blood, the search falls on the family. Door to door, call by call, while the clock runs. The blood usually exists. It is somewhere in the same city, walking around in a stranger's veins. Nobody can find it in time.

## Why it matters

That reframe is the whole company. Blood is not scarce here. It is unfindable. Scarcity is a tragedy you accept. Findability is a coordination problem, and coordination is something you can build. Every hour spent searching door to door is an hour a ward is waiting on a transfusion it cannot schedule around.

## My role

Founder and CEO. I built the product and run the WhatsApp side of the operation day to day. The hospital relationships are the ones that carried over from Ayodah, not new ones I had to build from nothing.

## Stack

The bot runs on Node.js and the WhatsApp Cloud API, with Postgres for donors and requests and WhatsApp Flows for the forms. Gemini answers general donor questions but cannot see screening data.

## Challenges

Ayodah was a real platform with real traction, and it died at the install screen. People downloaded it once and never opened it again. Meanwhile the requests never stopped arriving in my personal WhatsApp at every hour of the night.

We spent a year arguing with our own users about where they should ask for help. Then we stopped arguing and moved to where they already were.

## Screenshots

This one-minute video walks through a blood request. The bot's messages are its own wording, shortened. The names, answers and donors are sample data.

<video controls playsinline preload="none" poster="/video/lifedrop-whatsapp-demo.jpg" aria-label="LifeDrop WhatsApp demo, with music and no speech" style="width:100%;aspect-ratio:16/9;border-radius:1rem"><source src="/video/lifedrop-whatsapp-demo.mp4" type="video/mp4"></video>

You can [try the bot on WhatsApp](https://wa.me/237686001785) or read more at [lifedropcm.site](https://lifedropcm.site/). It is a real service, so please only confirm a request if someone needs blood.

These are earlier screens from a test number: registering as a donor, then logging a request and getting matched donors in Buea.

![LifeDrop on a WhatsApp test number: the welcome menu and donor registration flow](/work/lifedrop/whatsapp-register.jpg)
![LifeDrop on a WhatsApp test number: a returning donor logs a blood request with blood type, city, hospital and urgency](/work/lifedrop/whatsapp-request.jpg)

## Architecture

LifeDrop is Ayodah's donor network, its hospitals, and every lesson that project taught me, rebuilt inside WhatsApp.

- The ward confirms the need first. No donor is ever alerted for a request nobody verified.
- Matching donors get one message: right blood type, nearby, already screened. Yes or no. Nothing else.
- The donor goes to the ward and clinicians do the medicine. We coordinate, we never touch the blood.
- No app, no login, works on low data, English and French.

Payment runs on MTN MoMo, on the requester's own PIN, receipted and traceable. Donors are paid nothing for blood, which is both the law and the thing that keeps supply safe. The coordination fee covers transport, a meal, screening, and the messaging costs, and it is only charged when a donor says yes. Families who cannot pay are not turned away.

## Outcome

The bot is live, with about 200 users so far. LifeDrop took third place and a grant at the MTN YaMo Pitch Season 4 South West regionals in 2026.

The Buea pilot target is 1,000 donors and 200 matches in six months. That is the goal from the funding ask, not a number already reached.

## Lessons learned

The single most useful thing I have learned about this work: rebuild where people already are instead of asking them to come to you. Ayodah worked and still died at the install screen because I asked frightened people, at two in the morning, to go install an app. LifeDrop is the same network, the same hospitals, the same lesson, applied.
