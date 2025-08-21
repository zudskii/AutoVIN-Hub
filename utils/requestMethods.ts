import axios from 'axios';
 
const BASEURL = `https://auctioncar.onrender.com/api`;
const MAKEMODELURL = `https://auctioncar.onrender.com/en`;
 export const publicRequest =  axios.create({
    baseURL:BASEURL
})

export const  makeModelRequest = axios.create({
    baseURL: MAKEMODELURL
})


