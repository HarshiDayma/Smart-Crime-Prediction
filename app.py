from flask import Flask, render_template, request
from utils.data_loader import *
from utils.model import predict_cases, get_states, get_groups
from utils.model import *
from hotspot import get_hotspots,get_statistics
from flask import jsonify
from analytics import get_analytics
from flask import send_file
from reportlab.pdfgen import canvas


app = Flask(__name__)
app.config.from_object("config.Config")

@app.route("/dashboard")
def dashboard():

    stats = get_dashboard_stats()

    trend = get_yearly_trend()

    top = get_top_states()

    groups = get_group_data()

    recent_data = get_recent_data()

    return render_template(

        "dashboard.html",

        stats=stats,

        trend_labels=[str(x) for x in trend.index],
        trend_values=[int(x) for x in trend.values],

        top_labels=[str(x) for x in top.index],
        top_values=[int(x) for x in top.values],

        group_labels=[str(x) for x in groups.index],
        group_values=[int(x) for x in groups.values],

        recent_data=recent_data

    )

@app.route("/prediction", methods=["GET", "POST"])
def prediction():

    result = None
    labels = []
    values = []
    history = []   # ✅ FIX: always define it

    if request.method == "POST":

        state = request.form["state"]
        crime = request.form["crime"]
        year = int(request.form["year"])

        history = get_history(state, crime)
        result = predict_cases(state, crime, year)

        labels, values = get_prediction_history(
            state,
            crime,
            year
        )

    return render_template(
        "prediction.html",
        states=get_states(),
        groups=get_groups(),
        result=result,
        trend_labels=labels,
        trend_values=values,
        history=history   # ✅ now always exists
    )

@app.route("/analytics")
def analytics():

    data = get_analytics()

    return render_template(

        "analytics.html",

        data=data

    )

@app.route("/hotspot")
def hotspot():

    hotspots = get_hotspots()

    stats = get_statistics()

    return render_template(
        "hotspot.html",
        hotspots=hotspots,
        stats=stats
    )

@app.route("/")
def about():
    return render_template("about.html")

import pandas as pd
import os

@app.route("/export_csv")
def export_csv():

    path = os.path.join("dataset","hotspot_data.csv")

    return send_file(
        path,
        as_attachment=True
    )

@app.route("/export_pdf")
def export_pdf():

    pdf_path="crime_report.pdf"

    c=canvas.Canvas(pdf_path)

    c.setFont("Helvetica-Bold",18)

    c.drawString(180,800,"Crime Analytics Report")

    df=pd.read_csv("dataset/hotspot_data.csv")

    y=760

    c.setFont("Helvetica",11)

    for index,row in df.head(25).iterrows():

        c.drawString(

            40,

            y,

            f"{row['City']} | {row['Crime_Type']} | Cases:{row['Cases']}"

        )

        y-=20

    c.save()

    return send_file(

        pdf_path,

        as_attachment=True

    )

if __name__ == "__main__":
    app.run(debug=True)