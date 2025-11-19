const input = document.querySelector("input");
const btn = document.getElementById("button");
const icon = document.querySelector(".icon");
const weather = document.querySelector(".weather");
const temperature = document.querySelector(".temperature");
const description = document.querySelector(".description");

btn.addEventListener("click", () => {
    let city = input.value;
    getWeather(city);
});

function getWeather(city) {
    console.log(city);

    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${'042b7fdf9d6a1be79725dbeb2dfe5a28'}`)
        .then(response => response.json())
        .then(data => {
            console.log(data);
            
            // Get weather icon
            const iconCode = data.weather[0].icon;
            icon.innerHTML = `<img src="https://openweathermap.org/img/wn/${iconCode}.png" alt="Weather Icon"/>`;

            // Get city and country
            const weatherCity = data.name;
            const weatherCountry = data.sys.country;
            weather.innerHTML = `${weatherCity}, ${weatherCountry}`;

            // Get temperature and convert from Kelvin to Celsius
            const weatherTemp = data.main.temp - 273.15;
            temperature.innerHTML = `${weatherTemp.toFixed(2)}°C`;

            // Optional: Get weather description
            const weatherDescription = data.weather[0].description;
            description.innerHTML = weatherDescription.charAt(0).toUpperCase() + weatherDescription.slice(1);
        })
        .catch(error => {
            console.error("Error fetching weather data:", error);
            // Handle the error (e.g., show a message to the user)
        });
}
