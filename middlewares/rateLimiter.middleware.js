const rquestLog =new Map();
const rateLimiter = (req,res,next)=>{
    const ip=req.ip;
    const now=Date.now();
    const WINDOWS_MS=60000; //1 Minute Window

    if(!requestLog.has(ip)){
        requestLog.set(ip,[]);
    }

    let timestamps=requestLog.get(ip).filter(timestamp=>now - timestamp < WINDOWS_MS);

    if(timestamps.length >=3){
        return res.status(429).json({message :"Too many requests.MAximum 3 requests per minute per IP allowed."
        });
    }

    timestamps.push(now);
    requestLog.set(ip,timestamps);
    next();
};

module.exports = rateLimiter;