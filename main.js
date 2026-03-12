const {GoogleGenerativeAI} = require("@google/generative-ai");
const express = require("express");
require('dotenv').config();
const genAI = new GoogleGenerativeAI(process.env.API_KEY);
const model = genAI.getGenerativeModel({model:"gemini-3-flash-preview"});
const app = express();
const bodyParser = require("body-parser");
app.use(express.json());
app.use(bodyParser.json());

//const prompt = "Tell me about apple?"

const generate =async(prompt)=>{
    try{
        const result = await model.generateContent(prompt);
        return result.response.text();

    }catch(err){
        console.log(err);
    }
}    
//generate();
app.get("/",(req,res)=>{
    res.send("hello");
});
app.post("/api/content",async(req,res)=>{
    try{
        const data = req.body.question;
        const result = await generate(data);
        res.json({"result":result});
    }catch(err){
        console.log(err);
    }    

})
app.listen(5000,()=>console.log("APP is running"))
