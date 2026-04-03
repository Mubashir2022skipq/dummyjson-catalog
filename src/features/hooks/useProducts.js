import { useState,useEffect } from "react";
import { fetchProduct } from "../services/products.api";


export const useProducts = () =>{

    const [products, setProduct] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const getProduct = async()=>{

        try{
            setLoading(true);
            const data = await fetchProduct();
            setProduct(data.products);

        }
        catch(err){
            setError("There was an issue fetching the data" + err.message);

        }
        finally{

            setLoading(false);

        }

    }

    useEffect(()=>{
        getProduct();
    },[])

    return {products,loading,error,getProduct}
 
}