import { useState,useEffect } from "react"
import React from 'react'

const ProductList = () => {
    const[data,setData] = useState([]);
    const[userInput,setUserInput] = useState('');
    const[loading,setLoading] = useState(true);
    const[error,setError]=useState(false);

    useEffect(()=>{
        const Fetchdata= async()=>{
            try {
                const response = await fetch('https://fakestoreapi.com/products');
                if(!response.ok){
                    throw new Error(" Failed Fetching Data!");
                    return;
                }
                const fetchedData = await response.json();
                setData(fetchedData);
                setLoading(false);
            } catch (e) {
                setError(e.message);
                setLoading(false);
            }
        }

        Fetchdata();
    },[])

    if(loading) return <p>Loading Data.....</p>
    if(error) return <p>Error:{error}</p>

     const filteredValues = data.filter((newItem)=>
      newItem.title.
     toLowerCase().includes(userInput.toLowerCase()));
  
  return (
   <>
   <h2>My Shop</h2>
   <input type="text" 
   value={userInput}
   onChange={(e)=> setUserInput(e.target.value)}
   placeholder='Enter text here'/>

    <div>
      <ul>
        {filteredValues.map((item,index)=>(
          <li key={index}>
            <img src={item.image} alt={item.title} width={150} className="img"/>
            <p><strong>Name: </strong>{item.title}</p>
            <p className="Des"><strong>Description</strong>{item.description}</p>
            <p className="price"><strong>Price:R</strong>{item.price}</p>
          </li>
        ))}
      </ul>
   </div>
   </>
  )
}


export default ProductList
