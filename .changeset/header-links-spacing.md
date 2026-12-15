---
"@heyo-sh/heyo-docs": patch
---

Space the header navigation links again. Since version 5 they render as heyo-ui `link` buttons, which have no padding, in a row that set no gap, so neighbouring links ran together ("ReadmeGitHub") at 14px instead of the header's 13px. The row now lays the links out with a gap and a margin before the colour-mode toggle, and every link uses the header text size.

Point the package homepage at the documentation on https://heyo.sh/heyo-docs/ instead of docs.heyo.sh, which does not resolve.
