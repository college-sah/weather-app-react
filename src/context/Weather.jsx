import { createContext, useContext, useState } from "react";
import { getWeatherData } from "../api/Index";
export const WeatherContext = createContext();
export const useWeather = () => {
    return useContext(WeatherContext);
}
//provide
export const WeatherProvider = ({ children }) => {
    const [data, setdata] = useState(null);
    const [SearchCity, setsearchCity] = useState("");

    const fetchData = async () => {
        const response = await getWeatherData(SearchCity);
        setdata(response);
        // setsearchCity("");
    }
    // userlocation
    // const userCurrentLocation = () => {
    //     navigator.geolocation.getCurrentPosition(async (position) => {
    //         const response = await getWeatherData({
    //             lat: position.coords.latitude,
    //             lon: position.coords.longitude,
    //         });
    //         setdata(response)
    //     })
    // }
    //refresh
    const clearData = () => {
        setdata(null)
        setsearchCity("")
    }


    return (
        <WeatherContext.Provider value={{ SearchCity, setsearchCity, data, fetchData, clearData }}>
            {children}
        </WeatherContext.Provider>
    )
}