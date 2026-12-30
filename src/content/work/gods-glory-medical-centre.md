---
title: God's Glory Medical Centre
summary: A clinic website in Bamenda with a guided orthopedic consultation, so a patient can describe an injury and send X-rays before they travel.
role: Developer, and a nurse at the centre
tags: ['health-tech', 'web', 'AI']
status: in-progress
year: 2026
liveUrl: https://gods-glory-medical-centre.vercel.app
cover: ../../assets/covers/gods-glory.jpg
featured: false
order: 9
note: The public site is online. The staff side is still being built.
metrics: ['Six-step consultation, no account needed', 'Emergency signs caught by fixed rules, not by AI']
---

## Problem

People with old fractures, bone infections and wounds that keep returning may be a long journey from the clinic in Bamenda, and until now the only way to have a case looked at was to make that journey.

## Why it matters

I nurse at this centre, on surgical and wound care. A few good questions and a picture of the X-ray let the team prepare before the patient arrives, or tell them to go somewhere closer right away.

## My role

Developer. I also work there as a nurse.

## Stack

Next.js, TypeScript, Tailwind, Supabase for the database and private file storage, and Zod to validate every answer. The intake assistant runs on Groq behind an interface that lets the provider be swapped.

## Challenges

**An assistant that must not act like a doctor.** It asks one question at a time and records the answers. It never names a condition, comments on treatment or reads an X-ray. Its instructions say so, but instructions to a model are not a safety system. Emergency signs are checked by ordinary code from the recorded answers, whatever the model does.

**Uploads from any phone.** A file's name and declared type can both be wrong, by accident or on purpose. The site reads the first bytes of each file to see what it really is. I wrote about that in [the file says it is a PDF](/blog/the-file-says-it-is-a-pdf), with a checker you can try to fool.

## Screenshots

The cover shows the home page. The full site is at [gods-glory-medical-centre.vercel.app](https://gods-glory-medical-centre.vercel.app). Please do not send test consultations through it.

## Architecture

A patient needs no account. They get a reference code and a private link that expires, and the database stores only a scrambled copy of the link's key. Files go to private storage. Everything a patient submits is meant to be read by a person on the medical team.

## Outcome

The public site is online, with the consultation flow built in. The staff dashboard, payments and content editing come next. I will not publish patient numbers here without the centre's agreement.

## Lessons learned

The most important sentence on the site is the one telling people not to use it: go to a hospital now if the bone is visible or the limb is cold. It appears before the first question.
