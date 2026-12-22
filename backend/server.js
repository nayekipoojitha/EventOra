import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import connectDB  from "./config/db.js";
import authroutes from "./routes/authroutes.js";
import eventRoutes from "./routes/eventRoutes.js";
import bookingRoutes from "./routes/bookingRoutes.js";
//dotenv is a package that reads .env and config loads the values 
dotenv.config();

const app = express();

//this is middle ware 
app.use(cors());
//this is converts to json so that we cna use .body
app.use(express.json());

//here api/auth is just the path we choose we can keep anthing here 

app.use("/api/auth",authroutes);
app.use("/api/events",eventRoutes);
app.use("/api/bookings",bookingRoutes);
// here by defualt "/" means home page likes represnts route in expres 
app.get("/",(req,res)=>{
    res.send("Welcome to EventOra backend");
});

//process is a thing which is build in global object in node.js
const port = process.env.PORT||4000;

//here port is just a variable name 
connectDB().then(() => {
    app.listen(port, () => {
        console.log(`Running on port ${port}`);
    });
});