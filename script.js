const apikey="1336a794f963a290b5c5b03c5f8bd16c";

function getWeather(city) {
    const apiurl="https://api.openweathermap.org/data/2.5/weather?q="+city +"&units=metric&appid=" + apikey;
    fetch(apiurl)
    .then(response => response.json())
    .then(data => {
         if (data.cod == "404") {
            alert("City not found ❌");
            return;
        }
        console.log(data);
        document.getElementById("cityname").innerHTML = data.name;
        document.getElementsByClassName("midtext")[0].innerHTML = data.main.temp + "°C";
        document.getElementById("humidityval").innerHTML = data.main.humidity+"%";
        document.getElementById("windval").innerHTML = data.wind.speed+"km/hr";

        // document.getElementsByClassName("midtext").innerHTML=data.main.temp+"°C";
        
    });
}
function searchWeather() {
    const city = document.getElementsByClassName("text")[0].value;
        console.log("Typed city:", city);
    getWeather(city);
}
// Default load
getWeather("Delhi");