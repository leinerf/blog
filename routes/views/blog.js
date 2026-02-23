import express from "express"

const viewRouter = express.Router();

viewRouter.get("/", (req, res) => {
    res.render("index.ejs");
})

viewRouter.get("/edit", (req, res) => {
    res.render("edit.ejs")
})

export default viewRouter;