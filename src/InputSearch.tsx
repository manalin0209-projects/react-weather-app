import { Grid, Card, CardContent, Typography, Box, Autocomplete, TextField } from "@mui/material";
import { useEffect, useState } from "react";


const InputSearch = ({onCitySelect}) => {


    const [inputValue, setInputValue] = useState("");
    const [allcities, setCities] = useState([])
    const [open, setOpen] = useState(false);
   

    const API_KEY = "3e18c75f1e5fbb59f7c90ae257b8d24c68a4768a37b92c5d34e6cad6c0b5ac65";

    useEffect(() => {


        const fetchCities = async () => {
            try {
                const res = await fetch(
                    "https://api.countrystatecity.in/v1/countries/IN/states/MH/cities",
                    {
                        headers: {
                            "X-CSCAPI-KEY": API_KEY,
                        },
                    }
                );

                const data = await res.json();

                console.log(data);
                const cityNames = data.map((city) => ({
                    id: city.id,
                    label: city.name,
                }));
                setCities(cityNames);
            } catch (error) {
                console.error("Error fetching cities:", error);
            }
        };

        fetchCities();

    }, []);


    const filteredCities =
        inputValue.length >= 2
            ? allcities.filter((city) =>
                city.label.toLowerCase().includes(inputValue.toLowerCase())
            )
            : [];


    return (

        
        <Autocomplete
            disablePortal
            options={filteredCities}
            getOptionLabel={(option) => option.label || ""}
            sx={{ width: 250, margin: "20px auto" }}
            inputValue={inputValue}
            onInputChange={(event, newInputValue) => {
                setInputValue(newInputValue);
                setOpen(newInputValue.length >= 2);
            }} 
            onChange={(e,city) => {
                console.log(city.label);
                onCitySelect(city?.label || null);
                setOpen(false);
            }}
            noOptionsText=""
            open={open} 
            // open={inputValue.length >= 2 && filteredCities.length > 0}
            getOptionKey={(option) => option.id}
            renderInput={(params) => <TextField {...params} label="Select City" />} />

    )
}


export default InputSearch