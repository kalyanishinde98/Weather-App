import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";
import {useState} from 'react';

export default function WeatherApp() {
    const [weatherInfo, setWeatherInfo] = useState(
        {
        city: "Pune",
        feels_like: 21.16,
        humidity: 94,
        temp: 21.16,
        temp_max: 21.16,
        temp_min: 21.16,
        weather: "scattered clouds"
    }
 );

     let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
     }

    return (
        <div>
            <h1>Weather App</h1>
            <SearchBox updateInfo={updateInfo} />
            <br/>
            <InfoBox info={weatherInfo} />
        </div>
    )
}