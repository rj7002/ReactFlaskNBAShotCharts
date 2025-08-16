import React from "react"
import ShotChart from "./ShotChart";
export default function Body() {
     const [name, setName] = React.useState("");
  const [season, setSeason] = React.useState("");
  const [response, setResponse] = React.useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); // Prevent page reload

    const formData = new FormData(event.currentTarget);
    const formName = String(formData.get("name") || "");
    const formSeason = String(formData.get("season") || "");

    setName(formName);
    setSeason(formSeason);

    const res = await fetch("http://localhost:5000/api/submit-data", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: formName, season: formSeason }),
    });

    const data = await res.json();
    setResponse(data.message);
  }
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <div className="flex justify-center mt-10">
                    <label htmlFor="name">Enter player name</label>
                    <input className= "border-1 rounded bg-white mx-5"type="text" name="name" placeholder="e.g. Stephen Curry" /> 
                    <label htmlFor="season">Enter a season</label>
                    <input className= "border-1 rounded bg-white mx-5"type="text" name="season" placeholder="e.g. 2025" />  
                    <button className="bg-gray-400 border-1 px-2 hover:bg-gray-500 rounded">Submit</button> 
                </div>
            </form>
            <ShotChart
            name={name}
            season={season}
            />
        </div>
    )
}