# Zorya 1.1 Developer Guidelines

This repository contains workspace code, core React & React Three Fiber frameworks, and a consolidated catalog of agent skills designed to guide development.

## Project Structure
- `react/`: Core React framework codebase.
- `react-three-fiber/`: React Three Fiber framework codebase.
- `ui-ux-pro-max-skill/`: CLI and assets repository for UI/UX intelligence.
- `impeccable/`: Visual quality and anti-pattern linting system.
- `design-motion-principles/`: Interaction and motion design workspace.
- `taste-skill/`: Aesthetic styles and layouts library.
- `Skills/`: Consolidated folder containing all 37 agent skills.

---

## Agent Skills Instructions

> [!IMPORTANT]
> This workspace is equipped with **37 specialized agent skills** located in the [Skills/](file:///C:/Users/umer/HarisP/Zorya1.1/Skills) directory.
> Whenever you receive a prompt related to UI/UX, styling, animation, refactoring, compiler work, or verification, you **MUST** check for a matching skill folder, load its `SKILL.md` (and any related workflows/references), and follow its guidelines exactly.

### Primary Design & Motion Skills
- **UI/UX Guidelines & Themes**: [Skills/ui-ux-pro-max/SKILL.md](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/ui-ux-pro-max/SKILL.md) / [Skills/ui-styling/SKILL.md](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/ui-styling/SKILL.md)
- **Motion & Interactions**: [Skills/design-motion-principles/SKILL.md](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/design-motion-principles/SKILL.md) / [Skills/gsap/SKILL.md](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/gsap/SKILL.md)
- **Aesthetics & Premium Styling**: [Skills/taste-skill/SKILL.md](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/taste-skill/SKILL.md) / [Skills/soft-skill/SKILL.md](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/soft-skill/SKILL.md)
- **Anti-Pattern Detection**: [Skills/impeccable/SKILL.md](file:///C:/Users/umer/HarisP/Zorya1.1/Skills/impeccable/SKILL.md)

### Framework & Compiler Helper Skills
- **React Testing & Flags**: Check `Skills/extract-errors`, `Skills/feature-flags`, `Skills/fix`, `Skills/flags`, `Skills/flow`, `Skills/test`, `Skills/verify`
- **Compiler Porting & Review**: Check `compiler-commit`, `compiler-orchestrator`, `compiler-port`, `compiler-review`, `compiler-verify`, `plan-update`, `rust-port-status`

---

## General Commands

### React Three Fiber
- Build: `yarn build` (inside `react-three-fiber`)
- Run Dev: `yarn examples` (inside `react-three-fiber`)

### React Core
- Postinstall: `node ./scripts/flow/createFlowConfigs.js` (inside `react`)
- Run Tests: `node ./scripts/jest/jest-cli.js` (inside `react`)

### Impeccable CLI
- Install: `pnpm install --ignore-scripts` (inside `impeccable`)
