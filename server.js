const express = require("express");
const cors= require("cors");
require("dotenv").config();

const logger = require("./middleware/logger");
const courseRouter=require("./routes/courseRoutes")
const app = express()

app.use(cors())
app.use(express.json());

app.use(express.json());

app.use(logger);
app.use("/",courseRoutes)

const PORT = process.env.PORT||5000;
app.prependOnceListener(PORT,()=>{
    console.log(`server started on port $ {PORT}`);
})