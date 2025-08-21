import React, { useState } from 'react';
import { TextField, Button, Grid, Select, MenuItem, Autocomplete, Container, InputLabel } from '@mui/material';
import { userRequest } from '../../../utils/requestMethods';
import { useNavigate } from 'react-router-dom';

const CreateOrder = () => {
    const navigate= useNavigate();
  const [orderData, setOrderData] = useState({
      hidden_from:null,
      pay_from:null,
      payment_status:null,
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setOrderData({ ...orderData, [name]: value });
  };
 
  const handleCreateOrder = async () => {
    // Implement the logic to create the order
  try{
      const response  = await userRequest.post("/orders/hidden_cars/by_admin", orderData) ;
      if(response.status === 200){
      return navigate("/admin/orders")
      }
  }catch(err){

  }
    // Reset the form or navigate to another page after order creation
  };

  return (
    <Container className="orderProduct" style={{ backgroundColor: "white" }}>
          <Grid container spacing={3}>
      <Grid item xs={12}>
        <TextField
          name="email"
          label="Email"
          fullWidth
          value={orderData.email || ''}
          onChange={handleInputChange}
        />
      </Grid>
      <Grid item xs={12}>
        <TextField
          name="payer_name"
          label="Payer Name"
          fullWidth
          value={orderData.payer_name || ''}
          onChange={handleInputChange}
        />
      </Grid>
      <Grid item xs={12}>
          <InputLabel id="hidden-from-id">Hidden From</InputLabel>
          <Select
            labelId="hidden-from-label"
            id="hidden_from"
            name='hidden_from'
            fullWidth
            value={orderData?.hidden_from || ""}
            onChange={handleInputChange}
          >
            <MenuItem value="Damagedcarvin">Demegedcarvin</MenuItem>
            <MenuItem value="Auchistory">Auchistory</MenuItem>
            <MenuItem value="Checkedvin">Checkedvin</MenuItem>
            {/* Add more options as needed */}
          </Select>
        </Grid>
        <Grid item xs={12}>
          <InputLabel id="pay_from">Pay From</InputLabel>
          <Select
            labelId="pay_from-label"
            id="pay_from"
            name="pay_from"
            fullWidth
            value={orderData?.pay_from || ""}
            onChange={handleInputChange}
          >
            <MenuItem value="VISA">VISA</MenuItem>
            <MenuItem value="MASTERCARD">MASTERCARD</MenuItem>
            <MenuItem value="PAYPAL">PAYPAL</MenuItem>
            <MenuItem value="AMEX">AMEX</MenuItem>
            <MenuItem value="DISCOVER">DISCOVER</MenuItem>
            <MenuItem value="OTHER">OTHER</MenuItem>
            {/* Add more options as needed */}
          </Select>
        </Grid>
      {/* <Grid item xs={12}>
      <Autocomplete
          options={['success', 'failed', 'pending']}
          getOptionLabel={(option) => option}
          componentName='payment_status'
          renderInput={(params) => (
            <TextField
              {...params}
              name="payment_status"
              label="Status"
              fullWidth
              value={orderData.payment_status|| ''}
              onChange={handleInputChange}
            />
          )}
        />
      </Grid> */}
        <Grid item xs={12}>
          <InputLabel id="pay_status-id">Status</InputLabel>
          <Select
            labelId="pay_status-label"
            id="pay_status"
            name="payment_status"
            fullWidth
            value={orderData?.payment_status || ""}
            onChange={handleInputChange}
          >
            <MenuItem value="success">Success</MenuItem>
            <MenuItem value="failed">Failed</MenuItem>
            <MenuItem value="pending">Pending</MenuItem>
           
            {/* Add more options as needed */}
          </Select>
        </Grid>
      <Grid item xs={12}>
        {/* Add more fields as needed */}
        <TextField
          name="vin"
          label="Vin"
          fullWidth
          value={orderData.vin || ''}
          onChange={handleInputChange}
        />
      </Grid>
      <Grid item xs={12}>
        {/* Add more fields as needed */}
        <TextField
          name="last_digits"
          label="last digits"
          fullWidth
          value={orderData.last_digits || ''}
          onChange={handleInputChange}
        />
      </Grid>
      <Grid item xs={12}>
        <Button variant="contained" color="primary" onClick={handleCreateOrder}>
          Create Order
        </Button>
      </Grid>
      </Grid>
    </Container>
  );
};

export default CreateOrder;
