import React, { useEffect, useState } from 'react'
import axios from "axios";
const App = () => {
  const [time,setTime] = useState(0);

  const [isRunning,setIsRunning] = useState(false);
  const [savedTimes, setSavedTimes] = useState([]);

  useEffect(()=>{
    let interval;
    if (isRunning){
      interval = setInterval(()=>{
        setTime((prevTime) => prevTime+1);
      },1000)
    }
   return ()=>
    clearInterval (interval);
  },[isRunning]);
  const getAllTimes = async()=>{
    try {
      const response = await axios.get("http://localhost:5000/api/times");
      setSavedTimes(response.data.data);
    }
    catch(error){
      console.log(error);
    }
  };
  const saveTime = async ()=>{
    try {
      await axios.post(
        "http://localhost:5000/api/save-time",
        {
          time: time,      
          }
      );
      alert ("Time Saved");
      getAllTimes();
    }
    catch (error){
      console.log(error);
    }
  };
  useEffect(()=>{
    getAllTimes();
  },[]);
  return (
    <>
      <h1>Stop Watch</h1>
      <h2>{time} Seconds</h2>
      <button onClick={()=>setIsRunning(true)}>
        Start
      </button>
      <button onClick={()=>setIsRunning(false)}>
        Stop
      </button>
      <button onClick ={()=>{
        setTime(0);
        setIsRunning(false);
      }}>
        Reset
      </button>

      <button onClick={saveTime}>Save Times</button>
       <h2>Saved Times</h2>

       {savedTimes.length === 0 ? (
        <p> NO Time Saved Yet </p>
       ):(
        savedTimes.map((item) => (
          <div key = {item._id}>
            {item.time} Seconds
            </div>

        ))
       )}

    </>
  )
}

export default App
