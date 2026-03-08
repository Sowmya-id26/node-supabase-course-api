const logger = (req, res, next)=>{
    const method = req.method
    const url = req.originalUrl;
    conssole.log(`[${time}]${method} ${url}`)
    next();
};
module.exports=logger