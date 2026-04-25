# Banker's Algorithm Simulator

A modern, SaaS-level web platform to simulate and visualize the **Banker's Algorithm** for deadlock avoidance in operating systems.

## 🚀 Features

*   **Interactive Matrices**: Easily edit Allocation, Max, and Available matrices.
*   **Step-by-Step Visualization**: Watch the algorithm execution process-by-process with real-time resource updates.
*   **Dynamic Resource Requests**: Simulate new resource requests from processes and see if they can be granted safely.
*   **Safety Status**: Instant detection of safe vs. unsafe states with safe sequence display.
*   **Persistent History**: Integration with Firebase Firestore to log and view past simulations.
*   **SaaS Dashboard**: Premium dark-themed UI with charts and utilization metrics.

## 🛠 Tech Stack

*   **Frontend**: React (Vite), Framer Motion, Recharts, Lucide Icons.
*   **Backend**: Node.js, Express.
*   **Database**: Firebase Firestore.
*   **Containerization**: Docker.
*   **Deployment**: Google Cloud Run.

## 📦 Getting Started Locally

### Prerequisites
*   Node.js (v18+)
*   npm

### Installation

1.  **Clone the repository**:
    ```bash
    git clone <your-repo-url>
    cd bankers-algorithm
    ```

2.  **Setup Backend**:
    ```bash
    cd server
    npm install
    # Create a .env file (optional for Firebase)
    # FIREBASE_SERVICE_ACCOUNT='{"project_id": "...", ...}'
    node index.js
    ```

3.  **Setup Frontend**:
    ```bash
    cd ../client
    npm install
    npm run dev
    ```

4.  **Visit**: `http://localhost:5173`

## 🐳 Running with Docker

```bash
docker build -t bankers-simulator .
docker run -p 5000:5000 bankers-simulator
```
Visit `http://localhost:5000`

---

## 📈 Banker's Algorithm Overview

The Banker's Algorithm is a resource allocation and deadlock avoidance algorithm that tests for safety by simulating the allocation for predetermined maximum possible amounts of all resources, then makes an "s-state" check to test for possible activities, before deciding whether allocation should be allowed to continue.

### Data Structures:
*   **Available**: Resources currently free.
*   **Max**: Maximum demand of each process.
*   **Allocation**: Resources currently held by processes.
*   **Need**: `Max - Allocation`.

---

### Project by Antigravity AI
Designed for scalability, robustness, and visual excellence.
