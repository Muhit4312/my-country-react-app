import React, { use, useState } from 'react';
import Country from '../Country/Country';
import './countries.css'

const Countries = ({countriesPromise}) => {
    const [VisitedCountry, setVisitedCountry] = useState([]);
    const [visitedFlags, setVisitedFlags] =  useState([]);

    const handleVisitedCountries = (Country) =>{

       const totalVisitedCountry = [...VisitedCountry, Country] 
       setVisitedCountry(totalVisitedCountry)
       
    }

    const handleVisitedFlags = (flag) => {
        
        const totalVisitedFlags = [...visitedFlags, flag]
       setVisitedFlags(totalVisitedFlags)
       console.log('Flage to be added', visitedFlags)
    }

    const countriesData = use(countriesPromise);
    const countries = countriesData.countries


    return (
        <div >
            <h1>In The Countries {countries.length}</h1>
            <h3>Visited Country Count: {VisitedCountry.length}</h3> 
            

            <ol>
                {
                    VisitedCountry.map((country, index) => <li key={index}>{country.name.common}</li>)
                }
            </ol>

            <h3>Visited Flags Count: {visitedFlags.length}</h3> 
            <div className='vistied-image-container'>
                {
                    visitedFlags.map((countryImage, index) => <img kay={index} src={countryImage}></img>)
                }
            </div>
        
            <div className='contries'>
                {
                    countries.map(country => <Country 
                        key={country.cca3.cca3} 
                        handleVisitedCountries ={handleVisitedCountries}
                        handleVisitedFlags = {handleVisitedFlags}
                        Country={country}></Country>)
                }
            </div>
        </div>
    );
};

export default Countries;