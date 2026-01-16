# Credit Card Report Analyzer

A full-stack application for analyzing credit card machine reports using OCR and automated business logic.

## Features

-   **Dashboard Interface**: Upload report images via drag-and-drop or camera.
-   **OCR Processing**: Extracts text from images using `tesseract.js`.
-   **Data Analysis**: Calculates Total, Average Ticket, and Debit vs Credit distribution.
-   **Insights**: Automated business insights and action plans.
-   **History**: View past analyses.

## Tech Stack

-   **Frontend**: React, Vite, TailwindCSS, shadcn/ui
-   **Backend**: Node.js, Express, Tesseract.js
-   **Database**: PostgreSQL with Drizzle ORM

## Local Development

1.  Install dependencies:
    ```bash
    npm install
    ```

2.  Set up the database:
    -   Ensure you have a PostgreSQL database running.
    -   Set the `DATABASE_URL` environment variable in a `.env` file (or your environment).
    -   Push the schema:
        ```bash
        npm run db:push
        ```

3.  Run the development server:
    ```bash
    npm run dev
    ```
    The application will start on port 5000 (frontend and backend).

## Deployment on Render

This project is configured for deployment on Render.

1.  Create a new **Web Service** on Render.
2.  Connect your repository.
3.  Use the following settings:
    -   **Build Command**: `npm install && npm run build`
    -   **Start Command**: `npm start`
4.  Add the following Environment Variables:
    -   `DATABASE_URL`: Your PostgreSQL connection string (you can create a PostgreSQL database on Render and link it).
    -   `NODE_ENV`: `production`

Alternatively, you can use the `render.yaml` file provided in this repository to deploy using **Blueprints**.
