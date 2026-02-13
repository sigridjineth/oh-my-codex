# Default Harness Rules

## Core Flow (Mandatory For Substantive Changes)

1. Plan first.
2. Review the plan.
3. Review whether the review itself is correct.
4. Check whether the plan is over-engineered.
5. Implement.
6. Review whether implementation matches the goal.
7. Review potential bugs, critical issues, and security risks.
8. Review whether improvements introduced regressions.
9. Split oversized files/functions to appropriate size.
10. Check for integration/reuse opportunities with existing code.
11. Check side effects.
12. Re-review the full change set.
13. Remove obsolete code made unnecessary by the implementation.
14. Re-check code quality.
15. Validate end-user flow.
16. Repeatedly deep-review related areas for any discovered issue.
17. Re-check deployment readiness.
18. Commit and open a PR.

## Execution Rules

- For non-trivial tasks, do not skip steps 6-17.
- If any review step fails, return to the relevant previous step and iterate.
- Provide concise status updates, but include concrete evidence in final claims.
- If risk is unclear, escalate to `architect`, `code-reviewer`, or `security-reviewer`.

## [CUSTOMIZE] Project-Specific Harness

Add project-specific quality gates here:
- Required commands (`npm test`, `npm run build`, `npm run lint`, etc.)
- Deployment constraints
- Mandatory reviewers / approval policy
