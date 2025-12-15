<!--
Sync Impact Report:
Version change: undefined → 1.0.0
Added sections: All principles and sections based on project requirements
Templates requiring updates: N/A (this is the initial version)
-->

# Physical AI & Humanoid Robotics – AI/Spec-Driven Technical Book with RAG Chatbot Constitution

## Core Principles

### Technical Accuracy
All robotics, AI, ROS 2, Gazebo, Isaac, VLA, and hardware content must be technically correct. No imaginary APIs, fake tools, or non-existent workflows. Real-world constraints (compute, latency, sim-to-real gap) must be clearly stated.

### Spec-First Development (No Vibe Coding)
Development must be driven by specifications, not assumptions or improvisation. All features must have clear requirements before implementation begins.

### Test-First Development
All functionality must have corresponding tests written before implementation. Tests should validate both the documentation generation and RAG chatbot functionality.

### Documentation-First Approach
All features must be documented before or during implementation. Documentation should be clear, accurate, and accessible to the target audience.

### RAG Quality Assurance
The Retrieval-Augmented Generation chatbot must provide accurate, relevant responses based on the documentation corpus. Quality of retrieved information must be validated.

### Docusaurus Optimization
All documentation features must leverage Docusaurus capabilities effectively, ensuring fast loading, good SEO, and responsive design.

## Technical Requirements
The system must support Docusaurus documentation generation, implement a RAG chatbot with vector storage for the AI/Humanoid Robotics content, and provide search functionality across the documentation corpus.

## Development Workflow
All changes must follow the Spec-Kit Plus workflow: create spec → plan → tasks → implement. Each feature must be independently testable and documented.

## Governance
This constitution overrides all other practices. Amendments require explicit documentation and approval. All PRs and reviews must verify compliance with these principles.

**Version**: 1.0.0 | **Ratified**: 2025-12-15 | **Last Amended**: 2025-12-15
