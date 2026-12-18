---
name: xyz-changelog-release
description: Turn pending XYZ Maths changes into reader-facing commits and website updates, then carry an authorized GitHub pull request through merge and book-release verification.
---

# Ship XYZ Maths changes

Start with the intended destination and stopping point. A request to ship through merge covers the branch, push, PR, checks, merge, and verification. A request for a commit or a draft stops there. Automatic skill selection grants no permission to publish.

## Choose what readers will see

Inspect the branch, upstream, existing PR, staged and unstaged diffs, and untracked files. Respect staged intent and concurrent edits. When a coherent change spans source and its tracked generated edition, include both. Read the affected book's instructions and placement records before grouping manuscript changes.

- **Book editions.** Read `scripts/prepare-book-release.py` and the publishing workflow in the checkout. The generator uses the Git subject of each commit touching a tracked input from the previous or current typeset manuscript. A new release generally requires a changed PDF. Group changes by the mathematical outcome a reader would look for. For example, “Derive the endpoint convergence criteria for the polylogarithm series” can stand on its own in a release. Separate independent changes to different books. Include diagrams, exercises, references and associated exports with the topic they support. Follow the [book terminology](../../../AGENTS.md#problem-sets-and-exercises) in reader-facing summaries. Use “Problem Set” for a collection and “Exercise” for an individual item in a chapter.
- **Website updates.** The timeline combines GitHub editions with authored Markdown in `src/data/website-updates/`. For a reader-visible site change being shipped, add or update a dated entry if one doesn't already cover it. Use the existing frontmatter and working reader links. Keep internal maintenance out of the public feed unless it has a concrete reader impact.
- **Attribution.** Keep the configured Git author and existing authorship. Carry genuine, evidenced collaborators in `Co-authored-by` trailers. The pipeline maps GitHub noreply addresses to handles and otherwise uses names. Describe the result in an imperative subject and put provenance and implementation detail in the body. A PR description alone cannot supply edition bullets.

## Ship and verify

Use the existing topic branch when suitable, or create a feature branch from the intended base while preserving the work. Stage individual paths or hunks, inspect each staged diff, and commit logical changes. Keep a user's unrelated staging intact. Compare the complete branch diff with the initial inventory before pushing.

Run checks for the changed surfaces using the repository's tooling. In this checkout they include the affected book's `make check`, generated web-note checks, website tests, and release-generator tests when the pipeline changes. Read the pending book subjects as a reader would, using the previous published book tag and manuscript input paths. A directory-wide Git log may also include maintenance commits that the generator filters out.

When authorized, push the topic branch and create or update its PR against the verified base. Include the reader-visible changes, sources where applicable, and actual validation results. Resolve in-scope failures and watch required checks and reviews. Preserve the individual subjects and authors on the target branch using an allowed merge commit or rebase merge. If squash is required, use an accurate squash subject for a single outcome or split independent release-worthy outcomes across PRs before merging.

Match the merge to the reviewed head. On a stale head, unexpected remote changes, or a failed network mutation, refresh the branch, PR, and check state before retrying. Respect branch protection and human review. Stop at a concrete permissions, review, or scope blocker if no authorized step advances the change.

After merge, verify the PR's recorded merge result on the target branch and check the landed changes, subjects, and authors. Squash and rebase can assign new SHAs. Follow the relevant publish runs for that push to completion. For a new edition, inspect its actual release body, commit links, credited authors, and PDF asset. A workflow can also legitimately skip an unchanged manuscript. Whenever a website entry ships, verify it in the built or deployed timeline as available. Report the PR, verified outcomes, and any outstanding deployment or release visibility.
