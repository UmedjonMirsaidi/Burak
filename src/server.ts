import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";
import app from "./app";
mongoose
    .connect(process.env.MONGO_URL as string, {})
    .then((data) => {
        console.log("MongoDB Connection succeeded");
        const PORT = process.env.PORT ?? 3003;
        app.listen(PORT, function () {
            console.log(`The server is running successfully on PORT: ${PORT}`)
        })
    })
    .catch((err) => console.log("Error on MongoDB Conncetion", err))