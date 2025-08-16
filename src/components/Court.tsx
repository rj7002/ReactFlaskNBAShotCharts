

import React, { useRef, useEffect } from "react";

export default function Court(props) {
    const shotpoints = props.shotData.rows;
    const playerId = props.shotData.playerid
    const canvasRef = useRef(null); // Reference to canvas

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext("2d");

        // Draw court image
        const courtImage = new Image();
        courtImage.src = "https://thedatagame.files.wordpress.com/2016/03/nba_court.jpg";
        
        courtImage.onload = () => {
            // Draw the court on the canvas
            ctx.drawImage(courtImage, 0, 0, canvas.width, canvas.height);

            // Plot shot points
            shotpoints.forEach((point) => {
                const x = (((point.LOC_X / 500) * canvas.height)+250);
                const y = -((point.LOC_Y / 500) * canvas.width)+435;

                // Draw the shot point as a red circle
                ctx.beginPath();
                ctx.arc(x, y, 4, 0, 2 * Math.PI); // Radius = 4
                ctx.fillStyle = point.SHOT_MADE_FLAG == 1 ? 'green' : 'red';
                ctx.fill();
            });
        };
    }, [shotpoints]); // Re-run if shotpoints change

    return (
        <>
        <div className="flex justify-center">
         <img className="w-100"src={`https://cdn.nba.com/headshots/nba/latest/1040x760/${playerId}.png`} alt="" />
        </div>
         <div className="flex justify-center items-center h-screen">
            <canvas
                ref={canvasRef}
                width={500} // Adjust canvas size
                height={500} // Adjust canvas size
                className=" shadow-2xl shadow-gray-600"
            />
        </div>
        </>
       
    );
}
