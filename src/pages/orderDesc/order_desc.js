import { DataGrid } from "@mui/x-data-grid";
import { Box, ThemeProvider, createTheme,CircularProgress } from "@mui/material";

const OrderDesc = () => {












  const columns = [
    { field: "id", headerName: "ID", minWidth: 220 },
    {
      field: "hidden_from",
      headerName: "Web",
      minWidth: 200,
    },
    {
      field: "user_secret_info",
      headerName: "User ID",
      minWidth: 170,
    },
    {
      field: "pay_from",
      headerName: "Methods",
      minWidth: 170,
    },{
      field: "createdAt",
      headerName: "Date",
      minWidth: 150,
    },
    {
      field: "hiddenCarId",
      headerName: "Cars Id",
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
            <Link to={"/admin/products/" + params.row.id}>
              <button className="productListEdit">Edit</button>
            </Link>
          </>
        );
      },

    },
    {
      field:"remove",
      headerName: "Remove",
      minWidth: 100,
      renderCell: (params) => {
        return (
          <>
            <DeleteOutline
              className="productListDelete"
              onClick={() => handleDelete(params.row.id)}
            />
          </>
        );
      },
    },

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
      rows={products}
      columns={columns}
      disableVirtualization={loadingDataGrid}
      getRowId={(row) => row.id}
      pagination
      pageSizeOptions={[25, 50, 100]}
      onPaginationModelChange={handleChange}
      rowCount={totalLength} // Total number of rows in the entire dataset
      paginationMode="server" // Set pagination mode to server
      paginationTotalRows={totalPage}
      page={page} // Set the current page




    />
     </ThemeProvider>
     <ToastContainer/>
   </Box>
  )
}


export default OrderDesc;
