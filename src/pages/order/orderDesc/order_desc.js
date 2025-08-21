import { DataGrid } from "@mui/x-data-grid";
import { Box, ThemeProvider, createTheme,CircularProgress } from "@mui/material";
import { ToastContainer } from "react-toastify";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { userRequest } from "../../../utils/requestMethods";
import { _getResultDeletenotify } from "../../../components/_resultsuccess/resultNotify";

const OrderDesc = () => {


   const [orders , setOrders ] = useState([]);
  //  const [deleteProductSuccess, setDeleteProductSuccess] = useState(null);
  //  const [deleteProductError, setDeleteProductError] = useState(null);
   const [loadingDataGrid,setLoadingDataGrid] = useState(false);
   const ASSETS = process.env.REACT_APP_BASE_URL_AWS
  
 

 
  //  const handleDelete = async (id) => {
  //    try {
  //      const resdelete = await _deleteProduct_db2_WithRedux(id, dispatch);
  //      setDeleteProductSuccess(resdelete);
  //    } catch (err) {
  //      setDeleteProductError(err);
  //    }
  //  };
 
  //  useEffect(() => {
  //    if (deleteProductSuccess) {
  //      return _getResultDeletenotify("ok");
  //    }
  //    if (deleteProductError) {
  //      return _getResultDeletenotify("error");
  //    }
  //  }, [deleteProductSuccess, deleteProductError]);
 

   useEffect(() => {
   async function getOrders(){
      const response = await userRequest.get("orders/hidden_cars");
      setOrders(response.data);
    }
    getOrders()
   },[])





   const theme = createTheme({
    components: {
      MuiDataGrid: {
        styleOverrides: {
          root: {
              backgroundColor: "#F2F2F2", // Set the background color to white
          },
        },
      },
    },
  });






  const columns = [
    { field: "id", headerName: "ID", minWidth: 220 },
    {
      field: "hidden_from",
      headerName: "Web",
      minWidth: 200,
    },
    {
      field: "payer_name",
      headerName: "Username",
      minWidth: 170,
    },
    { 
       field:"hidden_car.vin",
       headerName:"Vin",
       minWidth:200,
       renderCell: (params) => {
        return(
          <>
           <span>{params.row.hidden_car?.vin}</span>
           </>
        )
       }

    },
     {
      field: "email",
      headerName: "Email",
      minWidth: 150,
    },
    {
      field: "pay_from",
      headerName: "Methods",
      minWidth: 170,
    },
    {
      field: "last_digits",
      headerName: "last Digit",
      minWidth: 130,
    },{
      field: "createdAt",
      headerName: "Date",
      minWidth: 150,
    },
   
    {
      field: "payment_status",
      headerName: "Status",
      minWidth: 150,
    },
    {
       field:"edit",
      headerName: "Edit",
      minWidth: 100,
      renderCell: (params) => {
        return (
          <>
            <Link to={"/admin/order/" + params.row.id}>
              <button className="productListEdit">Edit</button>
            </Link>
          </>
        );
      },

    },
    // {
    //   field:"remove",
    //   headerName: "Remove",
    //   minWidth: 100,
    //   renderCell: (params) => {
    //     return (
    //       <>
    //         <DeleteOutline
    //           className="productListDelete"
    //           onClick={() => handleDelete(params.row.id)}
    //         />
    //       </>
    //     );
    //   },
    // },

  ];


  return(
    <Box
      className="productList"
      sx={{
        height: "80vh",
        width: "90%",
        margin:"auto",
        position: "relative",
      }}
    >
      <ThemeProvider theme={theme}>
    <DataGrid
      rows={orders}
      columns={columns}
      disableVirtualization={loadingDataGrid}
      getRowId={(row) => row.id}
      pagination
      pageSizeOptions={[25, 50, 100]}
  




    />
     </ThemeProvider>
     <ToastContainer/>
   </Box>
  )
}


export default OrderDesc;
