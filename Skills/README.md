# Master Agent Skills Directory

This folder contains **37 specialized agent skills** consolidated from the cloned repositories. Each folder contains a `SKILL.md` file (often with supporting `references/` and `workflows/` folders) that guides AI coding agents on how to execute specific tasks.

---

## Skill Categories

### 🎨 Aesthetic & Design Taste Skills
- **[taste-skill](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/taste-skill)** / **[taste-skill-v1](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/taste-skill-v1)**: Master skill for enforcing high-end aesthetic visual standards.
- **[soft-skill](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/soft-skill)**: Subtle, premium styling using glassmorphism, soft gradients, and micro-interactions.
- **[minimalist-skill](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/minimalist-skill)**: Rules for clean, high-contrast, minimalist interfaces.
- **[brutalist-skill](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/brutalist-skill)**: Visual rules for raw, neo-brutalist designs.
- **[gpt-tasteskill](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/gpt-tasteskill)**: GSAP-heavy animations, wide heroes, and gapless bento grid structures.
- **[design](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/design)**: Foundations of visual layout design.

### 📐 UI/UX & Design Systems
- **[ui-ux-pro-max](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/ui-ux-pro-max)**: Comprehensive design intelligence library.
- **[ui-styling](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/ui-styling)**: Tailwind utility usage, theming, and responsive layouts.
- **[design-system](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/design-system)**: Design tokens architecture, semantics, and component states.
- **[banner-design](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/banner-design)**: Specs for cards, banners, and layouts.
- **[brand](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/brand)** / **[brandkit](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/brandkit)**: Guidelines for branding identity, voice, assets, and colors.
- **[slides](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/slides)**: Standards for creating interactive or presentation slide decks.
- **[stitch-skill](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/stitch-skill)**: Stitch visual editor integration primitives.

### 🎬 Interaction & Motion Design
- **[design-motion-principles](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/design-motion-principles)**: Emil Kowalski, Jakub Krehel, Jhey Tompkins interaction animation guidelines.
- **[gsap](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/gsap)**: Rules for high-performance GSAP animations, timelines, and ScrollTrigger setup.
- **[image-to-code-skill](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/image-to-code-skill)**: Rules for transforming flat mock mockups into code.

### 🛡️ Quality Gate & Anti-Patterns
- **[impeccable](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/impeccable)**: Detection of design and code anti-patterns, visual linter guidelines.
- **[output-skill](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/output-skill)**: Standardizes output layout formatting for agents.
- **[redesign-skill](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/redesign-skill)**: Checklist and process for executing page redesigns.
- **[imagegen-frontend-mobile](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/imagegen-frontend-mobile)** / **[imagegen-frontend-web](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/imagegen-frontend-web)**: Auto mock image placeholders generation during design.

### ⚛️ React Framework & Core Utilities
- **[flow](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/flow)**: Running and checking Flow types.
- **[flags](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/flags)** / **[feature-flags](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/feature-flags)**: Modifying and verifying React feature flags.
- **[extract-errors](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/extract-errors)**: Core error message extraction.
- **[test](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/test)** / **[verify](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/verify)** / **[fix](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/fix)**: Quality rules for testing, bugfixing, and verifying React core bundles.

### ⚙️ React Compiler Specialist Skills
- **[compiler-orchestrator](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/compiler-orchestrator)**: Orchestrating compilation verification.
- **[compiler-verify](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/compiler-verify)**: Verifying compiler output.
- **[compiler-review](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/compiler-review)**: Review rules for compiler code.
- **[compiler-port](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/compiler-port)**: React Compiler porting helpers.
- **[compiler-commit](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/compiler-commit)**: Preparing compiler commits.
- **[plan-update](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/plan-update)**: Planning changes in compiler codebase.
- **[rust-port-status](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/rust-port-status)**: Tracking compiler Rust porting work.

---

## Instructions for Agents

When responding to a user request in this repository:
1. Identify the domain of the request (e.g., visual design, motion design, React codebase dev, compiler work).
2. Load the corresponding `SKILL.md` file from this directory.
3. Follow the **Step-by-step Workflows** and **Quality Gates** defined in the skill file before committing code or generating visual components.
