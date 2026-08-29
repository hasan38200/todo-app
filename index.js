const express= require("express");
const app=express();


const PORT=4000;
app.set("view engine","ejs");
app.listen(PORT,()=>{
    console.log(`Server is running at ${PORT}`)
})