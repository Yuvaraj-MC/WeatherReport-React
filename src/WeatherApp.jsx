import { useState } from "react";
import "./index.css";
import axios from "axios";

function WeatherApp() {
  const [city, setcity] = useState("");
  const [weather, setweather] = useState("");
  const [temp, settemp] = useState("");
  const [desc, setdesc] = useState("");

  function handleCity(evt) {
    setcity(evt.target.value);
  }

  function getWeather() {
    var weatherData = axios(
      `http://api.openweathermap.org/data/2.5/weather?q=${city}&appid=6c65ed35b27f2936a437567af65598a4&units=metric`,
    );

    weatherData.then(function (success) {
      console.log(success.data);
      setweather(success.data.weather[0].main);
      settemp(success.data.main.temp)
      setdesc(success.data.weather[0].description)
    });
  }

  return (
    <div className="bg-black p-16">
      <div className="bg-[#4BDE81] p-10">
        <h1 className="font-bold">Weather Report</h1>
        <p>I can give you a weather about your city!</p>

        <div className="flex gap-3 items-center mt-3">
          <input
            onChange={handleCity}
            type="text"
            placeholder="Enter the City Name"
            className="bg-white border-none outline-none focus:ring-2 focus:ring-green-500 rounded-md px-4 py-2"
          />
          <button
            onClick={getWeather}
            className="bg-green-700 text-white font-medium px-5 py-2 rounded-md hover:bg-green-800 active:scale-95 transition-all cursor-pointer"
          >
            Get Report
          </button>
        </div>

        <div className="mt-3">
          <h3>
            <b>Weather :</b> {" "} {weather}
          </h3>
          <h3>
            <b>Temperature :</b>{" "} {temp}
          </h3>
          <h3>
            <b>Description :</b>{" "} {desc}
          </h3>
        </div>
      </div>
    </div>
  );
}

export default WeatherApp;
