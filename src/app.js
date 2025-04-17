// import { convertDate } from '../utils.js';


//     const zipInput = document.getElementById("zipInput");
//     const fetchBtn = document.getElementById("lookupBtn");
//     const geoDataDiv = document.getElementById("geoData");
  
//     fetchBtn.addEventListener("click", async () => {
//         const zipCode = zipInput.value.trim();
//         const geoUrl = `https://se-weather-api.herokuapp.com/api/v1/geo?zip_code=${zipCode}`;

//         const geoResponse = await fetch(geoUrl);
//         if (!geoResponse.ok) throw new Error("Geo data fetch failed.", geoData.error);
//         const geoData = await geoResponse.json();

//         const { latitude, longitude } = geoData;
        
//         const today = new Date();
//         const formattedDate = `${(today.getMonth() + 1).toString().padStart(2, '0')}/${today.getDate().toString().padStart(2, '0')}/${today.getFullYear()}`;
      
//         const forecastAPIUrl = `https://se-weather-api.herokuapp.com/api/v1/forecast?latitude=${latitude}&longitude=${longitude}&date=${formattedDate}`;
//         // const forecastAPIUrl = `https://se-weather-api.herokuapp.com/api/v1/forecast?latitude=${latitude}&longitude=${longitude}&date=04/16/2025`;
        
//         const forecastResponse = await fetch(forecastAPIUrl);
//         if (!forecastResponse.ok) throw new Error("Forecast data fetch failed.");
//         const forecastData = await forecastResponse.json();
    
//         geoDataDiv.innerHTML += `<pre>Wheater forecast for ${geoData.city}, ${geoData.regionCode}</pre>`;

//         console.log("Geo data", geoData);
//         console.log("Forecast data", forecastData);

//     });
    

// });
console.log("hello world");

let forecastData = null; 
let  geoData = null;
let geoDataDiv = null; 


document.getElementById("lookupBtn").addEventListener("click", async () => {
    const zipInput = document.getElementById("zipInput");
     geoDataDiv = document.getElementById("geoData");
    const zipCode = zipInput.value.trim();

    try {
        const geoUrl = `https://se-weather-api.herokuapp.com/api/v1/geo?zip_code=${zipCode}`;
        const geoResponse = await fetch(geoUrl);
        if (!geoResponse.ok) throw new Error("Geo data fetch failed.");
        geoData = await geoResponse.json();
        const { latitude, longitude } = geoData;

        const today = new Date();
        const formattedDate = `${(today.getMonth() + 1).toString().padStart(2, '0')}/${today.getDate().toString().padStart(2, '0')}/${today.getFullYear()}`;
      
        const forecastAPIUrl = `https://se-weather-api.herokuapp.com/api/v1/forecast?latitude=${latitude}&longitude=${longitude}&date=${formattedDate}`;
        const forecastResponse = await fetch(forecastAPIUrl);
        if (!forecastResponse.ok) throw new Error("Forecast data fetch failed.");
        forecastData = await forecastResponse.json();

    
        printForecast();

    } catch (error) {
        console.error("Error:", error.message);
    }
});

function printForecast() {
    if (forecastData) {
        geoDataDiv.innerHTML = ""; // Clear any previous content

        geoDataDiv.innerHTML += `<h2>Weather Forecast for ${geoData.city}, ${geoData.regionCode}</h2>`;
        console.log("Days", forecastData);
        const days = forecastData.daily.data.slice(0, 3); // First 3 days

        const conditionIcons = {
            "sunny": "img/sunny.png",
            "cloudy": "img/cloudy.png",
            "rain": "img/rain.png",
            "snow": "img/snow.png"
        };

        let tableHTML = `
            <table border="0" cellpadding="8" cellspacing="20">
                <thead>
                    <tr>
                        <th>Day 1</th>
                        <th>Day 2</th>
                        <th>Day 3</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        
                        <td>${days[0].time}</td>
                        <td>${days[1].time}</td>
                        <td>${days[2].time}</td>
                    </tr>
                    <tr>
                        
                        <td><strong>${days[0].temperatureHigh}</strong> / ${days[0].temperatureLow} (°F)</td>
                        <td><strong>${days[1].temperatureHigh}</strong> / ${days[1].temperatureLow}</strong> (°F)</td>
                        <td><strong>${days[2].temperatureHigh}</strong> / ${days[2].temperatureLow}</strong> (°F)</td>
                    </tr>
                    <tr>                        
                        <td><img src="${conditionIcons[days[0].icon]}" width="40"></td>
                        <td><img src="${conditionIcons[days[1].icon]}" width="40"></td>
                        <td><img src="${conditionIcons[days[2].icon]}" width="40"></td>
                    </tr>
                </tbody>
            </table>
        `;

        geoDataDiv.innerHTML += tableHTML;
    } else {
        console.log("Forecast data is not available yet.");
    }
}
