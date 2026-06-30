import pandas as pd

# ==========================
# Load Dataset
# ==========================

df = pd.read_csv("dataset/cleaned_crime.csv", encoding="utf-8-sig")

# Remove BOM and spaces from column names
df.columns = df.columns.str.replace("ï»¿", "", regex=False)
df.columns = df.columns.str.strip()

print("Columns Loaded:")
print(df.columns.tolist())

# ==========================
# Dashboard Statistics
# ==========================

def get_dashboard_stats():

    return {
        "records": len(df),
        "states": df["Area_Name"].nunique(),
        "groups": df["Group_Name"].nunique(),
        "cases": int(df["Cases_Reported"].sum())
    }


# ==========================
# Top 10 States
# ==========================

def get_top_states():

    return (
        df.groupby("Area_Name")["Cases_Reported"]
        .sum()
        .sort_values(ascending=False)
        .head(10)
    )


# ==========================
# Yearly Trend
# ==========================

def get_yearly_trend():

    return (
        df.groupby("Year")["Cases_Reported"]
        .sum()
        .sort_index()
    )


# ==========================
# Top Crime Groups
# ==========================

def get_group_data():

    return (
        df.groupby("Group_Name")["Cases_Reported"]
        .sum()
        .sort_values(ascending=False)
        .head(6)
    )


# ==========================
# Recent Records
# ==========================

def get_recent_data():

    return (
        df[
            [
                "Area_Name",
                "Group_Name",
                "Year",
                "Cases_Reported"
            ]
        ]
        .tail(10)
        .to_dict(orient="records")
    )