---
id: 1
title: Amend Constitution
stage: constitution
date: 2025-12-15
surface: agent
model: Claude Sonnet 4.5
feature: none
branch: master
user: KARAKORUM TRADERS
command: /sp.constitution
labels: [constitution, documentation, setup]
links:
  spec: null
  ticket: null
  adr: null
  pr: null
files:
 - .specify/memory/constitution.md
 - history/prompts/constitution/1-amend-constitution.constitution.prompt.md
tests:
 - none
---

## Prompt

```
/sp.constitution

Project Title:
Physical AI & Humanoid Robotics – AI/Spec-Driven Technical Book with RAG Chatbot

Project Type:
Docusaurus-based documentation book with embedded Retrieval-Augmented Generation (RAG) chatbot

---

## 1. Purpose of This Constitution

This constitution defines the **non-negotiable rules, quality standards, and system boundaries**
for building the **Physical AI & Humanoid Robotics** book using **Docusaurus** and **Spec-Kit Plus**.

All specifications, AI prompts, and implementations must strictly follow this constitution.

In case of conflict, **this constitution overrides all specs and code**.

---

## 2. Core Principles (Mandatory)

### 2.1 Technical Accuracy
- All robotics, AI, ROS 2, Gazebo, Isaac, VLA, and hardware content must be **technically correct**
- No imaginary APIs, fake tools, or non-existent workflows
- Real-world constraints (compute, latency, sim-to-real gap) must be clearly stated

### 2.2 Spec-First Development (No Vibe Coding)
- Development must be driven b
```

## Response snapshot

Updated the constitution file with concrete values based on the project requirements. The new constitution includes six core principles:

1. Technical Accuracy - ensuring all robotics, AI, ROS 2, Gazebo, Isaac, VLA, and hardware content is technically correct
2. Spec-First Development (No Vibe Coding) - development driven by specifications
3. Test-First Development - tests written before implementation
4. Documentation-First Approach - all features documented before or during implementation
5. RAG Quality Assurance - ensuring the chatbot provides accurate responses
6. Docusaurus Optimization - leveraging Docusaurus capabilities effectively

The constitution also includes Technical Requirements, Development Workflow, and Governance sections with clear rules for project development.

## Outcome

- ✅ Impact: Updated constitution file with concrete project-specific principles
- 🧪 Tests: N/A for this documentation task
- 📁 Files: Updated .specify/memory/constitution.md with project-specific constitution
- 🔁 Next prompts: Continue with project implementation following the new constitution
- 🧠 Reflection: The constitution now provides clear guidelines for the Physical AI & Humanoid Robotics project

## Evaluation notes (flywheel)

- Failure modes observed: None
- Graders run and results (PASS/FAIL): N/A
- Prompt variant (if applicable): N/A
- Next experiment (smallest change to try): N/A