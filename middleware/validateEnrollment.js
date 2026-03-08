const vallidateEnrollment=(req, res, next)=>{
    const {student_name, course_id}=req.body;
    if(!student_name){
        return res.status(400).json({
            error: "student_name is required"
            })
    }
    next();
}
module.exports=vallidateEnrollment