const express = require("express");



const bodyParser= require("body-parser");
const app = express();
const port = 3000;
//middleware
app.use(bodyParser.json());
app.get("/a", function (req, res) {
  console.log(req.body);
 if(req.headers["authorization"] == 123){
    res.json({
        message: "got you",
        a:"c"
       
      });
 }else{
    res.json({
        message: "Authorisation error"
       
       
      });
 }
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
