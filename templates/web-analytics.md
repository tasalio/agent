# Set up web analytics

<!--prompt-->
Set up Tasalio web analytics on this site, for the Tasalio project {project}.

<!--/prompt-->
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

<!--finish-->
