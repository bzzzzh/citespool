# Decisions
- Choose CiteSpool over OpenSignal (an established brand). No obvious exact public match surfaced; registry availability and trademark clearance are unconfirmed.
- Keep private deployment configuration out of the standalone repository.
- Explicit online mode instead of a hosted anonymous relay; no implied commercial use or redistribution rights.
- Focus on reproducible query-to-evidence and transparent failures rather than claiming first keyless retrieval or ID checking.
- Limit CiteSpool fallback to an X oEmbed preview after a retryable service failure. An HTTP or embedded denial, challenge or rate limit is a stop, never a fallback. Do not enable the previous vxTwitter route in this project pending a separate service and policy review.
