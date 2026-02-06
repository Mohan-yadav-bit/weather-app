import sun from '../assets/sun.png'
import Clock from "./Clock"
import sunrise from '../assets/sunrise-white.png'
import sunset from '../assets/sunset-white.png'
import sunny from '../assets/sun-copy.png'
import humidity from '../assets/humidity.png'
import windSpeed from '../assets/windspeed.png'
import pressure from '../assets/pressure.png'
import UV from '../assets/UV-white.png'
import ForeCaste from './ForeCaste'
import { useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import axios from 'axios'


const CityAndTime = ( { cityName, lat, lon, setLat, setLon}) => {

    const [weatherData,setWeatherData] = useState(null)
    const [forecastData,setForeCastData] = useState(null)
    const [uvIndex, setUvIndex] = useState(null)
    const [isLoading, setLoading] =useState(false) // add this line n

    const fetchData = async (latArg, lonArg) => {
      try{
        const encodedCity = encodeURIComponent(cityName)
        let url;


        if(cityName && cityName.trim() !== ""){
          url = `https://api.openweathermap.org/data/2.5/weather?q=${encodedCity}&units=metric&appid=d7d6255ac3fbd300c5b277ac0665a5d3`;
        }else if (latArg && lonArg){
          url = `https://api.openweathermap.org/data/2.5/weather?lat=${latArg}&lon=${lonArg}&units=metric&appid=d7d6255ac3fbd300c5b277ac0665a5d3`;
        }else{
           toast.error("Missing city name or coordinates")
           return; //add tis line
        }

        const currentWeather = await axios.get(url)
        setWeatherData(currentWeather.data)

        const coord = currentWeather.data?.coord;
        if(coord?.lat && coord?.lon) {
        setLat(coord.lat)
        setLon(coord.lon)
        }
        const forecast = await axios.get(`https://api.openweathermap.org/data/2.5/forecast?lat=${coord?.lat || latArg}&lon=${coord?.lon|| lonArg}&units=metric&appid=d7d6255ac3fbd300c5b277ac0665a5d3`)
        setForeCastData(forecast.data)
    
         const  uv =  await  axios.get(`https://api.openweathermap.org/data/2.5/uvi?lat=${coord?.lat|| latArg}&lon=${coord?.lon|| lonArg}&appid=d7d6255ac3fbd300c5b277ac0665a5d3`)
         setUvIndex(uv.data.value)
        } catch (error) {
         console.log(error)
        }
    }

    useEffect(() =>{
      if (!cityName && !lat && !lon)return;


      if(cityName && (!lat || !lon)){
       
        navigator.geolocation.getCurrentPosition(
          (pos)=>{
            const { latitude, longitude} = pos.coords
            setLat(latitude)
            setLon(longitude)
            fetchData(latitude , longitude)
          },
          (error)=>{
            console.log("Geolocation error:",error)
            toast.error("Location  access denied.Please enter a city manually.")
          }
        )
       }else{
        fetchData(lat, lon);
      }
    }, [cityName, lat, lon])
    


 if(!weatherData || !forecastData){
    return(
    <div className='flex items-center justify-center text-white text-2xl md:text-6xl '>Loading...</div>
    )
  }
  
   

    const { main, weather, sys, wind } = weatherData
    const list = forecastData?.list ?? [] 

    const weatherIconUrl =  weather?.[0]?.icon
    ? `https://openweathermap.org/img/wn/${weather[0]?.icon}@2x.png`
     :null; 
     
  return ( 

  
         
       <div className="flex flex-col xl:flex-row gap-4">
         { /* Left section:city and time*/ }
          <div className="w-full xl:w-1/3 h-auto md:h-72 bg-[#050e1fde] shadow-2xl shadow-black-lg text-white p-4 flex flex-col jstify-between items-center">
          <h1 className="text-2xl md:text-3xl font-bold">{ cityName || weatherData.name }</h1>
          <img src= {sun} alt='' className='w-24 select-none' />
          <Clock/>
          </div>
          {/* Right section :Weather Deatials */}
           <div className='flex-grow h-auto md:72 bg-[#050e1fde] shadow-2xl rounded-lg text-white p-4 flex flex-col justify-around md:flex-row items-center md:items-stretch gap-4'>
           {/* Temperature and sunrise and sunset */} 
            <div className='flex flex-col items-center justify-between xl:justify-center gap-6 md:gap-4'>
              <h1 className='text05xl md:text-7xl font-bold'>{main.temp}&#8451;</h1>
              <p className='text-center'>
                  feels like : <span className='text-lg md:text-xl ml-2 font-bold'>{main.feels_like}&#8451;</span>
              </p>
              <div className='flex xl:flex-col md:flex-row items-center gap-4'>
                <div className='flex items-center gap-2'>
                   <img src={sunrise} alt='sunrise' className='h-8 md:h-10 select-none'/>
                  <div className='text-center'>
                    <h6>Sunrise</h6>
                    <p>{new Date (sys.sunrise  * 1000).toLocaleTimeString()}AM</p> 
                  </div>
                </div>
                 <div className='flex items-center gap-2'>
                   <img src={sunset} alt='sunset' className='h-8 md:h-10 select-none'/>
                  <div className='text-center'>
                    <h6>Sunset</h6>
                    <p>{new Date (sys.sunrise * 1000). toLocaleTimeString()} PM</p> 
                  </div>
                </div>
              </div>
            </div>

           {/* Main weatherIcon  */}
             <div className='flex flex-col justify-center items-center mt-8'>
                <img src={sunny}alt='sun'className='w-36 h-36 md:w-52 md:h-52 select none'/>
                {weatherIconUrl &&(
                  <img src={weatherIconUrl}alt="icon" className='w-16 h-16'/>
                )}
                <p className='font-bold text-xl md:text-3xl'>{[weather[0].description]}</p>
            </div>
            {/*Additional weather information*/}
            <div className='md:grid md:grid-col-2 flex flex-row justify-between gap-4 md:p-4'>
              <div className='flex flex-col items-center gap-2'>
                  <img src={humidity}alt='humidity'className='h-8 md:h-10 select-none'/>
                  <p>{main.humidity}77%</p>
                  <h6>Humidity</h6>
              </div>
               <div className='flex flex-col items-center gap-2'>
                  <img src={windSpeed}alt='windSpeed'className='h-8 md:h-10 select-none'/>
                  <p>{wind.speed}km/hr</p>
                  <h6>windSpeed</h6>
              </div>
               <div className='flex flex-col items-center gap-2'>
                  <img src={pressure}alt='pressure'className='h-8 md:h-10 select-none'/>
                  <p>{main?.pressure}hpa</p>
                  <h6>Pressure</h6>
              </div>
              <div className='flex flex-col items-center gap-2'>
                  <img src={UV}alt='UV'className='h-8 md:h-10 select-none'/>
                  <p>{uvIndex !==null ? uvIndex : 'N/A'}</p>
                  <h6>UV</h6>
              </div>
            </div>
           </div>
          <ForeCaste forecast={list} />
        </div>

          
   )
}

export default CityAndTime
