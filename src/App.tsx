import {useState} from "react";
import React from 'react';


/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
export function App() {
    const [searchQuery, setSearchQuery] = useState('');

    const handleSearch = (e: React.SubmitEvent) => {
        e.preventDefault();
        console.log(searchQuery);
    }

    const handleInputSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newSearchQuery = e.target.value.trim();
        if (newSearchQuery !== searchQuery) {
            setSearchQuery(newSearchQuery)
        }
    }
    return (
        <main>
            <h1>Weather Dashboard — start here</h1>
            <form onSubmit={handleSearch}>
                <input
                    type="text"
                    name="search"
                    placeholder="Enter City"
                    onChange={handleInputSearch}
                />
                <button type="submit">Search</button>
            </form>
            <section>

            </section>
        </main>
    );
}
