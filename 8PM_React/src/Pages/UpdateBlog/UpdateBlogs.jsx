import axios from "axios";
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const Updateblog = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [data, setData] = useState({

  //   title: "",
  // subTitle: "",
  // description: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setData({
      ...data,
      [name]: value,
    });
  };

  const fetchData = async () => {
    const res = await axios.get("http://localhost:3000/blogs/" + id);
    console.log(res.data.data);
    if (res.status == 200) {
      setData(res.data);
    }
  };

  const updateBlog = async (e) => {
    e.preventDefault();

    const res = await axios.patch("http://localhost:3000/blogs/" + id, data);

    if (res.status == 200) {
      alert("blog update successfully");
      navigate("/singlepage/" + id);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <form onSubmit={updateBlog}>
        <div>
          <label>Title</label>
          <input
            type="text"
            name="title"
            value={data.title}
            onChange={handleChange}
            placeholder="Enter title"
          />
        </div>

        <div>
          <label>SubTitle</label>
          <input
            type="text"
            name="subTitle"
            value={data.subTitle}
            onChange={handleChange}
            placeholder="Enter SubTitle"
          />
        </div>

        <div>
          <label>Description</label>
          <input
            type="text"
            name="description"
            onChange={handleChange}
            value={data.description}
            placeholder="description"
          />
        </div>

        <button type="submit">Edit</button>
      </form>
    </>
  );
};

export default Updateblog;