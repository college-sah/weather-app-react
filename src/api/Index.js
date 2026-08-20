export const getWeatherData = async (CITY_NAME) => {
    // const response = await fetch('https://api.openweathermap.org/data/2.5/weather?lat=27.7172&lon=85.3240&units=metric&appid=78ef81bbda122b5633c78c5419d331fb');
    const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${CITY_NAME}&units=metric&appid=78ef81bbda122b5633c78c5419d331fb`, {
        method: 'GET'
    })
    return await response.json();
    // console.log(data);
    // console.log(data.main.humidity)
    // console.log(data.sys.country)
};








// export const getWeatherData = async ({ city, lat, lon }) => {
//     let url;

//     if (city) {
//         url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=78ef81bbda122b5633c78c5419d331fb`, {
//             method: 'GET'
//         };
//     } else {
//         url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=78ef81bbda122b5633c78c5419d331fb`, {
//             method: 'GET'
//         };
//     }

//     const response = await fetch(url);
//     return await response.json();
// };