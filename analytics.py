import pandas as pd
import os
from flask import request

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
csv_path = os.path.join(BASE_DIR, "dataset", "hotspot_data.csv")

df = pd.read_csv(csv_path)
df["Date"] = pd.to_datetime(df["Date"])


def get_analytics():

    # ==========================
    # Apply Filters
    # ==========================

    filtered = df.copy()

    year = request.args.get("year")
    city = request.args.get("city")
    crime = request.args.get("crime")

    if year:
        filtered = filtered[
            filtered["Date"].dt.year == int(year)
        ]

    if city:
        filtered = filtered[
            filtered["City"] == city
        ]

    if crime:
        filtered = filtered[
            filtered["Crime_Type"] == crime
        ]

    # ==========================
    # Statistics
    # ==========================

    total_crimes = int(filtered["Cases"].sum())

    average_cases = round(filtered["Cases"].mean(), 2) if len(filtered) else 0

    city_group = filtered.groupby("City")["Cases"].sum()

    if len(city_group) > 0:

        highest_city = city_group.idxmax()
        highest_cases = int(city_group.max())

    else:

        highest_city = "N/A"
        highest_cases = 0

    # ==========================
    # Charts
    # ==========================

    crime_counts = (
        filtered.groupby("Crime_Type")["Cases"]
        .sum()
    )

    severity_counts = (
        filtered.groupby("Severity")["Cases"]
        .sum()
    )

    city_counts = (
        filtered.groupby("City")["Cases"]
        .sum()
        .sort_values(ascending=False)
        .head(10)
    )

    monthly = filtered.copy()

    monthly["Month"] = monthly["Date"].dt.strftime("%b")

    monthly_cases = (
        monthly.groupby("Month")["Cases"]
        .sum()
        .reindex(
            [
                "Jan","Feb","Mar","Apr",
                "May","Jun","Jul","Aug",
                "Sep","Oct","Nov","Dec"
            ],
            fill_value=0
        )
    )

    # ==========================
    # Table
    # ==========================

    table_data = []

    for city_name, value in city_counts.items():

        table_data.append({

            "city": city_name,

            "cases": int(value)

        })

    # ==========================
    # Return
    # ==========================

    return {

        "stats":{

            "total":total_crimes,

            "average":average_cases,

            "highest_city":highest_city,

            "highest_cases":highest_cases

        },

        "crime_labels":crime_counts.index.tolist(),
        "crime_values":crime_counts.values.tolist(),

        "severity_labels":severity_counts.index.tolist(),
        "severity_values":severity_counts.values.tolist(),

        "city_labels":city_counts.index.tolist(),
        "city_values":city_counts.values.tolist(),

        "month_labels":monthly_cases.index.tolist(),
        "month_values":monthly_cases.values.tolist(),

        "table_data":table_data,

        "years":sorted(df["Date"].dt.year.unique()),

        "cities":sorted(df["City"].unique()),

        "crimes":sorted(df["Crime_Type"].unique())

    }