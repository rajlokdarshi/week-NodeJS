const express = require("express");
const app = express();
const port=3000

var users=[
    {
        "name": "John",
        Kidneys:[
           {
            "healthy": false
           }
        ]
    }
]




app.get("/",function(req,res)
{
    const johnKidney=users[0].Kidneys;
    const totalKidney=johnKidney.length;
    let healthyKidney=0;
    for (let i=0;i<totalKidney;i++){
        if(johnKidney[i].healthy){
            healthyKidney=totalKidney+1
        }
           }
           const unhealthyKidney=totalKidney-healthyKidney;
           res.json({
            totalKidney,
            unhealthyKidney,
            healthyKidney

           })

})
app.use(express.json());
app.post("/",function(req,res){

        const isHealthy=req.body.isHealthy;
        users[0].Kidneys.push({
            healthy: isHealthy
        })
        res.json({
            msg:"Done"
        })
})






app.listen(port, () => {
    console.log(`Example app listening on port ${port}`);
  });
