---
title: SitePointer
slug: sitepointer
order: 2
image: sitepointer.webp
url: "https://sitepointer.com"
github: ""
githubBackend: ""
summary: A modern IT services website built with Next.js and Tailwind CSS, featuring dynamic blog content, SEO optimization, and automated deployments on self-hosted infrastructure.
tech:
  - Next.js
  - React
  - TypeScript
  - Tailwind CSS
  - Ghost CMS
  - REST API
  - Coolify
---

SitePointer is a website for an IT services business that covers managed IT, cybersecurity, cloud solutions, and infrastructure. It is built to stay fast, searchable, and easy to publish on self-hosted infrastructure.

## What it does

- Explains managed IT, cybersecurity, infrastructure, cloud, and compliance services on their own pages.
- Publishes a blog from Ghost, so a new article goes live without a code change.
- Sets a title, description, and descriptive URL on each page, including location-focused service pages.
- Adapts the layout for desktop, tablet, and phone.
- Collects inquiries through contact forms.
- Prepares blog drafts with n8n, including metadata, excerpts, tags, and formatting.

## How it's built

The site is Next.js, React, TypeScript, and Tailwind CSS. Next.js renders pages on the server and can generate them ahead of time, which keeps them fast and easier to find in search. Tailwind keeps the layout consistent across screen sizes.

Posts live in Ghost and come in through the Content API, so publishing stays separate from the Next.js code. The site and Ghost run in Docker on Coolify, which handles configuration, HTTPS, domains, and deploys.

### Search and publishing

Each page uses semantic HTML, its own title and description, and a search-friendly URL. Images stay light so the pages load quickly. n8n drafts the blog posts in Ghost, which cuts the repetitive work of keeping the site current. The same project covers the interface and the hosting, from the headless content setup to the production deploy.
