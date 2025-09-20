import React, { useEffect, useState } from 'react';
import Navbar from '../Component/Navbar';
import './Home.css';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Home() {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    try {
      const response = await axios.get('http://localhost:3000/blogs');
      if (response.status === 200) {
        // console.log(response.data.data);
        setData(response.data.data);
      } else {
        console.error("Failed to fetch blogs:", response.status);
      }
    } catch (error) {
      console.error("Error fetching blogs:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <Navbar />

      <div className="container">
        {data.map((data) => {
          return (
            <>
            <article className="card" key={data.id}>
              <h3 className="card-title">{data.title}</h3>
              <p className="card-subtitle">{data.subTitle}</p>
              <p className="card-desc">
                {data.description}
              </p>
              <Link to={`/singlepage/${data._id}`}>Read More</Link>
            </article>
            </>
          );
        })}
      </div>
    </>
  );
}

export default Home;
