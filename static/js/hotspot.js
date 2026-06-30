// ===============================
// Initialize Map
// ===============================

var map = L.map('map').setView([22.9734, 78.6569], 5);

L.tileLayer(
    'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    {
        attribution: '© OpenStreetMap contributors'
    }
).addTo(map);


// ===============================
// Layers
// ===============================

var markerLayer = L.layerGroup().addTo(map);

var heatPoints = [];
var bounds = [];
var markers = [];


// ===============================
// Cluster Colors
// ===============================

const clusterColors = [
    "#ff4d4d",
    "#2196F3",
    "#4CAF50",
    "#FF9800",
    "#9C27B0",
    "#795548",
    "#E91E63",
    "#00BCD4",
    "#FFC107",
    "#3F51B5"
];


// ===============================
// Create Markers
// ===============================

hotspotData.forEach(function(place){

    let color;

    if(place.cluster == -1){

        color = "#808080";

    }else{

        color = clusterColors[
            Math.abs(place.cluster) %
            clusterColors.length
        ];

    }

    let marker = L.circleMarker(
        [place.lat, place.lng],
        {
            radius:8,
            fillColor:color,
            color:"#ffffff",
            weight:2,
            fillOpacity:0.9
        }
    ).bindPopup(`

        <div style="min-width:190px;">

            <h3 style="margin-bottom:8px;color:#174ea6;">
                ${place.city}
            </h3>

            <b>Crime:</b> ${place.crime}<br>

            <b>Cases:</b> ${place.cases}<br>

            <b>Severity:</b> ${place.severity}<br>

            <b>Cluster:</b> ${place.cluster}

        </div>

    `);

    marker.addTo(markerLayer);

    markers.push({
        marker: marker,
        data: place
    });

    heatPoints.push([
        place.lat,
        place.lng,
        place.cases
    ]);

    bounds.push([
        place.lat,
        place.lng
    ]);

});


// ===============================
// Heatmap
// ===============================

var heatLayer = L.heatLayer(

    heatPoints,

    {

        radius:30,
        blur:20,
        maxZoom:10

    }

);


// ===============================
// Fit Bounds
// ===============================

if(bounds.length){

    map.fitBounds(bounds,{padding:[40,40]});

}


// ===============================
// Toggle Buttons
// ===============================

document.getElementById("markerBtn").onclick=function(){

    if(map.hasLayer(heatLayer))
        map.removeLayer(heatLayer);

    map.addLayer(markerLayer);

}

document.getElementById("heatBtn").onclick=function(){

    if(map.hasLayer(markerLayer))
        map.removeLayer(markerLayer);

    map.addLayer(heatLayer);

}


// ===============================
// Search Filter
// ===============================

const searchBtn=document.getElementById("searchBtn");

if(searchBtn){

searchBtn.onclick=function(){

    markerLayer.clearLayers();

    let city=document.getElementById("citySearch").value.toLowerCase();

    let severity=document.getElementById("severityFilter").value;

    let filterBounds=[];

    markers.forEach(function(item){

        let ok=true;

        if(city!=""){

            if(!item.data.city.toLowerCase().includes(city))
                ok=false;

        }

        if(severity!=""){

            if(item.data.severity!=severity)
                ok=false;

        }

        if(ok){

            item.marker.addTo(markerLayer);

            filterBounds.push([
                item.data.lat,
                item.data.lng
            ]);

        }

    });

    if(filterBounds.length){

        map.fitBounds(filterBounds);

    }

}

}


// ===============================
// Reset
// ===============================

const resetBtn=document.getElementById("resetBtn");

if(resetBtn){

resetBtn.onclick=function(){

    document.getElementById("citySearch").value="";

    document.getElementById("severityFilter").value="";

    markerLayer.clearLayers();

    markers.forEach(function(item){

        item.marker.addTo(markerLayer);

    });

    map.fitBounds(bounds);

}

}


// ===============================
// Recent Hotspots Table
// ===============================

const table=document.getElementById("recentTable");

if(table){

    hotspotData.slice(0,10).forEach(function(place){

        table.innerHTML+=`

        <tr>

            <td>${place.city}</td>

            <td>${place.crime}</td>

            <td>${place.severity}</td>

        </tr>

        `;

    });

}