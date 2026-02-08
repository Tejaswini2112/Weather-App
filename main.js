async function getCurrentTemperatureData(name = "Austin"){
    let cityInput = document.getElementById('cityname');

    let city = cityInput.value || "Austin";
    // console.log(city);
    let res = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=5b3ecff5f38d376c56bb960d47e57910&units=metric`);
    let tempData = await res.json();
    console.log(tempData);
    let currCityName = tempData.name;
    let currTemp = tempData.main.temp;
    let desc = tempData.weather[0].description;
    let feelsLike = tempData.main.feels_like;
    let humidity = tempData.main.humidity;
    let wind = tempData.wind.speed;
    let visibility = tempData.visibility

    document.getElementById("cityName").innerText = currCityName;
    document.getElementById("currentTemperature").innerText = Math.floor(currTemp);
    document.getElementById("desc").innerText = desc;

    const date = new Date(tempData.dt * 1000);
    const readable = date.toLocaleDateString();  
    const time = date.toLocaleTimeString();      

    document.getElementById('date').innerText = readable;
    document.getElementById('time').innerText = time;

    // console.log(feelsLike);
    document.getElementById('feelsLike').innerText = Math.floor(feelsLike);
    document.getElementById('humidity').innerText = humidity+' %';
    document.getElementById('windSpeed').innerText = wind+' mph';
    document.getElementById('visibility').innerText = visibility;

    const sunrise = new Date(tempData.sys.sunrise * 1000);  
    const sunrisetime = sunrise.toLocaleTimeString(); 

    const sunset = new Date(tempData.sys.sunset * 1000);  
    const sunsettime = sunset.toLocaleTimeString(); 

    document.getElementById('sunrise').innerText = sunrisetime;
    document.getElementById('sunset').innerText = sunsettime;
    getAQI(tempData.coord.lat, tempData.coord.lon);
    getforecast(tempData.coord.lat, tempData.coord.lon);

}

async function getAQI(lat, lon){
    let res = await fetch(`http://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=5b3ecff5f38d376c56bb960d47e57910&units=metric`);
    let aqiData = await res.json();

    // console.log(aqiData);

    let pm25 = aqiData.list[0].components.pm2_5;
    let pm10 = aqiData.list[0].components.pm10;
    let o3 = aqiData.list[0].components.o3;
    let no2 = aqiData.list[0].components.no2;

    document.getElementById('pm25').innerText = pm25;
    document.getElementById('pm10').innerText = pm10;
    document.getElementById('o3').innerText = o3;
    document.getElementById('no2').innerText = no2;

    document.getElementById('aqi').innerText = ' - '+aqiData.list[0].main.aqi;
}

async function getforecast(lat, lon) {
    let res = await fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=5b3ecff5f38d376c56bb960d47e57910&units=metric`);
    let data = await res.json();

    // console.log(data);

    let forecastData = data.list;
    let html='';
    let fiveDayshtml='';
    let count = 0;
    forecastData.forEach(element => {
        const date = new Date(element.dt * 1000);
        const time = date.toLocaleTimeString([], {
        hour: 'numeric'
        });
        const dayName = date.toLocaleDateString('en-US', { weekday: 'long' });
        if(isToday(date)){
            html+= `
                        <div class="lastRightDiv d-flex flex-column gap-2">
                            <h6>${time}</h6>
                            <img width="25px" src="cloudy.png" alt="">
                            <h6><span>${Math.floor(element.main.temp)}</span> &deg;C</h6>
                        </div>
                    
            `
        }else if(isMidnight(date)){
            fiveDayshtml+=`
            <div class="forecastRow">
              <div class="d-flex align-items-center justify-content-between gap-1">
                <i class="fa-solid fa-cloud"></i>
                <h6><span>${Math.floor(element.main.temp)}</span> &deg;C</h6>
                <h6>${dayName}</h6>
                <h6>${date.toLocaleDateString()}</h6>
              </div>
            </div>
            `
        }
        document.getElementById('today').innerHTML = html;
        document.getElementById('fiveDaysForecast').innerHTML = fiveDayshtml;



    });
    
} 

function isToday(date) {
  const today = new Date();

  return (
    date.getFullYear() === today.getFullYear() &&
    date.getMonth() === today.getMonth() &&
    date.getDate() === today.getDate()
  );
}

function isMidnight(date) {
  return (
    date.getHours() === 0 &&
    date.getMinutes() === 0 &&
    date.getSeconds() === 0
  );
}

window.onload = getCurrentTemperatureData;