import React, { useContext, useEffect } from 'react'
import Input from './components/Input'
import Card from './components/Card'
import Button from './components/Button'
import "./App.css"
import { getWeatherData } from './api/Index'
import { useWeather } from './context/Weather'

function App() {
  const weather = useWeather();
  // console.log(weather)

  return (
    <div>
      <h1>Weather information</h1>
      <Input />
      <Button value='Search'
        onClick={weather.fetchData}

      />


      <Card />

      <Button value="Refresh"
        onClick={weather.clearData}

      />

    </div>
  )
}

export default App
