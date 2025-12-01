import * as React from 'react';
import Card from '@mui/material/Card';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import WbSunnyIcon from '@mui/icons-material/WbSunny';

export default function InfoBox({info}) {
    const rainyImgURL = "https://images.unsplash.com/photo-1552486289-7a93ac6d69a5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1470";
    const hotImgURL = "https://images.unsplash.com/photo-1723927930984-cf329c875562?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2568";
    const coldImgURL = "https://images.unsplash.com/photo-1705331470508-06125e27adff?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=2670";

    return (
    <div className="InfoBox">
        <Card sx={{ maxWidth: 345 }}>
      <CardMedia
        sx={{ height: 140 }}

        image={info.temp < 15 ? coldImgURL : info.temp > 30 ? hotImgURL : rainyImgURL}
        title="Weather Image"
      />
      
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {info.city}{" "}
  {
    info.temp < 15 ? (
      <AcUnitIcon sx={{ color: "skyblue", verticalAlign: "middle" }} />
    ) : info.temp > 30 ? (
      <WbSunnyIcon sx={{ color: "orange", verticalAlign: "middle" }} />
    ) : (
      <ThunderstormIcon sx={{ color: "gray", verticalAlign: "middle" }} />
    )
  }
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
         <p>Humidity: {info.humidity}&deg;C</p>
         <p>Temperature: {info.temp}&deg;C</p>
         <p>Weather: {info.weather}</p>
         <p>Feels Like: {info.feels_like}&deg;C</p>
            <p>
              {
               info.temp < 15 ? `${info.city}'s weather today is partly cloudy with ${info.weather}, 
            meaning a mix of sun and clouds throughout the day` :
             info.temp > 30 ? `${info.city}'s weather today is very hot with ${info.weather}, meaning you can expect intense heat and minimal cloud cover.`: `${info.city}'s weather today is hazy with ${info.weather}, indicating reduced visibility and mild atmospheric conditions throughout the day.`
             }
            </p>
            
        </Typography>
      </CardContent>
      
    </Card>
        </div>
        
    )
}