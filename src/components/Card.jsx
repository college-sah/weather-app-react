import React from 'react'
import { useWeather, WeatherContext } from '../context/Weather'
function Card() {
    const { data, SearchCity } = useWeather();

    if (!SearchCity) {
        return null
    }

    if (!data) {
        return null
    }


    return (
        <div className='card'>
            <img src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`} />
            <h2>{data?.main?.temp}</h2>
            <h3>{data.weather[0].description}</h3>
            <h5>{data.sys.country},{data.name}</h5>

        </div>
    )
}

export default Card
