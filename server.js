const express = require('express');
const cors=require('cors');
 
const usrroute = require('./routes/userroute');
 

const app =express();
app.use(cors());
const port =4000;

//middle ware code configuration for accepting json data
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

 
   app.use('/user',usrroute);
 
 

app.listen(port,()=>{
    console.log(`server is running in the port ${port}`);
})
