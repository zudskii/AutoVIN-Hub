import Footer from "@/components/footer/Footer";
import Topbar from "@/components/topbar/Topbar";
import MyContextProvider from "@/context/useMyContext";
import "@/styles/globals.css";
import type { AppProps } from "next/app";

export default function App({ Component, pageProps }: AppProps) {
  return <><MyContextProvider><Topbar/><Component {...pageProps} /><Footer/></MyContextProvider></>;
}
