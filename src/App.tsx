
import { useState } from 'react';
import './App.css'
import CardDesign from './Card'
import InputSearch from './InputSearch';


function App() {

  const [finalCity, setSelectedCity] = useState(null);
 
  return (
    <>
      <InputSearch onCitySelect={setSelectedCity}/>
      <CardDesign city={finalCity}/>
    </>
  )
}

export default App
