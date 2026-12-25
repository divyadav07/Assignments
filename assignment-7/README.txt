# Course Management System - corrected test setup

1. Copy your existing `.env` file into this project root. Do not upload or share it.
2. Install dependencies with `npm install`.
3. Run one test at a time:
   - `npm run test:courses`
   - `npm run test:modules`
   - `npm run test:users`

Each test prints its results and closes the MySQL connection in `finally`, so Node.js can exit after the test completes.

The test scripts create temporary records and delete those same records. They do not delete or modify the seeded course, module, or user records.

Required `.env` keys:
DB_HOST=
DB_USER=
DB_PASSWORD=
DB_NAME=
DB_PORT=
