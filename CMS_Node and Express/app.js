const express = require("express");
const { connectDatabase } = require("./dbconnect");
const Blog = require("./model/blogmodel");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors({
    origin:"http://localhost:5173"
}));

connectDatabase();




app.post("/blogs", async(req, res)=>{
        // console.log(req.body.title);
        // console.log(req.body.subTitle);
        // console.log(req.body.description);
    
        // const title = req.body.title;
        // const subTitle= req.body.subTitle;
        // const description = req.body.description;
      

        //object descstructing,.;..\

        const {title, subTitle, description}= req.body


       await Blog.create({
            title:title,
            subTitle:subTitle,
            description:description
        })

        res.status(201).json({
            message:"blog crate successfully"
        });
});


app.get('/blogs', async (req, res) => {
    const blogs = await Blog.find();
    if (blogs.length === 0) {
        return res.status(404).json({ message: 'No blogs found' });
    }else{
        return res.status(200).json({

            message:"all blogs get successfully",
            data:blogs
        });
    }
});


app.get('/blogs/:id', async (req, res) => {
    const { id } = req.params;
    const blog = await Blog.findById(id);
    if (!blog) {
        return res.status(404).json({ message: 'Blog not found' });
    }
    res.json(blog);
});


app.patch('/blogs/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, subTitle, description } = req.body;

    const blog = await Blog.findByIdAndUpdate(
      id,
      { title, subTitle, description },
      { new: true } // ✅ return updated blog
    );

    if (!blog) {
      return res.status(404).json({ message: "Blog not found" });
    }

    res.status(200).json({
      message: "Blog updated successfully",
      blog, // ✅ send updated blog back
    });
  } catch (error) {
    res.status(500).json({ message: "Error updating blog", error });
  }
});


app.delete("/blogs/:id", async(req, res)=>{
    const {id}= req.params

    await Blog.findByIdAndDelete(id)

    res.status(200).json({
        "message":"blog delete successfully"
    });
});









app.listen(3000, () => {
    console.log('Server is running on port 3000');
});