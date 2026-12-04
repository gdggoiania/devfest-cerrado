# Snyk Findings Requiring Review

Generated: 2026-12-04
Severity threshold: medium

## Summary

No dependency vulnerabilities remain according to `npm audit` and Snyk's
security scan. Snyk still reports 10 medium license-policy findings for
LGPL-3.0 platform builds of `@img/sharp-libvips` pulled in through
`next@16.5.0` and `sharp@0.35.6`. These are license notices, not security
vulnerabilities, and cannot be resolved by a routine version update.

## Remaining license findings

- **Packages:** `@img/sharp-libvips-*` (10 platform variants)
- **Severity reported by Snyk:** Medium
- **Finding type:** LGPL-3.0 license policy
- **Dependency path:** `next > sharp > @img/sharp-libvips-*`
- **Security status:** No known vulnerability is associated with these findings.

Removing Sharp would disable the image conversion used by the event-content
sync pipeline; Next also brings Sharp for image support. If the repository's
license policy prohibits LGPL-3.0, have the appropriate team review whether
to accept the license, replace the image-processing approach, or change the
policy. Do not treat these alerts as vulnerability fixes.

Reference example:
https://security.snyk.io/vuln/snyk:lic:npm:img:sharp-libvips-linux-x64:LGPL-3.0
