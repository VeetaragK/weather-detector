const apikey = "[API KEY]";
const apiurl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=bangalore";

let search = document.querySelector(".city-name");
let searchButton = document.querySelector(".search-btn");
let imgicon = document.querySelector(".weather-icon");

async function fetchdata(city) {
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?units=metric&q=${city}&appid=${apikey}`);

    if(response.status == 404){
        document.querySelector(".error").style.display="block";
        return;
    }
    var data = await response.json();

    console.log(data);

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".windspeed").innerHTML = data.wind.speed + "Km/h";

    if(data.weather[0].main == "Clear"){
        imgicon.src = "images/clear.png"
    }else if(data.weather[0].main == "Clouds"){
        imgicon.src = "images/clouds.png"
    }else if(data.weather[0].main == "Rain"){
        imgicon.src = "images/rain.png"
    }else if(data.weather[0].main == "Drizzle"){
        imgicon.src = "images/drizzle.png"
    }else if(data.weather[0].main == "Mist"){
        imgicon.src = "images/mist.png"
    }else if(data.weather[0].main == "Snow"){
        imgicon.src = "images/snow.png"
    }

    document.querySelector(".weather").style.display = "flex";
}

searchButton.addEventListener("click", ()=>{
    fetchdata(search.value);
});

search.addEventListener("keypress",(event)=>{
    if(event.key == "Enter"){
        fetchdata(search.value);
    }
})