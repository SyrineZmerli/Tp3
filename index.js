require("dotenv").config();
const axios = require("axios");

const API_KEY = process.env.OPENWEATHER_API_KEY;

const BASE_URL ="http://api.openweathermap.org/data/2.5/weather?lang=fr&units=metric&appid=" + API_KEY + "&q=";



function getWeatherData(city, callback) {
const url = BASE_URL + city;

fetch(url)
.then((res) => res.json())
.then((weatherData) => callback(null, weatherData))
.catch((error) => callback(error, null));
}

function printWeather(city) {
    getWeatherData(city , (error , data) =>{ 
        console.log(" le meteo  :" ,  data.weather[0].description);
        console.log( " temperature  : " , data.main.temp);
        console.log(" Humidité " , data.main.humidity);

    })
    }


async function printWeatherAx(city) {
    try {
        const response = await axios.get(BASE_URL + city);
        const data = response.data;

        console.log(" Axios ");
        console.log("Description :", data.weather[0].description);
        console.log("Température :", data.main.temp + "°C");
        console.log("Humidité :", data.main.humidity + "%");

    } catch (error) {
        console.error("Erreur Axios :", error.message);
    }
}


 async function OpenLibraryAPI() {
    try {
        console.log("Open L");

        const response = await fetch("https://openlibrary.org/search.json?q=javascript");
        const data = await response.json();

        console.log("Titre :", data.docs[0].title);
        console.log("Auteur :", data.docs[0].author_name?.[0] || "Non disponible");

    } catch (error) {
        console.error("Erreur OpenLibrary :", error.message);
    }
}


async function nasaAPI() {
    try {
        console.log(" Nasa");

        const response = await fetch("https://api.nasa.gov/planetary/apod?api_key=DEMO_KEY");
        const data = await response.json();

        console.log("Titre :", data.title);
        console.log("Date :", data.date);
        console.log("URL image :", data.url);

    } catch (error) {
        console.error("Erreur NASA :", error.message);
    }
}


async function randomUserAPI() {
    try {
        console.log("RandomUser");

        const response = await fetch("https://randomuser.me/api/");
        const data = await response.json();

        const user = data.results[0];

        console.log("Nom :", user.name.first, user.name.last);
        console.log("Email :", user.email);
        console.log("Pays :", user.location.country);

    } catch (error) {
        console.error("Erreur RandomUser :", error.message);
    }
}

printWeather("Sousse")

printWeatherAx("Sousse")
OpenLibraryAPI();

nasaAPI();

randomUserAPI();
