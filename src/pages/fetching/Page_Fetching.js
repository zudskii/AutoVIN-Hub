import {useState,useEffect} from "react";
import {
  Autocomplete,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Options,
  Select,
  TextField,
  Typography
} from "@mui/material";
import {Stop,PlayCircleFilled}from "@material-ui/icons";
import io from 'socket.io-client';

import LogTerminal from "../../components/terminal/simple-terminal"
import axios from "axios";
import { modelRequest, scrapingRequest, userRequest } from "../../utils/requestMethods";
 const PageFetching  = () => {

   const inputsdata = {
     page_to:"",
     page_from:"",
     date_to:"",
     date_from:"",
     auctype:"",
     make:"",
     models:"",
     orderBy:"",
     auctype1:"",
     make1:"",
     models1:"",
     auctype2:"",
     make2:"",
     models2:"",
   };
   const [inputs, setInputs] = useState(inputsdata);
  const [logs,setLogs] = useState([]);

    const [socket, setSocket] = useState(null);
  const [makes, setMakes] = useState([]);
    const [models, setModels] = useState([]);
    const [models1, setModels1] = useState([]);
    const [models2, setModels2] = useState([]);
 // ... other state variables ...
 const [selectedMake, setSelectedMake] = useState("");
 const [selectedMake1, setSelectedMake1] = useState("");

 const [selectedMake2, setSelectedMake2] = useState("");


 const handleMakeChange = (event) => {
   const make = event.target.value;
   setSelectedMake(make);
   setInputs((prev) => {
     return { ...prev, [event.target.name]: event.target.value };
   });
   // Fetch models for the selected make
   fetchModels(make);
 };

 const handleMakeChange1 = (event) => {
  const make = event.target.value;
  setSelectedMake1(make);
  setInputs((prev) => {
    return { ...prev, [event.target.name]: event.target.value };
  });
  // Fetch models for the selected make
  fetchModels1(make);
};

const handleMakeChange2 = (event) => {
  const make = event.target.value;
  setSelectedMake2(make);
  setInputs((prev) => {
    return { ...prev, [event.target.name]: event.target.value };
  });
  // Fetch models for the selected make
  fetchModels2(make);
};





 const fetchModels = async (make) => {
   try {
     const response = await axios.get(`${process.env.REACT_APP_MAKE_MODELS}?make=${make}`);
       const  data= response.data;
       const filtered = data.filter(
            (value, index, self) => self.findIndex((m) => m.model === value.model) === index
          );
     setModels(filtered);
   } catch (error) {
     console.error("Error fetching models:", error);
   }
 };
 const fetchModels1 = async (make) => {
  try {
    const response = await axios.get(`${process.env.REACT_APP_MAKE_MODELS}?make=${make}`);
      const  data= response.data;
      const filtered = data.filter(
           (value, index, self) => self.findIndex((m) => m.model === value.model) === index
         );
    setModels1(filtered);
  } catch (error) {
    console.error("Error fetching models:", error);
  }
};
const fetchModels2 = async (make) => {
  try {
    const response = await axios.get(`${process.env.REACT_APP_MAKE_MODELS}?make=${make}`);
      const  data= response.data;
      const filtered = data.filter(
           (value, index, self) => self.findIndex((m) => m.model === value.model) === index
         );
    setModels2(filtered);
  } catch (error) {
    console.error("Error fetching models:", error);
  }
};

   const handleChange = (e) => {
     setInputs((prev) => {
       return { ...prev, [e.target.name]: e.target.value };
     });
   };

   useEffect(() => {
     // Fetch models data and update state
     const fetchModels = async () => {
       try {
         const response = await modelRequest.get();

         setMakes(response.data);
       } catch (error) {
         console.error("Error fetching models:", error);
       }
     };

     fetchModels();
   }, []);

   const stopFetching = () => {
     try {
       // Send a stop signal to the server using Socket.IO
       const newSocket = io(process.env.REACT_APP_WS_STOP);
      newSocket.emit('stop', 'stop');


      newSocket.close();
     } catch (error) {
       console.error("Error sending stop request"+ error);
     }
   };


   //     // stopSocket.addEventListener('message', (event) => {
   //     //   const message = event.data;
   //     //   console.log('Received message from server:', message);
   //     //   // Handle the message as needed
   //     //   setLogs((prevLogs) => [...prevLogs, message]);
   //     // });
   //
   //   } catch (error) {
   //     console.error("Error sending stop request", error);
   //   }
   // };

 const logAndFetch = async () => {
   try {
     // Log the request
     const logMessage = `Sending request to fetch pages: ${JSON.stringify(inputs)}`;
     console.log(logMessage);

const params = new URLSearchParams({
    startPage: inputs.page_from,
    endPage: inputs.page_to,
    yearFrom: inputs.date_from,
    yearTo: inputs.date_to,
    auctype: inputs.auctype,
    make: inputs.make,
    model: inputs.models,
    orderBy: inputs.orderBy,
   
    auctype1: inputs.auctype1,
    make1: inputs.make1,
    model1: inputs.models1,

    auctype2: inputs.auctype2,
    make2: inputs.make2,
    model2: inputs.models2,
  
});

const url = `?${params.toString()}`;
const response = await scrapingRequest.get(url);

     if (response.ok) {
       const data = await response.json();
       const successMessage = `Fetch successful: ${JSON.stringify(data)}`;
       console.log(successMessage);
       setLogs((prevLogs) => [ ...prevLogs, successMessage]);
     } else {
       const errorMessage = `Fetch failed: ${response.statusText}`;
       console.error(errorMessage);
     }
   } catch (error) {
     const errorMessage = `Error during fetch: ${error.message}`;
     console.error(errorMessage);

   }
 };



 useEffect(() => {
    // Establish Socket.IO connection
    const newSocket = io(process.env.REACT_APP_WS_START); // Change the URL accordingly
    setSocket(newSocket);

    // Listen for messages from the server
    newSocket.on('log', (message) => {
      setLogs((prevLogs) => [...prevLogs, message]);
    });

    // Clean up the Socket.IO connection on component unmount
    return () => {
      newSocket.close();
    };
  }, []);

   const generateDateOptions = () => {
     const options = [];

     for (let i = 1900; i <= 2024; i++) {
       const value = i;
       options.push(
         <MenuItem key={value} value={value}>
           {value}
         </MenuItem>
       );
     }

     return options.slice().reverse();
   };


   const generatePageOptions = () => {
     const options = [];

     for (let i = 1; i <= 50; i++) {
       const value = i;
       options.push(
         <MenuItem key={value} value={value}>
           {value}
         </MenuItem>
       );
     }

     return options;
   };



console.log(inputs)

return (
   <div style={{color:"white" , width:"100%", height:"100%"}}>
       <form  style={{display:"flex", backgroundColor:"rgb(255,255,255,0.12)" ,alignItems:"center"}}>

       <div style={{width:"30%", display:"flex" , flexDirection:"column", gap:"5px", padding:10}}>
       
       <div className="add-page-div" style={{ gap:"5px", display:"flex", flexDirection:"column", justifyContent:"center"}}>
       <FormControl variant="filled">
         <InputLabel id="demo-simple-select-helper-label"    sx={{color:"rgb(255,255,255,0.72)"}}>Page From</InputLabel>
         <Select
           id="demo-simple-select-helper-label"
           value={inputs?.page_from}
           sx={{color:"rgb(255,255,255,0.72)"}}
           className="addProductItem"
           onChange={handleChange}
           name="page_from"
         >
           <MenuItem value="">
             <em>Null</em>
           </MenuItem>
           <MenuItem value={"Unknown"}>Unknown</MenuItem>
           {generatePageOptions()}
         </Select>
       </FormControl>
       <FormControl variant="filled" >
         <InputLabel id="demo-simple-select-helper-label"      sx={{color:"rgb(255,255,255,0.72)"}}>Page To</InputLabel>
         <Select
           id="demo-simple-select-helper-label"
            sx={{color:"rgb(255,255,255,0.72)"}}
           value={inputs?.page_to}
           className="addProductItem"
           onChange={handleChange}
           name="page_to"
         >
           <MenuItem value="">
             <em>Null</em>
           </MenuItem>
           <MenuItem value={"Unknown"}>Unknown</MenuItem>
           {generatePageOptions()}
         </Select>
       </FormControl>
         </div>

  <div style={{display:'flex',flexDirection:"column" ,gap:"5px"}} className="add-data-div">
       <FormControl variant="filled">
         <InputLabel id="demo-simple-select-helper-label"    sx={{color:"rgb(255,255,255,0.72)"}}>Year From</InputLabel>
         <Select
           id="demo-simple-select-helper-label"
           sx={{color:"rgb(255,255,255,0.72)"}}
           value={inputs?.date_from}
           className="addProductItem"
           style={{color:"white"}}
           onChange={handleChange}
           name="date_from"
         >
           <MenuItem value="">
             <em>Null</em>
           </MenuItem>
           <MenuItem value={"Unknown"}>Unknown</MenuItem>
           {generateDateOptions()}
         </Select>
       </FormControl>






        <FormControl variant="filled">
          <InputLabel id="demo-simple-select-helper-label" sx={{color:"rgb(255,255,255,0.72)"}}>Year To</InputLabel>
          <Select
            id="demo-simple-select-helper-label"
            value={inputs?.date_to}
            sx={{color:"rgb(255,255,255,0.72)"}}
            className="addProductItem"
            onChange={handleChange}
            name="date_to"
          >
            <MenuItem value="">
              <em>Null</em>
            </MenuItem>
            <MenuItem value={"Unknown"}>Unknown</MenuItem>
            {generateDateOptions()}
          </Select>
        </FormControl>

        </div>

     </div>
     <div className=""  style={{display:"flex",width:"40%", flexDirection:"column", gap:"5px" ,padding:10}}   >

     <FormControl variant="filled">
   <InputLabel id="make-label" sx={{ color: "rgb(255,255,255,0.72)" }}>
     Make
   </InputLabel>
   <Select
     labelId="make-label"
     value={selectedMake}
     onChange={handleMakeChange}
     sx={{ color: "rgb(255,255,255,0.72)" }}
     className="addProductItem"
     name="make"
   >
     {
      makes.map((i) => (
          <MenuItem key={i.id} value={i.make}>{i.make}</MenuItem>
      ))
     }
   </Select>
 </FormControl>

 <Autocomplete
sx={{backgroundColor:"white",color:"white"}}
 options={models.map((model) => ({
   label: model.model,
   value: model.id, // Use a unique identifier as the key
 }))}
   name="models"
   onChange={(event, newValue) => {
   setInputs((prev) => ({ ...prev, models: newValue ? newValue.label : null }));
 }}
  
   renderInput={(params) => <TextField {...params}   variant="standard" label="Select Model" />}
 />


 <FormControl variant="filled">
   <InputLabel id="demo-simple-select-helper-label" sx={{color:"rgb(255,255,255,0.72)"}}>Order By</InputLabel>
   <Select
     id="demo-simple-select-helper-label"
     value={inputs?.orderBy}
      sx={{color:"rgb(255,255,255,0.72)"}}
     className="addProductItem"
     onChange={handleChange}
     name="orderBy"
   >
     <MenuItem value="">
       <em>Null</em>
     </MenuItem>
      <MenuItem value={"yearDesc"}>yearDesc</MenuItem>
      <MenuItem value={"yearAsc"}> yearAsc </MenuItem>
   </Select>
 </FormControl>


       <FormControl variant="filled">
         <InputLabel id="demo-simple-select-helper-label" sx={{color:"rgb(255,255,255,0.72)"}}>Auction Type</InputLabel>
         <Select
           id="demo-simple-select-helper-label"
           value={inputs?.auctype}
            sx={{color:"rgb(255,255,255,0.72)"}}
           className="addProductItem"
           onChange={handleChange}
           name="auctype"
         >
           <MenuItem value="">
             <em>Null</em>
           </MenuItem>
           <MenuItem value={"Unknown"}>Unknown</MenuItem>
            <MenuItem value={"Copart"}>Copart</MenuItem>
            <MenuItem value={"Iaai"}> Iaai </MenuItem>
         </Select>
       </FormControl>
     </div>




     <div style={{width:"30%", display:"flex" , flexDirection:"column", gap:"5px", padding:10}}>
       <div className="add-page-div" style={{ gap:"5px", display:"flex", flexDirection:"column", justifyContent:"center"}}>
     
      
  <FormControl variant="filled">
   <InputLabel id="make-label" sx={{ color: "rgb(255,255,255,0.72)" }}>
     Make
   </InputLabel>
   <Select
     labelId="make-label"
     value={selectedMake1}
     onChange={handleMakeChange1}
     sx={{ color: "rgb(255,255,255,0.72)" }}
     className="addProductItem"
     name="make1"
   >
     {
      makes.map((i) => (
          <MenuItem key={i.id} value={i.make}>{i.make}</MenuItem>
      ))
     }
   </Select>
 </FormControl>

 <Autocomplete
sx={{backgroundColor:"white",color:"white"}}
 options={models1.map((model) => ({
   label: model.model,
   value: model.id, // Use a unique identifier as the key
 }))}
   name="models1"
   onChange={(event, newValue) => {
   setInputs((prev) => ({ ...prev, models1: newValue ? newValue.label : null }));
 }}
  
   renderInput={(params) => <TextField {...params}   variant="standard" label="Select Model" />}
 />

       <FormControl variant="filled">
         <InputLabel id="demo-simple-select-helper-label" sx={{color:"rgb(255,255,255,0.72)"}}>Auction Type</InputLabel>
         <Select
           id="demo-simple-select-helper-label"
           value={inputs?.auctype1}
            sx={{color:"rgb(255,255,255,0.72)"}}
           className="addProductItem"
           onChange={handleChange}
           name="auctype1"
         >
           <MenuItem value="">
             <em>Null</em>
           </MenuItem>
           <MenuItem value={"Unknown"}>Unknown</MenuItem>
            <MenuItem value={"Copart"}>Copart</MenuItem>
            <MenuItem value={"Iaai"}> Iaai </MenuItem>
         </Select>
       </FormControl>
         </div>

 

     </div>
 


    
     <div className=""  style={{display:"flex",width:"40%", flexDirection:"column", gap:"5px" ,padding:10}}   >

     <FormControl variant="filled">
   <InputLabel id="make-label" sx={{ color: "rgb(255,255,255,0.72)" }}>
     Make
   </InputLabel>
   <Select
     labelId="make-label"
     value={selectedMake2}
     onChange={handleMakeChange2}
     sx={{ color: "rgb(255,255,255,0.72)" }}
     className="addProductItem"
     name="make2"
   >
     {
      makes.map((i) => (
          <MenuItem key={i.id} value={i.make}>{i.make}</MenuItem>
      ))
     }
   </Select>
 </FormControl>

 <Autocomplete
sx={{backgroundColor:"white",color:"white"}}
 options={models2.map((model) => ({
   label: model.model,
   value: model.id, // Use a unique identifier as the key
 }))}
   name="models2"
   onChange={(event, newValue) => {
   setInputs((prev) => ({ ...prev, models2: newValue ? newValue.label : null }));
 }}
  
   renderInput={(params) => <TextField {...params}   variant="standard" label="Select Model" />}
 />





       <FormControl variant="filled">
         <InputLabel id="demo-simple-select-helper-label" sx={{color:"rgb(255,255,255,0.72)"}}>Auction Type</InputLabel>
         <Select
           id="demo-simple-select-helper-label"
           value={inputs?.auctype2}
            sx={{color:"rgb(255,255,255,0.72)"}}
           className="addProductItem"
           onChange={handleChange}
           name="auctype2"
         >
           <MenuItem value="">
             <em>Null</em>
           </MenuItem>
           <MenuItem value={"Unknown"}>Unknown</MenuItem>
            <MenuItem value={"Copart"}>Copart</MenuItem>
            <MenuItem value={"Iaai"}> Iaai </MenuItem>
         </Select>
       </FormControl>
     </div>




     {/* <div style={{width:"30%", display:"flex" , flexDirection:"column", gap:"5px", padding:10}}>
       <div className="add-page-div" style={{ gap:"5px", display:"flex", flexDirection:"column", justifyContent:"center"}}>
      
         </div>

  <div style={{display:'flex',flexDirection:"column" ,gap:"5px"}} className="add-data-div">
      







        </div>

     </div> */}
  <Button  sx={{width:"20%",height:"20%",padding:"3px"}} onClick={logAndFetch}><PlayCircleFilled/>Fetch Pages</Button>
  <Button style={{width:"20%",height:"20%"}} onClick={stopFetching}> Stop Fetching <Stop/> </Button>
        </form>



  <LogTerminal logs={logs} />


   </div>



)


}

export default PageFetching
