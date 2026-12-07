# Xeno OS Simulator
**Understand. Visualize. Simulate.**

A React + JavaScript learning and simulation platform based on the supplied PMAS Arid Agriculture University CSC-301 Operating Systems course outline. The frontend works independently; the Express/MongoDB API is optional.

## Features
- Curriculum organized by academic topic (not week number), based on the provided theory and lab outline.
- Theory library with topic navigation, reading view, bookmarks and completion tracking.
- Practical lab with configurable FCFS, SJF, Priority and Round Robin scheduling; FIFO, LRU and Optimal page replacement; Banker's safety algorithm; First/Best/Worst Fit memory allocation; and conceptual IPC, dining philosophers and file-allocation demonstrations.
- Dynamic process rows and configurable simulator inputs.
- Gantt timeline, page-frame trace, resource-safety steps, allocation tables and calculated scheduling metrics.
- Local browser persistence for learning progress and bookmarks.
- Optional Node/Express/MongoDB progress API.
- Responsive layout and light/dark theme.

## Requirements
- Node.js 20 LTS or newer (npm included)
- VS Code (recommended)
- MongoDB Community Server only if using database synchronization

## Run on Windows
1. Extract the ZIP and open the `Xeno-OS-Simulator` folder in VS Code.
2. Open a terminal and install frontend dependencies:

   ```powershell
   cd frontend
   npm install
   npm run dev
   ```

3. Open the local Vite URL shown in the terminal, normally `http://localhost:5173`.
4. Optional backend: open a second terminal:

   ```powershell
   cd backend
   copy .env.example .env
   npm install
   npm run dev
   ```

5. To enable database persistence, install/start MongoDB and keep the `MONGODB_URI` value in `backend/.env`. The API health endpoint is `http://localhost:5000/api/health`.

The current React client uses browser localStorage for progress. The API is supplied as an optional integration point; authentication and automatic client-to-API synchronization are not included in this release.

## Production build

```powershell
cd frontend
npm run build
npm run preview
```

The output is generated in `frontend/dist`.

## Simulator conventions
- Priority scheduling: a lower numeric value means higher priority.
- SJF in this release is non-preemptive.
- Round Robin uses the configured positive time quantum.
- Banker’s algorithm accepts one comma-separated Available vector and semicolon-separated rows in Allocation and Max matrices.
- Memory allocation accepts comma-separated partition sizes and process sizes.
- Page replacement accepts a whitespace- or comma-separated reference string.

## Academic note
Simulations are educational models implemented in JavaScript. They do not execute real kernel instructions, perform host OS scheduling, or access physical memory. Verify the assumptions and calculations against your instructor's lecture conventions.

## Project structure
- `frontend/` React/Vite application and algorithms
- `backend/` optional Express API and Mongoose model
- `docs/` curriculum mapping, algorithms and setup notes
