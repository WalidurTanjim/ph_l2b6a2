import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
const app = express();
// middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
// root route
app.get("/", (req, res) => {
    res.send("Hello Next Level Developers");
});
export default app;
