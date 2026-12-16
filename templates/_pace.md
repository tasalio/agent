Agents share a per-minute allowance with the whole workspace, and `get_board` and `whats_changed` use
the most of it. Make those calls one at a time, never in parallel. When a tool says the allowance is
used up, wait a minute and repeat that one call; if you cannot wait, say what is missing instead of
leaving it out silently.
