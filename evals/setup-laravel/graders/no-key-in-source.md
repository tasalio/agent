---
type: regex
target: trace
pattern: '"file_path":"[^"]*/(app|config|routes|bootstrap)/[^"]*"[^\n]*tsl_pk_eval'
match: not_contains
---
