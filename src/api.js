const GEO_URL = "https://se-weather-api.herokuapp.com/api/v1/geo?zip_code=60601";
const FORECAST_URL = "https://se-weather-api.herokuapp.com/api/v1/forecast";

export async function getGeolocation() {
    try {
        const res = await fetch(GEO_URL);
        if(!res.ok) throw new Error("Geo request failed");
        return await res.json();
    } catch (error) {
        throw new Error("Error fetching geolocation");
    }
}

export async function getForecast(lat, lon, date) {
    try {
        const res = await fetch(`${FORECAST_URL}?latitude=${lat}&longitude=${lon}&date=${date}`);
        if(!res.ok) throw new Error("Forecast request failed");
        return await res.json();
    } catch (error) {
        throw new Error("Error fetching forecast");
    }
}