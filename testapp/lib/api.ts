import { useAuth } from "@clerk/clerk-expo";
import axios from "axios"
import { useEffect } from "react";
//make api calls

const API_URL = 'http://localhost:3000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        "Content-Type": "Application/json"
    }
})

export const useApi = () => {
    const {getToken} = useAuth()

    useEffect(() => {
        //interceptors are called on every request to know that you are authenticated
        const interceptor = api.interceptors.request.use(async(config) => {
            const token = await getToken()

            if(token){
                config.headers.Authorization = `Bearer ${token}`
            }
            return config
        })
        //clean up: remove interceptor when componjent unmounts
        return () => {
            api.interceptors.request.eject(interceptor)
        }
    }, [getToken]) 

    return api
}