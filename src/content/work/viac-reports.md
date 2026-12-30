---
title: VIAC Reports
summary: A reporting platform that replaces an NGO's Excel workbook. Staff log sessions once, and the figures in every report come from those records.
role: Health Tech Developer, Vision in Action Cameroon
tags: ['data', 'web', 'health-tech']
status: shipped
year: 2026
featured: false
order: 8
note: An internal tool for Vision in Action Cameroon. No programme data appears on this page.
metrics: ['PDF, Word and Excel from one set of records', 'Works on phones and laptops', 'No AI anywhere in it']
---

## Problem

Vision in Action Cameroon reported its field sessions from one large Excel workbook. Totals came from scattered formulas and pivot sheets, and each report was then assembled by hand on the letterhead.

## Why it matters

Reports are how an NGO accounts for its work. When the summary, the chart and the table each calculate a total their own way, sooner or later they disagree, and someone has to work out which one is right.

## My role

Health Tech Developer, Vision in Action Cameroon. I designed and built the platform.

## Stack

Next.js and TypeScript, PostgreSQL with Prisma, Recharts and Leaflet for the dashboard, and separate Word and Excel writers.

## Challenges

**Keeping numbers and words apart.** Numbers are computed from session records and nobody can type over them. Words, such as lessons learnt and recommendations, are written by staff and carried forward from the last period. There is no AI in the product, because a generated sentence in a donor report is a claim nobody made.

**PDFs without a browser on the server.** Server-side PDFs normally need a full copy of Chrome, which does not fit on this kind of hosting. The PDF button opens the finished document in the reader's own browser and prints it from there. It is the same page, and it needs nothing extra on the server.

## Screenshots

Not shown. It is an internal tool, so its screens stay with the organisation.

## Architecture

Every view is a period plus some filters. A monthly report, a quarterly one and a single activity are the same object with different fields set. One function takes that object and returns every total. The dashboard, the report and the Excel export all read its result, so they cannot disagree.

Access depends on role: a field officer sees their own entries and their division, and a coordinator sees everything.

## Outcome

The workbook's job is now an entry form, a live dashboard and formatted PDF, Word and Excel reports. I have not measured the time it saves, so there is no figure for that here.

## Lessons learned

The spreadsheet was the specification. It was quietly doing two jobs, calculating figures and holding people's writing, and the platform only made sense once those were separated.
