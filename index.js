import express from "express";
import bodyParser from "body-parser";
import viewRouter from "./routes/views/blog.js";

const app = express();
app.use(express.static("public"));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use(viewRouter);

app.listen(3000, () => {
    console.log("Listening on http://localhost:3000");
})