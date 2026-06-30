import os
import pandas as pd
from sklearn.cluster import DBSCAN

# ==========================================
# Load Dataset
# ==========================================

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

csv_path = os.path.join(BASE_DIR, "dataset", "hotspot_data.csv")

df = pd.read_csv(csv_path)

# Remove unwanted spaces from column names
df.columns = df.columns.str.strip()

# ==========================================
# DBSCAN Clustering
# ==========================================

coordinates = df[["Latitude", "Longitude"]].values

dbscan = DBSCAN(
    eps=0.03,
    min_samples=4
)

df["Cluster"] = dbscan.fit_predict(coordinates)

# ==========================================
# Statistics
# ==========================================

total_hotspots = len(df)

high_risk = len(df[df["Severity"] == "High"])

medium_risk = len(df[df["Severity"] == "Medium"])

low_risk = len(df[df["Severity"] == "Low"])

cluster_count = len(set(df["Cluster"])) - (1 if -1 in df["Cluster"].values else 0)

# ==========================================
# Return Marker Data
# ==========================================

def get_hotspots():

    hotspots = []

    for _, row in df.iterrows():

        hotspots.append({

            "crime_id": int(row["Crime_ID"]),

            "date": str(row["Date"]),

            "city": row["City"],

            "crime": row["Crime_Type"],

            "cases": int(row["Cases"]),

            "severity": row["Severity"],

            "cluster": int(row["Cluster"]),

            "lat": float(row["Latitude"]),

            "lng": float(row["Longitude"])

        })

    return hotspots

# ==========================================
# Dashboard Statistics
# ==========================================

def get_statistics():

    return {

        "total_hotspots": total_hotspots,

        "high_risk": high_risk,

        "medium_risk": medium_risk,

        "low_risk": low_risk,

        "clusters": cluster_count

    }