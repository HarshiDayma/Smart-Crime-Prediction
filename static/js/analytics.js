// ===============================
// Common Chart Configuration
// ===============================

Chart.defaults.font.family = "'Segoe UI', sans-serif";
Chart.defaults.plugins.legend.labels.color = "#374151";
Chart.defaults.color = "#374151";


// ===============================
// Monthly Crime Trend
// ===============================

new Chart(

    document.getElementById("trendChart"),

    {

        type:"line",

        data:{

            labels:monthLabels,

            datasets:[{

                label:"Crime Cases",

                data:monthValues,

                borderColor:"#2563eb",

                backgroundColor:"rgba(37,99,235,.15)",

                borderWidth:3,

                fill:true,

                tension:.4,

                pointRadius:5,

                pointBackgroundColor:"#2563eb"

            }]

        },

        options:{

            responsive:true,

            maintainAspectRatio:false

        }

    }

);


// ===============================
// Crime Distribution
// ===============================

new Chart(

    document.getElementById("crimeChart"),

    {

        type:"pie",

        data:{

            labels:crimeLabels,

            datasets:[{

                data:crimeValues,

                backgroundColor:[

                    "#2563eb",

                    "#ef4444",

                    "#22c55e",

                    "#f59e0b",

                    "#8b5cf6",

                    "#06b6d4",

                    "#ec4899"

                ]

            }]

        },

        options:{

            responsive:true,

            maintainAspectRatio:false

        }

    }

);


// ===============================
// Top Cities
// ===============================

new Chart(

    document.getElementById("cityChart"),

    {

        type:"bar",

        data:{

            labels:cityLabels,

            datasets:[{

                label:"Cases",

                data:cityValues,

                backgroundColor:"#2563eb",

                borderRadius:8

            }]

        },

        options:{

            responsive:true,

            maintainAspectRatio:false,

            indexAxis:'y'

        }

    }

);


// ===============================
// Severity Analysis
// ===============================

new Chart(

    document.getElementById("severityChart"),

    {

        type:"doughnut",

        data:{

            labels:severityLabels,

            datasets:[{

                data:severityValues,

                backgroundColor:[

                    "#ef4444",

                    "#f59e0b",

                    "#22c55e"

                ]

            }]

        },

        options:{

            responsive:true,

            maintainAspectRatio:false,

            cutout:"60%"

        }

    }

);