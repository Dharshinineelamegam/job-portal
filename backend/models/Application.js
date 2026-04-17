const mongoose=require("mongoose");
const applicationSchema=new mongoose.Schema({
name:{
 type:String,
 trim:true,
 required:true
 },
email:{
 type:String,
 trim:true,
 required:true
},
resume:{
 type:String,
 trim:true,
 required:true
},
jobId: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "Job",
  required: true
}
},
{timestamps:true}
);
module.exports=mongoose.model("Application",applicationSchema);