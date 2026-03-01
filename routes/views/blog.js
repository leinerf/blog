import express from "express"
import axios from "axios"

const viewRouter = express.Router();
const api = axios.create({ baseURL: 'http://localhost:3000/api' });

viewRouter.get("/", async(req, res) => {
    const response = await api.get("/post");
    const posts = response.data;
    res.render("index.ejs", { posts: posts });
})
viewRouter.get("/post", (req, res) => {
    res.render("form.ejs", { header: "new post", action: "/post" })
})
viewRouter.post("/post", (req, res) => {
    api.post("/post/", req.body);
    res.redirect("/")
})
viewRouter.get("/edit/:id", (req, res) => {
    res.render("form.ejs", { header: "edit post", action: "/edit/" + req.params.id })
})

viewRouter.post("/edit/:id", async(req, res) => {
    const response = await api.patch("/post/" + req.params.id, req.body);
    res.redirect("/")
})

viewRouter.get("/delete/:id", async(req, res) => {
    const response = await api.delete("/post/" + req.params.id);
    res.redirect("/")
})
export default viewRouter;