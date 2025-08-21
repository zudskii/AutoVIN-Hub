import React from 'react';
import { Box, Container, TextField, Button } from '@mui/material';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import axios from 'axios';
import { useToast } from '@/components/ui/use-toast';
import { useRouter } from 'next/router';

function AdminLogin() {
  const { toast } = useToast();
  const router = useRouter();
  async function handleRequestLogin(values : any) {
    // Uncomment this section and modify it according to your API endpoint
    try{
    const getUserToken = await axios.post("/api/admin/auth/login", {
      email: values?.email,
      password: values?.password,
    });

    const accessToken = getUserToken?.data?.accessToken;
    localStorage.setItem("accessToken", accessToken);
    localStorage.setItem("user_admin", JSON.stringify(getUserToken?.data));
    
    router.push('/admin');
    window.location.reload();
  }catch(err){
    toast({
      title: "Error",
      description: "Email/password is not Correct!",
      duration:5000,
    });
  }
  }

  return (
    <Container maxWidth="xs">
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          mt: 8,
        }}
      >
        <Formik
          initialValues={{ email: '', password: '' }}
          onSubmit={(values, actions) => {
        
            handleRequestLogin(values);
          }}
        >
          <Form>
            <Field
              as={TextField}
              type="email"
              name="email"
              label="Email Address"
              fullWidth
              margin="normal"
              autoComplete="email"
            />
            <ErrorMessage name="email" component="div" />
            <Field
              as={TextField}
              type="password"
              name="password"
              label="Password"
              fullWidth
              margin="normal"
              autoComplete="current-password"
            />
            <ErrorMessage name="password" component="div" />
            <Button type="submit" fullWidth variant="contained" sx={{ mt: 3, mb: 2 }}>
              Login
            </Button>
          </Form>
        </Formik>
      </Box>
    </Container>
  );
}

export default AdminLogin;
