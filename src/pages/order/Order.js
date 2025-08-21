import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { userRequest } from '../../utils/requestMethods';
import { TextField, Button, Checkbox, FormControlLabel, FormGroup, Container, Grid, Select, InputLabel } from '@material-ui/core';
import { MenuItem, Typography } from '@mui/material';
const Order = () => {
  const params = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState({
    id: null,
    email: null,
    ip_address: null,
    phone: null,
    hidden_from: null,
    createdAt: null,
    payment_status: null,
    payment_failed_reason: null,
    pay_from: null,
    last_digits: null,
    payer_name: null,
  });

  useEffect(() => {
    async function getOrderById() {
      try{
      const response = await userRequest.post("/orders/hidden_cars/by_id", { id: params?.id })
      setOrder(response.data)
      }catch(err){
        
      }
    }
    getOrderById()
  }, [params.id])
  console.log(order)


  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setOrder((prevOrder) => ({
      ...prevOrder,
      [name]: value,
    }));
  };

  const handleCheckboxChange = (e) => {
    const { name, checked } = e.target;
    setOrder((prevOrder) => ({
      ...prevOrder,
      [name]: checked,
    }));
  };

  const handleSubmit = async () => {
    try {
      const { id, ...other } = order;
      // Make your API call to update the order
      const response = await userRequest.put(`/orders/hidden_cars/edit/${order?.id}`, other);
      if(response.status === 200){

        window.location.reload()
      }
    } catch (error) {
      console.error('Error updating order:', error);
    }
  };



  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'numeric', day: 'numeric' };
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, options) + ' ' + date.toLocaleTimeString();
  };




  const handleDelete = async() => {
     try{
      const response = await userRequest.delete(`/orders/hidden_car/delete/${order.id}`, {id: order.id});
        if(response.status === 200){
          navigate("/admin/orders")
        }
     }catch(err){
       
     }
  }
  return (
    <Container className="orderProduct" style={{ backgroundColor: "white" }}>
      <Grid container spacing={3} justifyContent='flex-end'>

        <Grid  item xs={2}>
             <Button onClick={() => {navigate("/admin/create/order")}}   variant="contained" color="primary">
                  Create Order
             </Button>
        </Grid>
        <Grid item xs={12}>
          <TextField
            name="email"
            label="Email"
            fullWidth
            value={order?.email || ''}
            onChange={handleInputChange}
          />
        </Grid>
    
        <Grid item xs={12}>
          <TextField
            name="payer_name"
            label="Payer Name"
            fullWidth
            value={order?.payer_name || ''}
            onChange={handleInputChange}
          />
        </Grid> 
           <Grid item xs={12}>
          <InputLabel id="hidden-from-id">Hidden From</InputLabel>
          <Select
            labelId="hidden-from-label"
            id="hidden-from"
            name="hidden_from"
            fullWidth
            value={order?.hidden_from || ""}
            onChange={handleInputChange}
          >
            <MenuItem value="Damagedcarvin">Demegedcarvin</MenuItem>
            <MenuItem value="Auchistory">Auchistory</MenuItem>
            <MenuItem value="Checkedvin">CheckedVin</MenuItem>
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
            value={order?.pay_from || ""}
            onChange={handleInputChange}
          >
            <MenuItem value="VISA">VISA</MenuItem>
            <MenuItem value="MASTERCARD">MASTERCARD</MenuItem>
            <MenuItem value="PAYPAL">PAYPAL</MenuItem>
            <MenuItem value="AMEX">AMEX</MenuItem>
            <MenuItem value="DISCOVER">DISCOVER</MenuItem>
            <MenuItem value="Other">OTHER</MenuItem>
            {/* Add more options as needed */}
          </Select>
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="Last Digits"
            fullWidth
            value={order?.last_digits || ''}
            disabled
            onChange={handleInputChange}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField

            label="IP Address"
            fullWidth
            value={order?.ip_address || ''}
            disabled
            onChange={handleInputChange}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="VIN"
            fullWidth
            value={order?.hidden_car?.vin || ''}
            disabled
            onChange={handleInputChange}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="Car Name"
            fullWidth
            value={order?.hidden_car?.tag || ''}
            disabled
            onChange={handleInputChange}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="Created Date"
            fullWidth
            value={order?.createdAt ? formatDate(order.createdAt) : ''}
            disabled
            onChange={handleInputChange}
          />
        </Grid>

        <Grid item xs={12} style={{display:"flex"}}>
        {(order?.net_amount && order?.gross_amount && order?.paypal_fee) &&  <> <TextField
            label="Net Amount/მოჭრილი"
           
            value={ "$" + order?.net_amount}
            disabled
            onChange={handleInputChange}
          />
            <TextField
            label="Gross Amount/ღირებულება"
           
            value={"$" + order?.gross_amount}
            disabled
            onChange={handleInputChange}
          />
            <TextField
            label="Paypal Fee/პროცენტი"
            
            value={"$" + order?.paypal_fee}
            disabled
            onChange={handleInputChange}
          /></>}
        </Grid>
        <Grid item xs={12}>
          <FormGroup>
            <FormControlLabel
              control={<Checkbox checked={order?.payment_status === 'success'} onChange={handleCheckboxChange} name="payment_status" />}
              label="Payment Status Success"
            />
          </FormGroup>
        </Grid>
        {/* Add more fields as needed */}
        <Grid item xs={12}>
          <Button variant="contained" color="primary" onClick={handleSubmit}>
            Update Order
          </Button>
        </Grid>

        <Grid item xs={12}>
          <Typography variant="h6">Order Details</Typography>
        </Grid>
        {/* ... (other code) */}
        <Grid item xs={12}>
          <Button variant="contained" color="secondary" onClick={handleDelete}>
            Delete Order
          </Button>
        </Grid>
      </Grid>
    </Container>
  )
}

export default Order
