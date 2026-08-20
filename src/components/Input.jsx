import React from 'react'
import { useWeather } from '../context/Weather'

function Input() {
    const weather = useWeather();
    // console.log('weather', weather)

    return (
        <div>
            <input
                className='input-field'
                placeholder='Serach City'
                value={weather.SearchCity}
                onChange={(e) => weather.setsearchCity(e.target.value)}


            />
        </div>
    );
}

export default Input
