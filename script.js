async function getWeather() {
            let city = document.getElementById("city").value.trim();
            let result = document.getElementById("result");

            if (city === "") {
                result.innerHTML = "<p style='color:red;'>Please enter a city!</p>";
                return;
            }

            let apiKey = "8cb8382805b68a7051e73bc9e6fa79da"; 
            let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

            try {
                let res = await fetch(url);
                let data = await res.json();

                if (data.cod === "404") {
                    result.innerHTML = "<p style='color:red;'>City not found!</p>";
                    return;
                }

                let weatherIcon = `http://openweathermap.org/img/w/${data.weather[0].icon}.png`;

                result.innerHTML = `
                    <img src="${weatherIcon}" style="width:80px;height:80px;" alt="${data.weather[0].description}">
                    <h3>${data.name}, ${data.sys.country}</h3>
                    <h1>${data.main.temp}°C</h1>
                    <p>${data.weather[0].main} - ${data.weather[0].description}</p>
                    <p>Humidity: ${data.main.humidity}%</p>
                    <p>Wind Speed: ${data.wind.speed} m/s</p>
                `;

            } catch (error) {
                result.innerHTML = "<p style='color:red;'>Error fetching data!</p>";
            }
        }