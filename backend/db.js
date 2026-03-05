const mysql=require("mysql2");

const db=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"Rajashekar09@#",
    database:"userdb"
})

db.connect((err)=>{
    if(err){
        console.log("Database connection failed");
    }else{
        console.log("Connected to MySQL");
    }
})

module.exports=db
