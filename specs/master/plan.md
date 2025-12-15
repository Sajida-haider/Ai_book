# Implementation Plan: Physical AI & Humanoid Robotics – AI-Native Docusaurus Book with RAG Chatbot

**Branch**: `feature/physical-ai-humanoid-book` | **Date**: 2025-12-15 | **Spec**: [link]
**Input**: Feature specification from `/specs/master/spec.md`

**Note**: This template is filled in by the `/sp.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

Create a premium, single source of truth, AI-native technical book website using Docusaurus that teaches Physical AI & Humanoid Robotics through exactly 5 chapters with structured lessons and an embedded RAG chatbot. The book will target CS students and robotics beginners, with content that explains concepts step-by-step with AI → Simulation → Physical Robot mappings.

## Technical Context

**Language/Version**: JavaScript/TypeScript, Node.js 18+ for Docusaurus, Python 3.11 for RAG backend
**Primary Dependencies**: Docusaurus (v3.x), React, Node.js, FastAPI, Qdrant, OpenAI API or similar
**Storage**: Qdrant Cloud (vector database), Markdown/MDX files in /docs directory, localStorage for waitlist
**Testing**: Jest for frontend, pytest for backend, Cypress for E2E testing
**Target Platform**: Web (GitHub Pages), Mobile-responsive design
**Project Type**: Web application (Docusaurus static site with embedded RAG chatbot)
**Performance Goals**: <3s page load times, <2s RAG response times, mobile-first responsive design
**Constraints**: Must contain exactly 5 chapters with 3-4 lessons each, all content in MDX format, AI responses only from book content
**Scale/Scope**: Single book site targeting educational use, optimized for CS students and robotics beginners

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

[Gates determined based on constitution file]

## Project Structure

### Documentation (this feature)

```text
specs/[###-feature]/
├── plan.md              # This file (/sp.plan command output)
├── research.md          # Phase 0 output (/sp.plan command)
├── data-model.md        # Phase 1 output (/sp.plan command)
├── quickstart.md        # Phase 1 output (/sp.plan command)
├── contracts/           # Phase 1 output (/sp.plan command)
└── tasks.md             # Phase 2 output (/sp.tasks command - NOT created by /sp.plan)
```

### Source Code (repository root)
<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature. Delete unused options and expand the chosen structure with
  real paths (e.g., apps/admin, packages/something). The delivered plan must
  not include Option labels.
-->

```text
# [REMOVE IF UNUSED] Option 1: Single project (DEFAULT)
src/
├── models/
├── services/
├── cli/
└── lib/

tests/
├── contract/
├── integration/
└── unit/

# [REMOVE IF UNUSED] Option 2: Web application (when "frontend" + "backend" detected)
backend/
├── src/
│   ├── models/
│   ├── services/
│   └── api/
└── tests/

frontend/
├── src/
│   ├── components/
│   ├── pages/
│   └── services/
└── tests/

# [REMOVE IF UNUSED] Option 3: Mobile + API (when "iOS/Android" detected)
api/
└── [same as backend above]

ios/ or android/
└── [platform-specific structure: feature modules, UI flows, platform tests]
```

**Structure Decision**: [Document the selected structure and reference the real
directories captured above]

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |
