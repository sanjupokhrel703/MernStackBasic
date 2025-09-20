import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from './Pages/Home'
import About from './Pages/About'
import CreateBlogs from './Pages/CreateBlogs'
import Singlepage from './Pages/singlepage/Singlepage'
import UpdateBlogs from './Pages/UpdateBlog/UpdateBlogs'




function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/create" element={<CreateBlogs />} />
      <Route path="/singlepage/:id" element={<Singlepage />} />
      <Route path="/update/:id" element={<UpdateBlogs />} />
 
    </Routes>
    </BrowserRouter>
    
    
    </>
  )
}

export default App