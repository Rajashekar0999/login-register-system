const express=require("express");
const cors=require("cors");
const bodyParser=require("body-parser");
const db=require("./db")

const app=express()

app.use(cors());

app.use(bodyParser.json())

app.post("/register", (req, res) => {

  const { name, email, password } = req.body;

  const sql = "INSERT INTO users (name,email,password) VALUES (?,?,?)";

  db.query(sql, [name, email, password], (err, result) => {

    if (err) {
      res.send(err);
    } else {
      res.send("User Registered Successfully");
    }

  });

});


// Login API
app.post("/login", (req, res) => {

  const { email, password } = req.body;

  const sql = "SELECT * FROM users WHERE email=? AND password=?";

  db.query(sql, [email, password], (err, result) => {

    if (err) {
      res.send(err);
    }

    if (result.length > 0) {
      res.send("Login Success");
    } else {
      res.send("Invalid Credentials");
    }

  });

});


app.listen(5000, () => {
  console.log("Server running on port 5000");
});