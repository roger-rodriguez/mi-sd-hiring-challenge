import { getForecastForZip } from "./api";

const DEFAULT_ZIP = "90210";

getForecastForZip(DEFAULT_ZIP)
  .then(({ geo, forecast }) => {
    console.log("Geo response:", geo);
    console.log("Forecast response:", forecast);

    const app = document.getElementById("app");
    const content = document.getElementById("content");
    content.innerHTML = `
      <pre style="background:#f5f5f5; padding:1rem; overflow:auto; font-size:12px;">
<strong>Geo response:</strong>
${JSON.stringify(geo, null, 2)}

<strong>Forecast response:</strong>
${JSON.stringify(forecast, null, 2)}
      </pre>
    `;
  })
  .catch((err) => {
    console.error(err);
    const content = document.getElementById("content");
    content.innerHTML = `<p style="color:red;">Error: ${err.message}</p>`;
  });
