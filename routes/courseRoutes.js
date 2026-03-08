const express = require("expreess");
const router=express.Router()
const supabase= require("../supabaseClient");
const validateEnrollment=require("../middleware/validateEnrollment")

router.get("/courses", async(req,res)=>
{
    try{
        const{data,error}=await supabase
        .from("courses")
        .select("*")
        
        if(error){
            return res.status(500).json({error:error.message});
            res.status(200).json(data);

        }
    }
        catch(err){
            res.status(500).json({error:"server Error"})
        }
    
});
router.post("/enroll",validateEnrollment,async(req,res)=>{
    try{
        const {student_name, course_id}=req.body;
        const {data,error}=await supabase
        .from("enrollments")
        .insert([{student_name,course_id}]);

        if(error){
            return res.status(500).json({error:error.message})
        }
        res.status(201).json({
            message:"enrollment successful",
            enrollment:data
        });

    }
    catch(err){
        res.status(500).json({error:"server Error"})
    }
})
router.get("/courses/:id/enrollment", async(req, res)=>{
    try{
        const courseId=req.params.id;
        const {data, error}=await supabase
        .from("enrollment")
        .select("*")
        .eq("couse_id",courseId);
    

        if (error){
            return res.status(500).json({error:error.message})
        }
       res.status(200).json(data);
    }
    catch(err){
        res.status(500).json({error:"server error"});
    }
});
module.exports=router;