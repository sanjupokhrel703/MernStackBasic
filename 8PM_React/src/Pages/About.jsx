import axios from 'axios';
import React, { useEffect } from 'react'

function About() {
    const dataGet = async()=>{
        try{
            const response = await axios.get("http://localhost:3000/blogs");
            console.log(response);


        }
        catch(error){
            console.log("Error hai", error);

        }
    }
    useEffect(() => {
        dataGet();
    }, [])
  return (
    <>
    <h1>hello</h1>
    
    </>
  )
}

export default About