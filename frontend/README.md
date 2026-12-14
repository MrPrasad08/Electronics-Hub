# ElectroHub Admin Frontend

React + Vite frontend for the ElectroHub admin application.

## Folder structure

```text
frontend/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── src/
    ├── api.js
    ├── App.jsx
    ├── main.jsx
    ├── style.css
    ├── components/
    │   ├── Login.jsx
    │   ├── Shell.jsx
    │   ├── Dashboard.jsx
    │   ├── Manager.jsx
    │   └── Protected.jsx
    └── config/
        └── managerConfig.js
```

## Run locally

1. Install Node.js (LTS).
2. Open this `frontend` folder in a terminal.
3. Run `npm install`.
4. Run `npm run dev`.

The API base URL defaults to `http://localhost:10000`. To override it, create a `.env` file and set `VITE_API_URL` to your Spring Boot backend URL.

Demo login:
- Email: `admin@electrohub.com`
- Password: `Admin@123`

The existing component behavior, routes, API endpoints, and payload handling have been retained while organizing the source into separate files.
