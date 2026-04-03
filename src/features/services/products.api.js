import axios from "axios";


const api = axios.create({
    baseURL:"https://dummyjson.com"
})


export async function fetchProduct(){
    try{
        const response = await api.get("/products");

        return response.data;
    }
    catch(err){
      throw err;
    }
}