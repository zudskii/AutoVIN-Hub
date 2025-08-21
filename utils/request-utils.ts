import axios from "axios";


let TOKEN = "";
if( typeof window !== "undefined"){

    TOKEN = localStorage.getItem("accessToken") || '';
}



export const userRequest = axios.create({
    headers: { token: `Bearer ${TOKEN}` },
  });

