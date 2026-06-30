// ===============================
// GET DATA FROM FLASK
// ===============================

const trend_labels = JSON.parse(document.getElementById("trend-labels").textContent);
const trend_values = JSON.parse(document.getElementById("trend-values").textContent);

const group_labels = JSON.parse(document.getElementById("group-labels").textContent);
const group_values = JSON.parse(document.getElementById("group-values").textContent);

const state_labels = JSON.parse(document.getElementById("state-labels").textContent);
const state_values = JSON.parse(document.getElementById("state-values").textContent);


// ===============================
// LIVE DATE & TIME
// ===============================

function updateTime() {

    const now = new Date();

    document.getElementById("dateTime").innerHTML =
        now.toLocaleDateString() + " | " +
        now.toLocaleTimeString();

}

setInterval(updateTime,1000);
updateTime();


// ===============================
// COUNTER ANIMATION
// ===============================

document.querySelectorAll(".counter").forEach(counter=>{

    let target=parseInt(counter.innerText.replace(/,/g,""));

    let count=0;

    let speed=Math.ceil(target/80);

    function update(){

        if(count<target){

            count+=speed;

            if(count>target) count=target;

            counter.innerText=count.toLocaleString();

            requestAnimationFrame(update);

        }

    }

    update();

});


// ===============================
// LINE CHART
// ===============================

new Chart(document.getElementById("crimeChart"),{

    type:"line",

    data:{

        labels:trend_labels,

        datasets:[{

            label:"Crime Cases",

            data:trend_values,

            borderColor:"#3b82f6",

            backgroundColor:"rgba(59,130,246,.25)",

            fill:true,

            tension:.4

        }]

    },

    options:{
        responsive:true,
        maintainAspectRatio:false
    }

});


// ===============================
// PIE CHART
// ===============================

new Chart(document.getElementById("pieChart"),{

    type:"pie",

    data:{

        labels:group_labels,

        datasets:[{

            data:group_values,

            backgroundColor:[
                "#2563eb",
                "#ef4444",
                "#10b981",
                "#f59e0b",
                "#8b5cf6",
                "#06b6d4"
            ]

        }]

    },

    options:{

        responsive:true,

        maintainAspectRatio:false,

        plugins:{

            legend:{

                position:"bottom",

                labels:{
                    color:"white"
                }

            }

        }

    }

});


// ===============================
// BAR CHART
// ===============================

new Chart(document.getElementById("stateChart"),{

    type:"bar",

    data:{

        labels:state_labels,

        datasets:[{

            label:"Reported Cases",

            data:state_values,

            backgroundColor:"#2563eb"

        }]

    },

    options:{

        responsive:true,

        maintainAspectRatio:false,

        plugins:{

            legend:{
                display:false
            }

        },

        scales:{

            x:{
                ticks:{
                    color:"white"
                }
            },

            y:{
                ticks:{
                    color:"white"
                }
            }

        }

    }

});