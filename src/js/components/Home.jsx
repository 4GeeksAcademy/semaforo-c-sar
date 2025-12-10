import React, { useState } from "react";

const Home = () => {
  const [color, setColor] = useState("red");

  return (
    <div className="text-center">
      <div className="traffic-light mx-auto" style={{
        backgroundColor: "#333",
        width: "150px",
        padding: "20px",
        borderRadius: "10px"
      }}>

        <div 
          className="light red" 
          style={{
            width: "100px",
            height: "100px",
            borderRadius: "50%",
            backgroundColor: color === "red" ? "#ff0000" : "#330000",
            margin: "0 auto",
            boxShadow: color === "red" ? "0 0 20px #ff0000" : "none",
          }}
          onClick={() => setColor("red")}
        ></div>

        <div 
          className="light yellow" 
          style={{
            width: "100px",
            height: "100px",
            borderRadius: "50%",
            backgroundColor: color === "yellow" ? "#ffff00" : "#333300",
            margin: "0 auto",
            boxShadow: color === "yellow" ? "0 0 20px #ffff00" : "none",
          }}
          onClick={() => setColor("yellow")}
        ></div>

        <div 
          className="light green" 
          style={{
            width: "100px",
            height: "100px",
            borderRadius: "50%",
            backgroundColor: color === "green" ? "#00ff00" : "#003300",
            margin: "0 auto",
            boxShadow: color === "green" ? "0 0 20px #00ff00" : "none",
          }}
          onClick={() => setColor("green")}
        ></div>
        
      </div>
      
    </div>
  );
};

export default Home;