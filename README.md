# NextPlay Recruiting Automation

Automated multi-channel messaging system for NextPlay coaching candidates, built as part of the Coach2Cloud portfolio.

## What it does

Three scheduled messages fire automatically to Slack, Discord, and email:

- **Change Your Best** — Monday morning accountability checklist (7-8am ET)
- **Academic Reminders (SLANT)** — classroom fundamentals reminder, bold-formatted per platform
- **NCAA Recruiting News** — daily college football recruiting and NIL digest

## Architecture

- **Engine:** Google Apps Script, time-driven triggers
- **Delivery:** Slack Incoming Webhooks, Discord Webhooks, Gmail MailApp
- **Secrets:** Apps Script Script Properties (no credentials in code)
- **Email formatting:** HTML email with inline bold/sizing for accessibility across clients

## Skills demonstrated

- Webhook architecture across three delivery platforms
- Platform-specific text formatting (Slack `*bold*`, Discord `**bold**`, HTML `<b>` tags)
- Secrets management via Script Properties
- Time-driven serverless scheduling (Apps Script triggers ≈ AWS EventBridge)
- Defensive coding patterns: consistent variable naming, tested incrementally per channel before full rollout

## Tech stack

Google Apps Script (JavaScript / ES6) · Slack Webhooks · Discord Webhooks · Gmail MailApp

---
*Part of the [Coach2Cloud](https://github.com/CoachWinslow) portfolio — Former football coach transitioning into cloud engineering.*
