import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import type { AppProps } from "next/app";
import Layout from "@/components/layout/layout";
import { Toaster } from "@/components/ui/toaster";
import "@/styles/globals.css";
import AdminLayout from "@/components/layout/admin-layout";
import ThemeProvider from "@/components/theme-provider";



export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const isAdminRoute = /^\/admin/.test(router.pathname);

  useEffect(() => {

    if (isAdminRoute) {
      let accessToken = window.localStorage.getItem('accessToken');

      if (!accessToken || accessToken == '') {
        router.push('/admin/login');
      } else if (accessToken && router.pathname == "/admin/login") {
        router.push('/admin');
      }
    }
    return undefined;

  }, []);


  return (
    <>
      {!isAdminRoute && <Layout>
        <Component {...pageProps} /></Layout>}
      {isAdminRoute && router.pathname !== "/admin/login" && <ThemeProvider
        attribute="class"
        defaultTheme="system"
        enableSystem
        disableTransitionOnChange
      >
        <AdminLayout>
          <Component {...pageProps} />
          <Toaster />
        </AdminLayout>
      </ThemeProvider>}
      {(router.pathname == "/admin/login") &&
        <>
          <Component {...pageProps} />
          <Toaster />
        </>
      }
    </>

  );
}
