# Banker's Algorithm Simulator: Platform Overview & User Guide

The **Banker's Algorithm Simulator** is a full-stack SaaS-level platform designed for the interactive visualization of deadlock avoidance in operating systems. It provides a premium, dark-themed experience with real-time computational feedback.

---

## 1. High-Level Architecture

The platform follows a strictly modular **three-tier architecture**:

- **Frontend (React)**: A highly interactive UI built with **Vite**, **Framer Motion** (for animations), and **Recharts** (for resource tracking). It communicates with the backend via RESTful APIs.
- **Backend (Node.js/Express)**: A robust middleware layer that handles routing, request validation, and serves the static frontend assets.
- **Algorithm Service (Core Logic)**: A dedicated JavaScript service layer (`bankerService.js`) that performs the mathematical heavy lifting of the Banker's Algorithm, ensuring the core logic is decoupled from the UI and API.

---

## 2. Platform Structure

The project has been refactored into a clean, professional structure:

```text
bankers-simulator/
├── backend/
│   ├── services/       # Core Algorithm (bankerService.js)
│   ├── controllers/    # Request Handling (bankerController.js)
│   ├── routes/         # API Endpoints (/api/run, /api/request)
│   └── server.js       # Main entry point & static hosting
│
├── frontend/
│   ├── src/
│   │   ├── components/ # InputTable, ResultDisplay, Visualization
│   │   ├── pages/      # Main Home Dashboard
│   │   ├── services/   # Frontend API client
│   │   └── App.jsx     # Main React container
│
└── Dockerfile          # Multi-stage production container build
```

---

## 3. Key Features

- **Interactive Matrix Input**: Edit the **Allocation** and **Maximum** resource matrices directly through a grid.
- **Real-Time Safety Detection**: Instantly calculates whether the system is in a **Safe** or **Unsafe** state.
- **Dynamic Visualization**: Watch the system execute process-by-process in a guided animation that shows resources being granted and released.
- **Resource Request Simulation**: Add custom resource requests for any process. The system pre-calculates if the request is safe before allowing it (Deadlock Avoidance).
- **Utilization Dashboard**: A sidebar chart tracks available vs. total resources for quick visual reference.

---

## 4. How to Use the Platform

Follow these steps to explore the simulator:

### Step 1: Input System Parameters
On the main dashboard, you'll see two primary tables:
1.  **Allocation Matrix**: The resources currently held by each process (P0-P4).
2.  **Maximum Matrix**: The total resources each process might potentially need.
*You can click on any cell to change its value. The "Available" resources are automatically calculated or manually adjusted.*

### Step 2: Run the Algorithm
Click the **"Run Algorithm"** button in the top control bar.
- If the system is **Safe**, the **Safe Sequence** (e.g., P1 → P3 → P0 → P2 → P4) will appear in a green banner.
- The **Execution Trace** will start an animation, showing exactly which process is being granted resources and how the available pool grows as processes finish.
- If the system is **Unsafe**, a red shield warning will appear, indicating that a deadlock is possible.

### Step 3: Simulate a Resource Request
Click **"Add Request"** to open a modal:
1.  Enter the **Process ID** (e.g., `1`).
2.  Enter the **Resource Vector** (the specific resources being requested).
3.  Click **Submit**.
*The server will run a safety check on the "pretended state." If granting the request leads to an unsafe state, the system will deny the request and warn you.*

### Step 4: Reset
Use the **"Reset"** button to return to the default textbook example for quick testing.

---

## 5. Deployment Overview

The platform is containerized using **Docker** and deployed on **Google Cloud Run** using a project-specific project ID (`bankers-241094`). This allows the platform to scale dynamically and remain highly available.

- **Frontend Build**: Optimized production bundle served via Express.
- **API Runtime**: Node.js 20 environment on Google Cloud.
- **Endpoint Security**: Unauthenticated access allowed for public demonstration.

---
*Created for the Banker's Algorithm Simulator Development.*
