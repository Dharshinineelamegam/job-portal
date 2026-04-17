const express=require("express");
const router=express.Router();
const Job = require("../models/Job");
//Post a Job

router.post("/",async(req,res)=>{
try{
const job = new Job(req.body);
await job.save();
res.status(201).json(job);
}catch(error){
res.status(400).json({message:error.message});
}
});

//Get all jobs
router.get("/",async(req,res)=>{
try{
const jobs=await Job.find();
res.status(200).json(jobs);
}catch(error){
res.status(500).json({message:error.message});
}
});
module.exports=router;