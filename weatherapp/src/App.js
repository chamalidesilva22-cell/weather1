import axios from 'axios';
import React, { useState } from 'react';
function App() {
  
  const api_key = "72de3305ba0e48b0bf340409261405";
  const api_url = "http://api.weatherapi.com/v1/current.json";
  const [weatherData,setWeatherData] = useState(null);
  const [city, setCity] = useState(" ");
  const fetchData = async()=>{
    try{
      const response = await axios.get(`${api_url}?key=${api_key}&q=${city}&days=1`);
      setWeatherData(response.data);
      console.log(response.data)
      
      
    }
    catch(error){
      console.error("Error fetching weather data:", error);
    }
  }

  const handleKeyPress=(event)=>{
    if(event.key == "Enter"){
      fetchData();
    }
  }
  if(weatherData ){
      return(
    <>
    <div class="container">
    <h2>Search weather</h2>
    <input type='text' placeholder='Enter city' onKeyUp={handleKeyPress} onChange={(e)=> setCity(e.target.value)} 
    className='' />
      <h2 >location : { weatherData.location.name}</h2>
      <h2> Temperature : { weatherData.current.temp_c}°C</h2>
      <h2 > Condition : { weatherData.current.condition.text}</h2>
      <h2> Chance of rain : { weatherData.current.chance_of_rain}</h2>
      <h2 > Chance of snow : { weatherData.current.chance_of_snow}</h2>
      <h2> Cloud : { weatherData.current.cloud}</h2>
      <h2 > Feels like :{ weatherData.current.feelslike_c} °C</h2>
      <h2> Heat index : { weatherData.current.heatindex}</h2>
      <h2 > Humidity : { weatherData.current.humidity}</h2>
      <h2> Wind :{ weatherData.current.wind_kph} Kph</h2>
      </div>
      </>)
    
    }
  else{
    return(
    <>
    <div className='container'>
    <h2>Search weather</h2>
    
    <input type='text' placeholder='Enter city' onKeyUp={handleKeyPress} onChange={(e)=> setCity(e.target.value)} 
    className='' />
    </div>
    </>
    )
  }



  
 
}

export default App;
