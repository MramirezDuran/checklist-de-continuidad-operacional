# Checklist Backend

This is a simple Node.js and Express backend for the Operational Continuity Checklist application. It uses a `db.json` file as a persistent data store.

## ❗️ Crucial: How to Run

For the main web application to work, this backend server **MUST** be running. The frontend application tries to connect to `http://localhost:3001` to load and save data. If the server is not running, you will see "Failed to fetch" errors in the browser.

### Steps to Run:

1.  **Open a new, separate terminal window** (leave your frontend terminal running).
2.  Navigate into this `backend` directory:
    ```bash
    cd backend
    ```
3.  Install the dependencies (you only need to do this the first time):
    ```bash
    npm install
    ```
4.  Start the development server:
    ```bash
    npm run dev
    ```

You should see a confirmation message in the terminal like:
`El servidor backend se está ejecutando en http://localhost:3001`

**Keep this terminal window open** while you use the main application. If you close it, the frontend will lose its connection and you will see "Failed to fetch" errors.

### ✅ Verifying the Server is Running

The easiest way to confirm the server is working is to check the terminal where you ran `npm run dev`. If you see the confirmation message above and there are no new error messages, you are all set! If the terminal shows any errors, the server has likely crashed and you will need to restart it.

---

## API Endpoints

-   **`GET /api/checklist`**
    -   Retrieves the currently saved project information and checklist state.
    -   Returns `null` if no data has been saved yet.

-   **`POST /api/checklist`**
    -   Saves the provided project information and checklist state.
    -   **Request Body:**
        ```json
        {
          "projectInfo": { ... },
          "checklistResults": [ ... ]
        }
        ```
