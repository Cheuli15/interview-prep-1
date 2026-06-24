# Project Plan - AI-Powered Interview Preparation SaaS (Local Storage Edition)

Building an AI-powered interview platform that uses `localStorage` for data persistence instead of Supabase. The design will be inspired by DALL-E Studio's cool color palette and high-end UI/UX.

## Scope Summary
- **Phase 1 (Individual User):** Realistic interview simulation UI, AI feedback display, and a personal dashboard.
- **Phase 2 (Company User):** Interview management dashboard and invitation system.
- **Phase 3 (Admin):** Platform oversight and management.
- **Persistence:** All data (interviews, feedback, user roles) will be stored in `localStorage`.

## Auth & RLS model
**Auth in scope:** No (Simulated/Mock auth via localStorage)
**Model:** no_auth_controlled_write (Client-side logic handles data isolation)
**RLS strategy:** Not applicable (No Supabase)
**Frontend implication:** All data is local to the browser. State management will use a custom hook or context to sync with `localStorage`.

## Migration baseline
**Local migrations in project:** none
**User confirmed proceed on connected DB:** not_applicable (Opted out)

## Affected Areas
- `src/App.tsx`: Routing and layout management.
- `src/components/`: New components for Interview Simulation, Feedback, and Dashboards.
- `src/hooks/`: Custom hooks for `localStorage` persistence and mock AI logic.
- `src/lib/`: Mock data and utility functions.

## Phases

### Phase 1: Core Individual User Experience
- **1.1 Mock Persistence Layer:** Create utility functions to get/set data in `localStorage` for interviews and user profiles.
- **1.2 Interview Simulation UI:** A "DALL-E Studio" inspired interface with a focused, minimal aesthetic for the mock interview.
- **1.3 Mock AI Feedback Engine:** A service that generates structured feedback based on simulated responses.
- **1.4 User Dashboard:** List of past interviews and performance trends.

### Phase 2: Company/Recruiter Tools
- **2.1 Company Dashboard:** Overview of candidates and interview invitations.
- **2.2 Invitation System:** UI to "send" invitations (storing them in local state).

### Phase 3: Admin & Polishing
- **3.1 Admin Panel:** Global view of all locally stored data.
- **3.2 UI/UX Refinement:** Final styling pass to ensure the "cool" color palette and responsiveness.

## Execution Handoff

**Plan status:** ready

**Dispatch order:**
1. frontend_engineer — Build the core interview UI and local storage integration.

**Per-agent instructions:**
### 1. frontend_engineer
- **Phases:** Phase 1 (Core Individual User Experience)
- **Scope:** 
    - Implement a `useLocalStorage` hook to manage application state.
    - Create a "Mock Interview" page with a clean, high-end UI.
    - Build the Individual User Dashboard.
    - Use `lucide-react` for icons and ensure the palette matches a "DALL-E Studio" aesthetic (cool grays, blues, subtle gradients).
- **Files:** 
    - `src/hooks/use-storage.ts`
    - `src/components/InterviewSimulation.tsx`
    - `src/components/UserDashboard.tsx`
    - `src/App.tsx` (update routing)
- **Depends on:** none
- **Acceptance criteria:**
    - User can "start" an interview.
    - Data is saved to `localStorage`.
    - Dashboard displays previously "completed" interviews.
    - UI is responsive and follows the requested design aesthetic.
