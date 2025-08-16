import React, { useState, useEffect } from "react";
import Court from "./Court";
export default function ShotChart(props) {
  const [shotData, setShotData] = useState(null);  // Store the fetched data
  const [loading, setLoading] = useState(true);    // Track loading state
  const [error, setError] = useState(null);        // Track error state

  useEffect(() => {
    const fetchShotData = async () => {
      try {
        const response = await fetch(
          `http://127.0.0.1:5000/api/shot-data?season=${props.season}&name=${props.name}`
        );
        if (!response.ok) throw new Error("Failed to fetch shot data");
        const data = await response.json();
        setShotData(data);  // Save the fetched data
      } catch (err) {
        setError(err.message);  // Capture any error
      } finally {
        setLoading(false);  // Stop loading when done
      }
    };

    fetchShotData();  // Call the async function to fetch data

  }, [props.season, props.name]);  // Dependency array - rerun when props change

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h3 className="text-center my-5 font-bold text-2xl">Shot Data for {props.name} ({props.season})</h3>
      {/* <pre>{JSON.stringify(shotData, null, 2)}</pre> */}
      <Court
      shotData = {shotData}
      />
    </div>
  );
}
