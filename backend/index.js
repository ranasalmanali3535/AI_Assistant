import dns from "node:dns";
dns.setServers(["8.8.8.8", "1.1.1.1"]);
import dotenv from 'dotenv';
dotenv.config()
import connectDB from './db/db.js';
import app from "./app.js";





connectDB()
.then(()=> {
    app.listen(process.env.PORT || 8000, () => {
        console.log(`The Server is running at PORT ${process.env.PORT}`);
        
    })
})
.catch((error) => {
        console.log("MongoDB Connection Failed", error);
        
})







