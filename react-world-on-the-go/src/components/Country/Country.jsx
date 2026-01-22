import React from 'react';

const Country = ({ country }) => {
    console.log(country.flags.png);
    return (
        <div>
            <h3>Name : {country.name.common}</h3>
            <img src={country.flags.png} alt="" />
        </div>
    );
};

export default Country;