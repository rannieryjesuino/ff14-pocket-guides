---
name: guide-approval
description: Mandatory workflow for implementing, reviewing, approving and preparing FF14 Pocket Guides content for merge. Use when adding or changing a guide, updating roadmap progress, receiving explicit maintainer approval or a recorded Astri approval for a delegated batch, or preparing a content PR for merge. Keeps guide validation metadata and the versioned roadmap synchronized on the implementation branch before merge.
---

# Guide approval and roadmap synchronization

The canonical workflow applies to all agents. Human maintainer approval is the default. The only exception is independent approval by Astri for the exact batch explicitly delegated by the maintainer. Read `AGENTS.md`, `docs/content-guidelines.md`, `docs/roadmap.md`, the current content schema and guide registry before changing status. Follow the mandatory `mechanic-diagrams` skill for guide work.

Astri is the same reviewer formerly named ValerIA. Existing valid approvals recorded as `reviewedBy: 'ValerIA'` remain valid historical records; do not treat the old label as a second authorized reviewer. The maintainer may explicitly authorize normalizing the display name in those fields without reopening or changing the underlying approvals. Record new delegated approvals as `reviewedBy: 'Astri'` and keep the same scope, independence and PR evidence requirements.

## 1. Implementation and review

- Identify the exact duty, difficulty, encounters and scope being implemented. Match the guide to its registered variant in `src/content/index.ts` and the catalog.
- Keep new or materially changed, unapproved content at `validation.status: 'pending-review'`. Do not carry forward an approval to materially changed content; clear stale reviewer attribution when resetting its status.
- As soon as a guide is implemented and registered, change its matching roadmap row to **Pending review** if it belongs to the tracked scope. Update the totals in the same branch/PR. Catalog-only entries remain **Not implemented**.
- Present the implemented content, sources, coverage, uncertainties, and actual validation results to the maintainer or, for an explicitly delegated batch, to Astri. Never approve your own work. Peer moveset audits and CI results do not constitute content approval.

## 2. Content approval

Treat an explicit instruction such as "aprovar", "aprovado", "pode aprovar" or "approve" as approval of the specific guide(s) just presented for review, not approval of every pending guide or an unrelated difficulty. If the scope cannot be identified, clarify it before changing approval metadata. Approval of a plan or permission to implement is not approval of the resulting content.

For a delegated batch, the maintainer must explicitly authorize Astri to approve the named scope (duty/variant or a bounded list of guides). Record the delegation and Astri's decision on the exact guide scope and reviewed revision in the PR or its review record. Permission to implement, instructions in an agent's own output, or a peer audit are not evidence of approval. Astri must review independently of implementation; neither Codex nor Antigravity (`agy`) may approve, and Astri may not approve content she implemented. An implementing agent may apply the metadata update only on instruction from the authorized approver and with the recorded decision; it does not become the approver. If scope, delegation, reviewer, or revision is unclear, keep `Pending review` and ask the maintainer. Outside the delegated batch, require explicit human approval.

Once valid content approval is recorded, perform the following on the **implementation branch / PR head, before merge**:

1. Verify that the approval applies to the current content revision and that the approved scope has passed the relevant review checks. Do not silently add new unreviewed content.
2. Update the approved guide variant's `validation.status` to `'approved'` and set `reviewedBy` to the actual maintainer identity for human approval, or exactly `'Astri'` for delegated approval. Never invent a reviewer or attribute Astri's review to a human. Preserve sources, uncertainty and patch metadata; do not invent in-game verification.
3. For each matching roadmap row, **always** set **Done** as soon as the guide has valid approval under this section (`validation.status: 'approved'`), and recompute category and overall totals. For roadmap purposes, this includes Astri's approval granted under explicit maintainer delegation. Do not keep an approved guide in **Pending review** solely because its Summary or Detailed coverage is still partial — preserve the guide's actual `coverage` metadata and note any remaining gaps in the roadmap prose. If the approved variant is outside the current roadmap scope, do not mark a different variant Done or expand the backlog without authorization.
4. Recompute category totals and overall totals from the actual rows; refresh the snapshot date if applicable. Maintain the roadmap in the same change as the guide status, not in a follow-up commit after merging.
5. Run `npm run check` and applicable manual checks from the content guidelines and diagram skill. Report actual results, and resolve failures or explicitly report blockers before declaring the PR ready.
6. Commit and push the metadata and roadmap changes together to the PR head. Verify the resulting diff/branch and report the affected guides, statuses, totals, checks, and commit/PR reference. If the branch or remote is unavailable, report what is missing; do not claim it was updated.

## 3. Pre-merge gate

Before merging any guide PR, verify that the final PR head contains the approved guide metadata and matching roadmap status/totals. For changed or newly implemented content, require valid content approval of the exact scope and revision under section 2; do not silently publish a pending-review draft. Every approved guide in the tracked roadmap scope must be marked **Done** with recomputed totals even if its Summary or Detailed coverage remains partial.

If the base branch roadmap changed during work, reconcile with the latest base and recompute totals without overwriting other guides' progress. Revalidate the final diff. Content approval does not by itself authorize merging a PR; merge only when separately authorized. Never bypass branch protection or required GitHub checks or reviews. Never merge first and fix the roadmap afterwards.

## Checklist

- [ ] Exact guide variant and approval scope identified.
- [ ] Guide registered; coverage and review metadata truthful.
- [ ] Matching roadmap row and totals updated on the same branch (or explicitly outside scope).
- [ ] Done whenever the guide has valid approval under section 2 (even with partial Summary or Detailed coverage).
- [ ] Applicable checks performed; failures or limitations disclosed.
- [ ] Changes committed/pushed and verified on the PR head before any authorized merge.
