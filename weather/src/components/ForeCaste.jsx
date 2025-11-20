 const ForeCaste = ({forecast}) => {

 //const forecast = [
    
 //    { temperature: "22°C", day: "Friday", date: "1 Sep", icon: "☀" },
//  { temperature: "27°C", day: "Saturday", date: "2 Sep", icon: "🌤" },
  //{ temperature: "19°C", day: "Sunday", date: "3 Sep", icon: "🌦" },
 // { temperature: "20°C", day: "Monday", date: "4 Sep", icon: "☁" },
 // { temperature: "19°C", day: "Tuesday", date: "5 Sep", icon: "🌧" } 
 //]
  
  //const hourlyForeCast =[
  //    { time: '12:00', icon: '🌤️', degree: '26°C', windSpeed: '3km/h', windIcon: '🍃' },
  //  { time: '15:00', icon: '☀️', degree: '27°C', windSpeed: '3km/h', windIcon: '🍃' },
  //  { time: '18:00', icon: '🌥️', degree: '25°C', windSpeed: '3km/h', windIcon: '🍃' },
  //  { time: '21:00', icon: '🌙', degree: '23°C', windSpeed: '3km/h', windIcon: '🍃' },
  //  { time: '00:00', icon: '🌙', degree: '22°C', windSpeed: '3km/h', windIcon: '🍃' },
//];


     const dailyForeCaste = forecast.reduce((acc, item) => {
       const date = new Date(item.dt * 1000).toLocalDateString()
       if (!acc.find(f => f.date === date)){
        acc.push({
          temperature : `${item.main.temp}°C`,
          day : new Date(item.dt * 1000).toLocaleDateString("en-EN", { weekday: 'short' }),
          date:date,
          icon:`https://openweathermap.org/img/wn/${item.weather[0]?.icon}@2x.png`
        })
       }
       return acc;
     }, []).slice(0, 5)

     const hourlyForeCast = forecast.slice(0,5).map(item =>({
        time: new Date(item.dt * 1000).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
          icon:`https://openweathermap.org/img/wn/${item.weather[0]?.icon}@2x.png`,
          degree:`${item.main.temp}°C`,
          windSpeed: `${item.wind.speed}`
     }))
      
    return (
       <div className="flex">
            <div className="xl:w-98 w-full h-1/2 px-4 py-4 bg-[#050e1fde] shadow-black m-4 mt-10 rounded-lg text-white">
            <h2>5 Days ForeCaste:</h2>
                {dailyForeCaste.map((cast,index) => (
                  <div key={index} className="flex flex-row justify-between items-center p-2">
                     <img src={cast.icon} alt='icon' className="select-none w-16 h-16"/>
                     <p className="font-bold items-center">{cast.temperature}</p>
                     <p className="font-bold">{cast.day},{cast.date}</p>
                 </div>
               ) )}
           </div>
             <div className="flex-grow h-auto px-4 py-4 bg-[#050e1fde] shadow-2xl m-4 mt-10 rounded-lg hidden lg:block text-white">
              <h1 className="text-2xl font-bol mb-4 flex items-center justify-center">Hourly ForeCaste</h1>
                <div className="flex justify-around items-center gap-4 h-54 mt-14">
                 {hourlyForeCast.map ((hourCast,index)=>(
                   <div key={index} className="flex flex-col items center gap-5 bg-[#1c2983] rounded-lg p-4 w-28 text-center shadow-md">
                     <p className="text-sm font-medium">{hourCast.time}</p>
                       <img src={hourCast.icon} alt='hourCastIcon' className=" w-16 h-16 select-none" />
                      <p>{hourCast.degree}</p>
                      <p>{hourCast.windSpeed}km/h</p>
                  </div>
              ))}
           </div>
         </div>
      </div>
  )
}

export default ForeCaste
