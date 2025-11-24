import React, { useState } from 'react';
import './country.css'

const Country = ({Country, handleVisitedCountries, handleVisitedFlags}) => {
    const [visited, setvisit] = useState(false)


    const handleVisit = () => {
        setvisit(visited ? false : true)
        handleVisitedCountries(Country)
    }

    return (
        
        <div className={`country ${visited && 'country-visited'}`} >
            <img src={Country.flags.flags.png} alt="" />
            <h3>Name: {Country.name.common} </h3>
            <p>Populaiton: {Country.population.population} </p>
            <button onClick={handleVisit}>
                {
                    visited ? 'Vistied' : 'Not Visited'
                }

            </button>

            <button onClick={() => {handleVisitedFlags(Country.flags.flags.png)}}>Visited Flag</button>
        </div>
    );
};

export default Country;