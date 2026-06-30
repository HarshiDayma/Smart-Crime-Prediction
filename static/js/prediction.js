const chart=document.getElementById("predictionChart");

if(chart){

const labels=JSON.parse(
document.getElementById("prediction-labels").textContent
);

const values=JSON.parse(
document.getElementById("prediction-values").textContent
);

new Chart(chart,{

type:"line",

data:{

labels:labels,

datasets:[{

label:"Crime Cases",

data:values,

borderColor:"#3b82f6",

backgroundColor:"rgba(59,130,246,.15)",

fill:true,

tension:.4,

pointRadius:5,

borderWidth:3

}]

},

options:{

responsive:true,

maintainAspectRatio:false,

plugins:{

legend:{

labels:{

color:"white"

}

}

},

scales:{

x:{

ticks:{

color:"white"

},

grid:{

color:"rgba(255,255,255,.08)"

}

},

y:{

ticks:{

color:"white"

},

grid:{

color:"rgba(255,255,255,.08)"

}

}

}

}

});

}