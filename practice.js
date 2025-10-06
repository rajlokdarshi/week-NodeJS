const express = require("express")
const app= express();
const port=8081;
var users=[
    {
        "name": "John",
        Kidneys:[
            {
                healthy : false
            }
        ]
    }
]
app.get("/",function(req,res){
    const johnKidney=users[0].Kidneys
    let numberOfHealthyKidneys=0
    const numberOfkidneys=johnKidney.length;
    for(let i=0;i<numberOfkidneys;i++){
        if(johnKidney[i].healthy){
            numberOfHealthyKidneys=numberOfHealthyKidneys+1
        }
    }
    const numberOfUnhealthyKidneys=numberOfkidneys-numberOfHealthyKidneys
    res.json({
        numberOfkidneys,
        numberOfHealthyKidneys,
        numberOfUnhealthyKidneys
    })

})

apxp.use(express.json());
app.post("/",function(req,res){
    const isHealthy=req.body.isHealthy;
    users[0].Kidneys.push({
        healthy: isHealthy
    })
    res.json({
        msg:"done"
    })
})




















app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
  });