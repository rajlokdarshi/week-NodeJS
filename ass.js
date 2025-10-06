const express= require("express")
const app= express();
const port=2000;
var users=[
    {
        "name":"John",
        kidneys:[
            {
                healthy: false
            }
        ]
    }
]

app.get("/",function(req,res){
const johnKidney=users[0].kidneys
console.log(johnKidney)
const numberOfkidneys=johnKidney.length
console.log(numberOfkidneys)
let numberOfHealthyKidneys=0;
for(let i=0;i<numberOfkidneys;i++){
    if(johnKidney[i].healthy){
    numberOfHealthyKidneys=numberOfHealthyKidneys+1
    }
}
const numberOfUnhealthyKidneys=numberOfkidneys-numberOfHealthyKidneys;
res.json({
    numberOfkidneys,
    numberOfHealthyKidneys,
    numberOfUnhealthyKidneys
})
})
app.use(express.json());
app.post("/",function(req,res){
    const isHealthy=req.body.isHealthy;
    users[0].kidneys.push({
        healthy: isHealthy
    })
    res.json({
        msg:"done"
    })
})
 app.put("/",function(req,res){
    for(let i=0;i<users[0].kidneys.length;i++){
        users[0].kidneys[i].healthy=true;
    }
    res.json({
        msg: "Done"
    })
 })

 app.delete("/",function(req,res){
    const newKidney=[];
    for(let i=0;i<users[0].kidneys.length;i++){
        if(users[0].kidneys[i].healthy){
            newKidney.push({
                healthy: true
            })
        }
    }
    users[0].kidneys=newKidney;
    res.json({
        msg:"done"   
     })
 })

















app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
  });