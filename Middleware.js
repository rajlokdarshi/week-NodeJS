const express= require("express");
const app=express();
function userMiddleWare(req, res, next) {
  const username = req.headers.username;
  const password = req.headers.password;
  if (username != "raj" || password != "asdf") {
    res.status(403).json({
      msg: "user does not exist",
    });
  } else {
    next();
  }
}
function kidneyMiddleWare(req, res, next) {
  const kidneyId = req.query.kidneyId;
  if (kidneyId != 1 && kidneyId != 2) {
    res.status(403).json({
      msg: "Invalid Inputs",
    });
  } else {
    next();
  }
}

app.get("/health-checkup", userMiddleWare, kidneyMiddleWare,
  function (req, res) {
    res.send("your heart is healthy");
  });
app.get("/kidney-checkup",userMiddleWare,kidneyMiddleWare,
  function (req, res) {
    res.send("your kidney is healthy");
  });

app.listen(3000);
