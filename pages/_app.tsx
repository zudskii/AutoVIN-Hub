import Footer from "@/components/footer/Footer";
import Topbar from "@/components/topbar/topbar";
import MyContextProvider from "@/context/useMyContext";
import "@/styles/globals.css";
import type { AppProps } from "next/app";

export default function App({ Component, pageProps }: AppProps) {
  return <><Topbar/><MyContextProvider><Component {...pageProps} /></MyContextProvider><Footer/></>;
}
