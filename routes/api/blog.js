import express from "express"
import postModel from "../../model/blog.js";

const apiRouter = express.Router();

apiRouter.get("/post", (req, res) => {
    const posts = postModel.getPosts()
    res.json(posts);
})

apiRouter.post("/post", (req, res) => {
    const post = {...req.body }
    const id = postModel.addPost(post.title, post.body, post.author);
    res.status(200).json({
        message: "post successfully added",
        id: id
    });
})

apiRouter.get("/post/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const post = postModel.getPost(id);
    res.json({...post })
})

apiRouter.put("/post/:id", (req, res) => {
    const id = parseInt(req.params.id);
    postModel.updatePost(id, {...req.body })
    res.status(200).json({
        message: "successfully updated",
        post: {
            id,
            ...req.body
        }
    });
})

apiRouter.patch("/post/:id", (req, res) => {
    const id = parseInt(req.params.id);
    postModel.updatePost(id, {...req.body })
    res.status(200).json({
        message: "successfully updated",
        post: {
            id,
            ...req.body
        }
    });
})

apiRouter.delete("/post/:id", (req, res) => {
    const id = parseInt(req.params.id);
    postModel.deletePost(id);
    res.status(200).json({ message: "successfully deleted", });
})

export default apiRouter;