---
title: Ngwa
summary: A goals and career assistant that lives in WhatsApp. It breaks a year goal into months, weeks and days, then checks in until the work is done.
role: Founder and developer
tags: ['WhatsApp', 'AI', 'product']
status: in-progress
year: 2026
featured: true
order: 2
note: In testing. Ngwa is not open to the public yet.
metrics: ['English, French and Cameroonian Pidgin', 'Goals, CV, reminders and check-ins in one chat', 'No app to install']
---

## Problem

Setting a goal in January is easy. By March it is a note nobody opens. The tools that help with this (a planner, a to-do app, a coach) are separate subscriptions, mostly in English, and they all wait for you to come to them.

## Why it matters

Ngwa is for students, fresh graduates and young professionals in Cameroon first. They are already on WhatsApp all day. An assistant that sits in the same list as their friends, understands Pidgin, and sends the first message has a chance that another app icon does not.

## My role

Founder and developer. I wrote the product brief, built it alone, and I am the first user.

## Stack

TypeScript on Node with Fastify, PostgreSQL with pgvector, Prisma, and BullMQ on Redis for anything that has to happen at a set time. A small Python service makes the PDFs and images. Open-weight models on Groq do most of the thinking, with Gemini reading photos and documents. Everything runs in Docker Compose.

## Challenges

**Free model limits.** One provider's daily allowance runs out quickly, so requests fall through a chain of models. Prompts are trimmed to fit: the CV instructions, for example, are only sent when the conversation is about a CV.

**Languages the model does not know.** Ngwa can teach German. It cannot teach Mankon, and a confident wrong word is worse than none. For those languages it switches to a different mode, where the words come from a real speaker and Ngwa only stores and quizzes them. I wrote that up in [teaching a bot a language it does not know](/blog/teaching-a-bot-a-language-it-does-not-know).

**Never claiming something it did not do.** If a check-in fails to send, it is retried inside the same time window instead of being marked as sent. When someone asks it to pass a message to a friend, it only says "sent" once the message has gone.

## Screenshots

None yet. The test chats are real people's goals, moods and CVs, so they stay private.

## Architecture

A WhatsApp gateway posts each message to the backend. The backend loads the user, their open tasks and any relevant memories, then hands the model a short list of tools it may call: add a task, set a reminder, log a check-in, update the CV. The model picks; ordinary code does the work and validates it.

A scheduler ticks every minute in each user's own time zone. It sends the morning plan, the evening check-in, the Sunday review and the nudge before a meeting. Google Calendar tokens are encrypted at rest, and the logs record message lengths, never message text.

The gateway is kept separate from everything else on purpose, so the messaging provider can change without touching the product.

## Outcome

Working in testing: goal planning from year to day, voice notes, reminders, habits, a CV built by chat and delivered as a PDF, interview practice, accountability buddies and language lessons. There are no usage numbers to publish yet. They will go here when there are.

## Lessons learned

Scope is a feature. Ngwa refuses general questions and says so kindly. A bot that answers anything is hard to explain and expensive to run. One that keeps you on your goals fits in a sentence.
