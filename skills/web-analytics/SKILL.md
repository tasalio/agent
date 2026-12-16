---
name: web-analytics
description: "Add Tasalio web analytics to a website: page views and web vitals, a consent setup that matches the site's cookie banner, goals and production hosts, and the first page view checked. Use for page views, visitors, traffic sources, web vitals, cookie banners or consent."
license: MIT
metadata:
  internal: "true"
---

# Set up web analytics

Page views, visitors, sources and web vitals, counted in a way the site's consent setup allows.

## 1. Consent first

Before writing the init, find out how the site handles consent, and ask if you cannot tell:

- **A cookie banner or consent tool:** visitors are counted without cookies until they accept,
  and ids are stored only after a yes. Wire the banner's accept and reject callbacks.
- **No banner, only web analytics needed** (a marketing site, docs, a blog): store nothing in the
  browser.
- **No banner, an app people sign in to:** keep the default first-party cookie, and tell the
  person their privacy notice may need to mention it.

The guide's consent part has the options for each case.

## 2. Follow the guide

Call `get_install_guide` for the project and follow its web analytics and consent parts: the
browser SDK with the key from `get_project_keys`, web vitals beside the init. Never ask for a key.
If the site already has Tasalio, extend its init rather than adding one.

## 3. Goals and hosts

Ask which goals count (a signup or purchase event, or a thank-you page) and which hosts are
production. Set them with `update_project_settings` `web`: the goals, and the hostnames so local
and preview traffic is not counted.

## 4. Check

Run the site and open a page. `get_setup_status` until its web analytics check says page views
arrive, then `query_web` for today to show the first visit.

End with what you installed, the consent mode and why, the hosts and goals, and where the key goes
in production.

## Before you finish

Read your own diff once (`git diff`, and `git status` for new files), then check:

- No secret key sits in source, a committed file or a client bundle, and you repeated none in a reply.
  Secrets live only in the build or host environment. You checked one was set without printing it.
- Each side has one Tasalio init, and any init that was there before is unchanged.
- Each `track()` call you added or renamed has its `define_event` in the same change.
- No `catch` you added or touched swallows an error without capturing or rethrowing it.
- A server route, job or worker you added keeps the request's trace and log context, as the guide
  describes.
- Test routes, thrown test errors and markers you added are gone, or you said why one stays.
- You changed nothing in Tasalio (issue status, settings, alerts, monitors) beyond what this flow
  says to and the person asked for.

Say in one line what you checked. If you changed no code, say that instead.
