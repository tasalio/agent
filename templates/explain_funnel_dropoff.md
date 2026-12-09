Explain where and why people drop out of this funnel in Tasalio project {project}: {steps}.

1. If no steps were given, call `get_schema` and use the events with roles signup, activation and
   conversion, in that order.
2. Call `query_funnel` over the last 30 days, then over the 30 days before, to see whether it
   changed.
3. At the biggest drop, break the funnel down (`breakdown`) by device type, country, referring
   domain or utm source, and by plan or other properties `get_schema` shows.
4. Check whether errors hit that step: `list_issues` for the pages involved, and `get_issue` for
   the top candidates.
5. Look at a few real journeys that dropped with `browse_events` (distinctId) to see what they did
   instead.

Report the drop in numbers, the segments that explain most of it, any errors implicated, and two
or three changes to test, each with the metric to watch.
