# Set up session replay

<!--prompt-->
Set up Tasalio session replay on this site, for the Tasalio project {project}.

<!--/prompt-->
A recording shows what a person did and saw. Agree what may be recorded before you add anything.

## 1. Ask first

Before changing anything, ask:

- whether to record every session, a share of them, or only sessions that hit an error or a named
  event;
- which pages must never be recorded (checkout, account, health or admin pages);
- which elements must never be seen (payment, health, account or other personal details).

Say that inputs are masked by default.

## 2. Follow the guide

Call `get_install_guide` with `section: "replay"` and follow it: the replay integration beside the
existing browser init, and the classes that block or mask an element. Put the blocking class on
every element the person named.

Then `update_project_settings` with `replay`: enabled, and what the person chose (the sample rate,
where 0 records only sessions with an error or a trigger event; the excluded pages; the trigger
events; text masking if they asked for it).

## 3. Check

Run the site, click and type for more than five seconds, then `get_setup_status` until its session
replay check says recordings arrive. Open one with `get_replay` and confirm the blocked elements
are not in it.

End with what you installed, the settings and why, what is blocked or masked, and the link to the
recordings.

<!--finish-->
