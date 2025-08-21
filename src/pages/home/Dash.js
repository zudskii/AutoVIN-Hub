
import React, { useState } from 'react';
import { userRequest } from '../../utils/requestMethods';
import { Button, Container, Input } from '@mui/material';
import { Grid } from '@material-ui/core';
import { useNavigate } from 'react-router-dom';






const Dash = () => {

  const [inputForSearch,setInputForSearch] = useState("");
  const navigate = useNavigate();
  const handleDownload = async () => {
    try {
      const response = await userRequest.get('/admin/data/export-csv?page=13');

      // Create a Blob from the response data
      const blob = new Blob([response.data], { type: 'text/csv' });

      // Create a link element
      const link = document.createElement('a');
      link.href = window.URL.createObjectURL(blob);
      link.download = 'cars_db_new_13.csv';

      // Trigger a click on the link to start the download
      link.click();

      // Remove the link from the DOM
      link.remove();
    } catch (error) {
      console.error('Error downloading CSV:', error);
    }
  };



  const handleDownloadOrders = async () => {
    try {
      const response = await userRequest.get('/admin/data/export-csv-orders');

      // Create a Blob from the response data
      const blob = new Blob([response.data], { type: 'text/csv' });

      // Create a link element
      const link = document.createElement('a');
      link.href = window.URL.createObjectURL(blob);
      link.download = 'orderss_db.csv';

      // Trigger a click on the link to start the download
      link.click();

      // Remove the link from the DOM
      link.remove();
    } catch (error) {
      console.error('Error downloading CSV:', error);
    }
  };



   const handlefindByvinCodeCar = async() =>{
 try{
    const response = await userRequest.get("/admin/product/find/" + inputForSearch.trim(" "))
        console.log(response.data)
      if(response.status === 200) {
         
         navigate("/admin/search/" + response.data?.vin)
      }
       
      if(!response.data?.id) {
        return <>Not Found Content</>
      }

    }catch(err){
      
    }

   }

  return (
    <Container className="orderProduct" style={{ backgroundColor: "white" , height:"80vh" }}>
      <Grid container spacing={3}>

        <Grid xs={10}>
    <Button onClick={handleDownload}>
      Download Cars DB CSV
    </Button>
    <Button onClick={handleDownloadOrders}>
      Download Orders DB CSV
    </Button>
    </Grid>
        


        <Grid item xs={12}>
          <Input onChange={(e) => setInputForSearch(e.target.value)} placeholder='Search Car By Vin ' />
          <Button onClick={handlefindByvinCodeCar}>Search Vin</Button>
        </Grid>

       
    </Grid>
    </Container>

  );
}

export default Dash
