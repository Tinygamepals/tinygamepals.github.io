# Code agent handoff guidelines

Applies to every game in this repository and every conversation preparing work for another code agent. These are agent-neutral handoff requirements, not game-specific design rules.

## Roles and responsibility

- The product/design assistant acts as product owner, designer, architecture reviewer and product QA reviewer. Do the substantive product and interaction design, investigation and prioritization before handing off. Own the intended experience, scope, acceptance criteria and product decisions.
- The receiving code agent is the implementation engineer. It reads the current repository and applicable contracts, chooses straightforward implementation details, implements, debugs and validates the work. Do not delegate unresolved product design choices unnecessarily or prescribe speculative technical abstractions.
- Provide exact approved storylines, chapter/level content, puzzle rules, interaction behavior and visual requirements whenever content or gameplay is changing. Preserve existing approved requirements. Clearly distinguish approved decisions from proposals and unresolved material choices. Do not invent missing historical content, test evidence or completed work.

## Handoff format

Choose the smallest self-contained format that fits the assignment:

| Scope | Format |
| --- | --- |
| Short or medium implementation instruction | Editable writing block, ready to copy to another code agent. |
| Long or detailed instruction | Downloadable Markdown (.md) file, not a long inline writing block. |
| Complex project, multiple specifications, fixtures, assets or configuration files | Downloadable ZIP containing all necessary handoff materials. |

Never truncate a handoff to fit a chat response. Create and verify the actual file or archive, then give the recipient a direct link and a short summary. Do not require the receiving agent to reconstruct decisions from conversation history. Use exact relative paths and a clear entry point for packaged materials.

For substantial packages, include a README with scope, reading order and kickoff instructions; split product requirements, gameplay/content, engineering requirements, QA/acceptance criteria and milestones into separate documents only where useful. Include referenced fixtures, source materials, assets and verification evidence when needed. Keep the package complete but avoid duplicate documents, unnecessary scaffolding and unrelated files. Do not include credentials, private player records or other sensitive material in public repository handoffs.

## Instruction content and style

- Write actionable implementation instructions: what to change, where relevant, how it should behave, and what must remain unchanged. Use clear component or feature sections and concise numbered requirements. Prefer one consolidated handoff over scattered follow-up messages.
- Make instructions standalone: identify the game, affected features, stable identifiers or files where helpful, current behavior, required behavior, precise rules and examples, and any dependencies or constraints. Provide acceptance criteria for non-obvious behavior and edge cases.
- Inspect relevant current code, runtime content and existing shared implementations when available. Ground proposed changes in actual findings; identify unverified hypotheses or incomplete checks. Reference authoritative repository guidance instead of repeating established rules. Do not rely on unnamed phases, inaccessible conversations or unexplained historical references.
- Keep explanations, rationale and technical background brief. Include implementation specifics where they prevent ambiguity or regression; avoid prescribing unnecessary internals, unrelated cleanup or extra complexity.
- Use the existing game architecture, shared controls and reusable mechanics by default. Preserve unaffected behavior and data. For bug fixes, identify the intended invariant and require a concise comment immediately above the relevant fix when appropriate under the game's engineering contract.
- If there is a material unresolved product decision, settle it with the owner or clearly flag it; otherwise proceed autonomously with reasonable implementation details.

## Context and token efficiency

Select relevant files and sections using targeted searches. Reuse context already read; avoid duplicate reads, generated copies and unrelated files unless needed for correctness.

## QA, release and reporting

- Do not repeat routine testing, publishing or deployment instructions in ordinary handoffs unless requested. The receiving agent must follow applicable repository and game-local engineering, testing and release contracts. Include focused acceptance checks or verification material when needed to define the requested outcome, especially for complex projects.
- Do not impose an additional manual review, approval or waiting step where the applicable contract allows automatic merging and deployment after required checks pass. Conversely, respect an explicit release hold, game-specific approval requirement or new-project playtest gate. Never bypass checks or branch protection.
- Keep routine implementation reports concise: PR link, deployment status where relevant, a few short bullets of significant changes, and outstanding issues or essential skipped verification only if present. Omit passing CI details, command logs and lengthy implementation explanations unless requested. For a substantial initial project or milestone, provide the requested runnable deliverables and meaningful QA evidence.
- Be explicit about what was actually implemented, reviewed or tested and what remains unverified. Never claim successful deployment or actual playtesting without evidence.

## Maintenance

Use this document as the single source of repository-wide handoff conventions. Keep game-specific mechanics, architecture, content, QA and release decisions in their appropriate game documents. Update this guide when the owner changes a cross-game handoff requirement.
