import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Link } from 'react-router-dom'

function Singlepage() {
  const [blog ,setBlog]= useState({})
  const {id} =useParams()
  const navigate = useNavigate()

  const fetchData = async()=>{
    const response = await axios.get("http://localhost:3000/blogs/"+id)
    // console.log(response.data);
    if(response.status===200){
      setBlog(response.data)
      // console.log(blog);  
      // console.log(response.data);
    }
  }

const handleDelete = async()=>{
  alert("Are you sure you want to delete this blog?")
  const response = await axios.delete("http://localhost:3000/blogs/"+id)
  if(response.status===200){
    alert("Blog deleted successfully")
    navigate("/")
  }
}

  useEffect(()=>{
    fetchData()
  },[])
  return (
 <>
      <div className="container">
        <article className="card" key={blog.id}>
              <h3 className="card-title">{blog.title}</h3>
              <p className="card-subtitle">{blog.subTitle}</p>
              <p className="card-desc">
                {blog.description}
              </p>
              <button onClick={handleDelete}>Delete</button>
              <Link to={`/update/${blog._id}`}>Edit</Link>
            </article>
      </div>
    </>
    
  )
}

export default Singlepage