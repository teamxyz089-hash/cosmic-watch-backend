require('dotenv').config();
const axios = require("axios");

async function getNasaData() {
    const { addAsteroids } = require("./services/storage");
    const API_KEY = process.env.api_key;
    if (!API_KEY) {
        const msg = 'Missing NASA API key. Set api_key in .env';
        console.error(msg);
        throw new Error(msg);
    }

    const START_DATE = process.env.START_DATE || "2026-02-07";
    const END_DATE = process.env.END_DATE || "2026-02-14";

    try {
        const response = await axios.get("https://api.nasa.gov/neo/rest/v1/feed", {
            params: {
                start_date: START_DATE,
                end_date: END_DATE,
                api_key: API_KEY
            }
        });

        const asteroidsByDate = response.data.near_earth_objects || {};
        console.log("Total asteroids:", response.data.element_count);

        // Collect and normalize all asteroids in one array
        const allAsteroids = [];

        Object.keys(asteroidsByDate).forEach(date => {
            asteroidsByDate[date].forEach(asteroid => {
                const approach = asteroid.close_approach_data && asteroid.close_approach_data[0] ? asteroid.close_approach_data[0] : {};
                const isHazardous = asteroid.is_potentially_hazardous_asteroid || false;
                const diameter = asteroid.estimated_diameter?.meters?.estimated_diameter_max || 0;
                const missDistance = approach.miss_distance ? Number(approach.miss_distance.kilometers) : Infinity;

                let riskLevel = "Low";
                if (isHazardous) {
                    if (diameter > 200 || missDistance < 1000000) {
                        riskLevel = "High";
                    } else {
                        riskLevel = "Medium";
                    }
                } else if (diameter > 100) {
                    riskLevel = "Medium";
                }

                const normalized = {
                    id: asteroid.neo_reference_id,
                    name: asteroid.name,
                    diameter_m: diameter,
                    hazardous: isHazardous,
                    closest_approach_date: approach.close_approach_date || null,
                    closest_approach_km: missDistance === Infinity ? null : missDistance,
                    nasa_jpl_url: asteroid.nasa_jpl_url,
                    riskLevel: riskLevel,
                    raw: asteroid
                };
                allAsteroids.push(normalized);
            });
        });

        // Save all asteroids to in-memory data (app.addAsteroids handles dedupe)
        if (allAsteroids.length > 0) {
            addAsteroids(allAsteroids);
            console.log(`\n✓ ${allAsteroids.length} NASA asteroids saved to memory`);
        }

        return allAsteroids;
    } catch (error) {
        console.error("Error occurred:", error?.message || error);
        if (error.response) console.error("Details:", error.response.data);
        throw error;
    }
}

module.exports = { getNasaData };