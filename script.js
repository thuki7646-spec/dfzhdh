const apiKey = "a624721f5ac51fbe51589472fac68765";

const cities = [
    "Almaty", "Astana", "Shymkent", "Karaganda",
    "Aktobe", "Atyrau", "Taraz", "Semey",
    "Oskemen", "Kostanay", "Pavlodar",
    "Kyzylorda", "Oral", "Petropavl"
];

function showCities() {
    const input = document.getElementById("cityInput").value.toLowerCase();
    const suggestions = document.getElementById("suggestions");
    suggestions.innerHTML = "";

    if (!input) return;

    const filtered = cities.filter(city =>
        city.toLowerCase().startsWith(input)
    );

    filtered.forEach(city => {
        const div = document.createElement("div");
        div.className = "suggestion";
        div.innerText = city;
        div.onclick = () => {
            document.getElementById("cityInput").value = city;
            suggestions.innerHTML = "";
        };
        suggestions.appendChild(div);
    });
}

async function getWeather() {
    const city = document.getElementById("cityInput").value;
    const result = document.getElementById("result");

    if (!city) {
        result.innerHTML = "Қала атауын енгізіңіз!";
        return;
    }

    try {
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric&lang=kk`
        );

        if (!response.ok) throw new Error("Қала табылмады");

        const data = await response.json();

        result.innerHTML = `
            <p><b>Қала:</b> ${data.name}</p>
            <p><b>Температура:</b> ${data.main.temp} °C</p>
            <p><b>Сипаттама:</b> ${data.weather[0].description}</p>
            <p><b>Ылғалдылық:</b> ${data.main.humidity}%</p>
        `;
    } catch (error) {
        result.innerHTML = error.message;
    }
}
