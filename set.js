const express=require("express");
const app=express();

let numberOfrequest={};
let errorCount=0
setInterval(()=>{
    numberOfrequest={};
},10000);
app.use(function(req,res,next){
const userId=req.headers['user-id'];
if(numberOfrequest[userId]){
    numberOfrequest[userId]=numberOfrequest[userId]+1;
    console.log(numberOfrequest[userId]);
    if(numberOfrequest[userId]>5){
        res.status(403).send("request exceeded")
    }else{
        next();
    }
}else{
    numberOfrequest[userId]=1;
    next();
}
});
app.get("/first",function(req,res){
    res.status(200).send("First request")
});

app.get("/second",function(req,res){
    throw new Error("User not found");
    res.status(200).send("second request")
});

app.use(function(err,req,res,next){
    res.status(403).json({
        msg:"Not"
    });
    errorCount=errorCount+1;
})
app.listen(3000);