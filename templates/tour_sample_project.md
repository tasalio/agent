Give me a short tour of the sample project in Tasalio.

1. Call `list_projects` and find the project marked as sample data. If there is none, say so, and
   offer to set Tasalio up in my codebase or to tour a project that has data instead.
2. Call `get_schema` for that project to learn what the made-up app tracks and which events are
   its signup, activation and conversion.
3. Call `whats_changed` for it with last "7d".
4. Call `list_issues` for it sorted by users, and `get_issue` for the top one.
5. Call `query_funnel` for it from signup to conversion over the last 30 days.

Keep it to one screen: what the app is, three things the data shows, the worst error and what
fixing it would take, and the funnel's biggest drop. Say that this is example data, then suggest
three questions I could ask about my own app once it reports, and how to connect it.
