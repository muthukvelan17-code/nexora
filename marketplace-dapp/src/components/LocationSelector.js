import React, { useState, useEffect } from "react";

import { locations } from "../data/locations";

export default function LocationSelector({ initialCountry, initialCity, onLocationChange, required }) {
    const [country, setCountry] = useState(initialCountry || "");
    const [city, setCity] = useState(initialCity || "");
    const [cities, setCities] = useState([]);

    useEffect(() => {
        if (country && locations[country]) {
            setCities(locations[country]);
            // Reset city if it's not in the new country's list
            if (!locations[country].includes(city) && city !== "Other City") {
                setCity("");
            }
        } else {
            setCities([]);
        }
    }, [country]);

    const handleCountryChange = (e) => {
        const newCountry = e.target.value;
        setCountry(newCountry);
        setCity(""); // Reset city on country change
        onLocationChange(newCountry, "");
    };

    const handleCityChange = (e) => {
        const newCity = e.target.value;
        setCity(newCity);
        onLocationChange(country, newCity);
    };

    return (
        <div className="grid grid-cols-2 gap-4">
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Country</label>
                <select
                    className="input"
                    value={country}
                    onChange={handleCountryChange}
                    required={required}
                >
                    <option value="">Select Country</option>
                    {Object.keys(locations).map(c => (
                        <option key={c} value={c}>{c}</option>
                    ))}
                </select>
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">City</label>
                <select
                    className="input"
                    value={city}
                    onChange={handleCityChange}
                    required={required}
                    disabled={!country}
                >
                    <option value="">Select City</option>
                    {cities.map(c => (
                        <option key={c} value={c}>{c}</option>
                    ))}
                </select>
            </div>
        </div>
    );
}
