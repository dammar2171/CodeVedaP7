import mysql from "mysql2";
import dotenv from "dotenv";

dotenv.config();

const db=mysql.createConnection({
  host:process.env.DB_HOST,
  user:process.env.DB_USERNAME,
  password:process.env.DB_PASSWORD,
  database:process.env.DB_NAME,
  port:process.env.XAMMPP_PORT,
});

db.connect((err)=>{
  if(err){
    console.log("DATABASE_CONNECTION_ERROR:",err);
  }else{
     console.log("Database connected sucessfully");
  }
})

export default db;