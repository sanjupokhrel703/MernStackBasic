import React, { useState } from "react";
import "./CreateBlogs.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const CreateBlogs = () => {
  const navigate = useNavigate();
const[data,setData] = useState({
  title:"",
  subTitle:"",
  description:""
})
console.log(data)

  const handleSubmit = (e)=>{
    const{name,value} = e.target;

   setData({
    ...data,[name]:value
  });


  }
  
  const CreateBlog = async(e)=>{
e.preventDefault();
const response = await  axios.post("http://localhost:3000/blogs",data)
console.log(response)
if (response.status === 201){
  alert("Blog Created Successfully")
  navigate("/")
}else{
  alert("Some error occurred")
  navigate("/create")
}
}
  return (
    <>
      <form id="contentForm" onSubmit={CreateBlog}>
        <div>
          <label for="title">
            Title <span aria-hidden="true">*</span>
          </label>
          <input
            id="title"
            name="title"
            type="text"
         onChange={handleSubmit}
            value={data.title}
            
            placeholder="Enter title"
            required
          />
          <div class="help" id="titleHelp">
            Keep it short and descriptive.
          </div>
        </div>

        <div>
          <label for="subtitle">Subtitle</label>
          <input
            id="subTitle"
            name="subTitle"
            type="text"
            placeholder="Optional subtitle"
            onChange={handleSubmit}
            value={data.subTitle}
          />
        </div>

        <div>
          <label for="description">
            Description <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="description"
            name="description"
            value={data.description}
            onChange={handleSubmit}
            placeholder="Write your description here..."
            required
          ></textarea>
        </div>

        <div class="actions">
          <button type="submit">Submit</button>
        </div>
      </form>
    </>
  );
};

export default CreateBlogs;
