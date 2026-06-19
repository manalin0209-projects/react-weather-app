
import * as React from 'react';
import bg from "./assets/weather.jpg";
import { useState, useEffect } from 'react';
import { Grid, Card, CardContent, Typography,Box } from "@mui/material";


const CardDesign = ({city}) => {

    console.log(city)

    const cityName = city || "Pune";


    const [weather, setWeather] = useState(null);
    const [forcast, setForcast] = useState([]);


    useEffect(() => {

        const cityToFetch = city ?? "Pune";
        citynames(cityToFetch)
    }, [city]);

    const citynames = async (cityName:string) => {
        try {
            // const response = await fetch(`http://api.weatherapi.com/v1/current.json?key=78a4c25499834396b8374939261003&q=${latitude},${longitude}&aqi=yes`);
            const response = await fetch(`http://api.weatherapi.com/v1/current.json?key=78a4c25499834396b8374939261003&q=${cityName},India&aqi=yes`);
            const data = await response.json();
            console.log(data);
            setWeather(data);


            // const responseforcast = await fetch(`http://api.weatherapi.com/v1/forecast.json?key=78a4c25499834396b8374939261003&q=${latitude},${longitude}&days=5&aqi=no&alerts=yes`);
            const responseforcast = await fetch(`http://api.weatherapi.com/v1/forecast.json?key=78a4c25499834396b8374939261003&q=${cityName},India&days=5&aqi=no&alerts=yes`);
            const forcastres = await responseforcast.json();
            const forcast = forcastres.forecast.forecastday
            console.log(forcast);
            setForcast(forcast);

        }
        catch (error) {
            console.log("Error fetching cities", error);
        }

    }

    return (
        <Box sx={{ minWidth: 275 }}>
            <Card sx={{
                backgroundImage: `url(${bg})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                height: 250,
                textAlign: "center"
            }}>
                <React.Fragment>
                    <CardContent>
                        <div>
                            {weather && (
                                <>
                                    <h2>City: {weather.location.name}</h2>
                                    <h3>State: {weather.location.region}</h3>
                                    <h3>Country: {weather.location.country}</h3>
                                    <p>Temperature: {weather.current.temp_c}°C</p>
                                    <p>Condition: {weather.current.condition.text}</p>
                                </>
                            )}
                        </div>
                    </CardContent>
                </React.Fragment>
            </Card>
            <Box sx={{ textAlign: "center" }}>
                <div><h2>5 day forcast</h2></div>

                {forcast && (
                    <>
                        <Grid container spacing={2} justifyContent="center">
                            {forcast.map((f, index) => (
                                <Grid size={{ xs: 12, sm: 6, md: 2 }} key={index}>
                                    <Card className="my-custom-card">
                                        <React.Fragment>
                                            <CardContent>
                                                <div>
                                                    <h3>Date: {f.date}</h3>
                                                    <h4>Temperature: {f.day.maxtemp_c}/{f.day.mintemp_c}°C</h4>
                                                    <h5>Condition: {f.day.condition.text}</h5>
                                                    <img src={f.day.condition.icon} />
                                        
                                                </div>
                                            </CardContent>
                                        </React.Fragment>
                                    </Card>
                                </Grid>
                            ))}
                        </Grid>
                    </>
                    )
                }

            </Box >
        </Box >

    )
}


export default CardDesign


