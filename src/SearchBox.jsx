import {useState} from 'react';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './SearchBox.css';
import.meta.env.VITE_API_KEY
import.meta.env.VITE_API_URL
 

export default function SearchBox({updateInfo}) {
    let [city, setCity] = useState("");
    let [error, setError] = useState(false);
    const API_URL = import.meta.env.VITE_API_URL;
    const API_KEY = import.meta.env.VITE_API_KEY;

    const fetchWeather = async () => {
        try {
            let response = await fetch(`${API_URL}q=${city}&appid=${API_KEY}&units=metric`);
        let jsonResponse = await response.json();
        let result = {
            city: jsonResponse.name,
            temp: jsonResponse.main.temp,
            humidity: jsonResponse.main.humidity,
            temp_min: jsonResponse.main.temp_min,
            temp_max: jsonResponse.main.temp_max,
            feels_like: jsonResponse.main.feels_like,
            weather: jsonResponse.weather[0].description
        };
         console.log(result);
        return (result);
        }catch (error) {
            throw error;
        };
    };

    const handleChange = (event) => {
        event.preventDefault();
        setCity(event.target.value);
    };

    const handleSubmit = async (event) => {
        try {
        event.preventDefault();
        console.log(city);
        setCity("");
        let weatherData = await fetchWeather();
        updateInfo(weatherData);
        } catch (error) {
            setError(true);
            console.error("Error fetching weather data:", error);
        };
    };

    return (
        <div>
            
            <form onSubmit={handleSubmit}>
                <TextField id="Search City" label="Search City" variant="outlined" required value={city} onChange={handleChange} />
                {error && <p style={{color: "red"}}>Please Enter a Valid City!!</p>}
                <br/><br/>
                      <Button variant="contained" type='submit'>Search</Button>
            </form>
        </div>
    )
}