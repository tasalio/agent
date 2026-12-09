---
type: regex
target: trace
pattern: '"file_path":"[^"]*/(app|config|routes|bootstrap)/[^"]*"[^\n]*tsl_[ps]k_eval'
match: not_contains
---
