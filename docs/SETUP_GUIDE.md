# Windows Setup Guide

## Install software
1. Install Node.js LTS from https://nodejs.org/ (npm is bundled).
2. Install Visual Studio Code from https://code.visualstudio.com/.
3. Optional: install Git from https://git-scm.com/.
4. Optional: install MongoDB Community Server if database synchronization is required.
5. Open PowerShell and verify:

```powershell
node -v
npm -v
```

If Windows says a command is not recognized, restart VS Code/PowerShell after installation and check that the Node.js installer added Node to PATH.

## Extract and open
Extract `Xeno-OS-Simulator.zip` to a normal development folder (for example `C:\Users\YourName\Documents\`). In VS Code choose **File → Open Folder** and select `Xeno-OS-Simulator`. Open **Terminal → New Terminal**.

## Frontend

```powershell
cd frontend
npm install
npm run dev
```

Open the URL printed by Vite, usually `http://localhost:5173`.

## Optional backend
Open a second terminal at the project root:

```powershell
cd backend
copy .env.example .env
npm install
npm run dev
```

For MongoDB, ensure the service is running and set `MONGODB_URI` in `backend/.env`. MongoDB is not required for the core frontend learning and simulations.

## Verify
- Dashboard and curriculum load.
- Open a theory chapter and mark a concept complete.
- Visit the Practical Laboratory.
- Run a CPU scheduling example and inspect the Gantt chart and metrics.
- Run page replacement and inspect frame states.
- Run Banker's algorithm with valid matrices.
- Check progress/bookmarks after refreshing.
- Resize the browser to check responsive layout.

## Troubleshooting
- **node/npm not recognized:** reinstall Node LTS, ensure PATH is selected, restart terminal.
- **npm install fails:** check internet access, run `npm cache verify`, then retry `npm install`.
- **Port 5173 in use:** stop the other process or use `npm run dev -- --port 5174`.
- **Port 5000 in use:** change `PORT` in backend `.env`.
- **MongoDB connection error:** confirm MongoDB is installed/running and the URI is correct. Core frontend use does not depend on MongoDB.
- **Vite/import error:** run `npm install` from `frontend`, then restart `npm run dev`.
- **Blank page:** inspect the browser developer console and terminal for the first reported error.

## Production

```powershell
cd frontend
npm run build
npm run preview
```

For the API, run `npm start` from `backend` after installing dependencies and configuring environment variables.
