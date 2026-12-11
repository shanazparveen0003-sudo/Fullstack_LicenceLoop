# LicenseLoop frontend

## API configuration

Local development uses `http://localhost:5000/api` by default. For a deployed frontend, set `VITE_API_URL` to the public backend URL, including `/api` (for example, `https://your-backend.example.com/api`), in the frontend host's build environment, then rebuild and redeploy the frontend. Production builds do not fall back to localhost.
