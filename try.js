const express=require("express")
const app=express();

let numberOfRequestsForUser = {};
setInterval(() => {
    numberOfRequestsForUser = {};
}, 10000);

app.use(function(req,res,next){
    const userId=req.headers['user-id'];
    if(numberOfRequestsForUser[userId]){
        numberOfRequestsForUser[userId]=numberOfRequestsForUser[userId]+1;
        console.log(numberOfRequestsForUser[userId])
        if(numberOfRequestsForUser[userId]>5){
            res.status(403).json({
                msg:"No Entry"
            })
        }else{
            next(); 
        }
    }else{
        numberOfRequestsForUser[userId]=1;
        next();
    }
    
   
});


app.get('/user', function(req, res) {
    res.status(200).json({ name: 'john' });
  });
  
  app.post('/user', function(req, res) {
    res.status(200).json({ msg: 'created dummy user' });
  });
  app.listen(3000);
