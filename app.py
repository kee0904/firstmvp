import os
from datetime import datetime

import pandas as pd
import pyodbc
from flask import Flask, render_template, request

app = Flask(__name__)


def build_connection_string(server: str, database: str, username: str, password: str, driver: str) -> str:
    return (
        f"DRIVER={{{driver}}};"
        f"SERVER={server};"
        f"DATABASE={database};"
        f"UID={username};"
        f"PWD={password};"
        "TrustServerCertificate=yes;"
    )


def run_query(connection_string: str, query: str) -> pd.DataFrame:
    with pyodbc.connect(connection_string, timeout=15) as conn:
        return pd.read_sql_query(query, conn)


def generate_report(df: pd.DataFrame) -> dict:
    if df.empty:
        return {
            "row_count": 0,
            "column_count": 0,
            "numeric_summary": {},
            "null_summary": {},
            "generated_at": datetime.utcnow().isoformat() + "Z",
        }

    numeric_df = df.select_dtypes(include=["number"])
    numeric_summary = {}
    if not numeric_df.empty:
        desc = numeric_df.describe().round(2)
        numeric_summary = {
            col: {
                "count": float(desc.loc["count", col]),
                "mean": float(desc.loc["mean", col]),
                "std": float(desc.loc["std", col]) if "std" in desc.index else 0.0,
                "min": float(desc.loc["min", col]),
                "max": float(desc.loc["max", col]),
            }
            for col in desc.columns
        }

    null_summary = (df.isnull().sum() / len(df) * 100).round(2).to_dict()

    return {
        "row_count": int(len(df)),
        "column_count": int(len(df.columns)),
        "numeric_summary": numeric_summary,
        "null_summary": null_summary,
        "generated_at": datetime.utcnow().isoformat() + "Z",
    }


@app.route("/", methods=["GET", "POST"])
def index():
    context = {
        "error": None,
        "report": None,
        "preview": None,
        "form": {
            "server": os.getenv("MSSQL_SERVER", ""),
            "database": os.getenv("MSSQL_DATABASE", ""),
            "username": os.getenv("MSSQL_USERNAME", ""),
            "driver": os.getenv("MSSQL_DRIVER", "ODBC Driver 18 for SQL Server"),
            "query": "SELECT TOP 100 * FROM YourTable",
        },
    }

    if request.method == "POST":
        form = {
            "server": request.form.get("server", "").strip(),
            "database": request.form.get("database", "").strip(),
            "username": request.form.get("username", "").strip(),
            "password": request.form.get("password", "").strip(),
            "driver": request.form.get("driver", "ODBC Driver 18 for SQL Server").strip(),
            "query": request.form.get("query", "").strip(),
        }
        context["form"].update(form)

        try:
            conn_str = build_connection_string(
                form["server"], form["database"], form["username"], form["password"], form["driver"]
            )
            df = run_query(conn_str, form["query"])
            report = generate_report(df)
            context["report"] = report
            context["preview"] = df.head(20).to_dict(orient="records")
            context["columns"] = list(df.columns)
        except Exception as exc:
            context["error"] = str(exc)

    return render_template("index.html", **context)


if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)
