import { getGeolocation, getForecast } from "./api.js";
import { showError, renderWeather } from "./ui.js";
import { convertDate } from "./utils.js";


async function init() {

    try {
        const geo = await getGeolocation();

        // Format date to work with mm/dd/yy 
        const date = new Intl.DateTimeFormat("en-US", {
            month: "2-digit",
            day: "2-digit",
            year: "2-digit"
        }).format(new Date());

        const forecast = await getForecast(geo.latitude, geo.longitude, date);

        // Get the current day plus the next 2 days
        const days = forecast.daily.data.slice(0, 3);

        /**
         * Maps forecast data into a simplified structure for rendering.
         * Converts timestamps to weekday labels and formats temperatures.
         */
        const formattedDays = days.map((day, index) => {
            const dateObj = new Date(convertDate(day.time));

            return {
                label: index === 0 ?
                    "Today" :
                    dateObj.toLocaleDateString("en-US", {
                        weekday: "long"
                    }),
                icon: day.icon,
                temperatureHigh: Math.round(day.temperatureHigh),
                temperatureLow: Math.round(day.temperatureLow),
                description: day.summary
            };
        });

        renderWeather({
            city: geo.city,
            days: formattedDays
        });

    } catch (error) {
        showError(error.message);
    }
}

init();