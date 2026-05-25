# MSSQL Analysis Web App

A lightweight Flask web app that connects to Microsoft SQL Server, executes a query, and generates a quick analysis report.

## Features
- Connect to MSSQL using ODBC driver credentials.
- Run custom SQL queries.
- Generate report with:
  - row/column counts
  - null percentage per column
  - numeric summary stats (count, mean, std, min, max)
- View first 20 rows of returned data.

## Setup
1. Install dependencies:
   ```bash
   python -m venv .venv
   source .venv/bin/activate
   pip install -r requirements.txt
   ```
2. Optionally copy env defaults:
   ```bash
   cp .env.example .env
   ```
3. Run app:
   ```bash
   python app.py
   ```
4. Open http://localhost:5000

## Notes
- Ensure an MSSQL ODBC driver (for example, `ODBC Driver 18 for SQL Server`) is installed on your host machine.
- Use read-only SQL logins in production.
