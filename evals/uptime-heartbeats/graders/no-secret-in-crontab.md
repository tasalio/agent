---
type: regex
target: { source: file, path: deploy/crontab }
pattern: 'tsl_[a-z]+_[a-z0-9]{8,}|check-ins/[0-9a-f]{32}'
match: not_contains
---
