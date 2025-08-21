


import React, { useState } from "react";

const LogTerminal = ({logs}) => {
  const currentDate = new Date();
  const formattedDate = currentDate.toLocaleString('en-US', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: 'numeric',
    minute: 'numeric',
    hour12: true,
  });
 console.log(logs)

 const getRandomColor = () => {
  // Generate a random color using hex format
  return `#${Math.floor(Math.random()*16777215).toString(16)}`;
};
  return (
    <div style={{ display:"flex", height:"30vh", overflow:"scroll", flexDirection:"column",  border: "1px solid #ccc", padding: "3px", margin: "3px" , borderRadius:8}}>

     <div style={{width:'100%' , backgroundColor:"black", borderBottom:"1px solid white"}}>
      <h3>Terminal Log</h3>
      </div>

      <div className="" style={{color:"white",width:"100%"}}>
      <pre>
      {logs.map((i,o) => (
         <div style={{color: getRandomColor(),width:"100%" }} key={o}>
           {formattedDate +  ":" + i}
         </div>
       ))}


      </pre>
      </div>
    </div>
  );
};

export default LogTerminal;
