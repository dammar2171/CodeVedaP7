import db from "../config/db.js";

export const insertData =(req,res)=>{
const {fullname,email,address,number}=req.body;

const sql= "INSERT INTO info_table(fullname,email,address,number) VALUES(?,?,?,?);";

db.query(sql,[fullname,email,address,number],(err,result)=>{
  if(err){
    console.log("INSERTION_ERROR:",err);
    return res.status(500).json({message:"Insertion failed!"});
  }
  return res.status(200).json({message:"data inserted sucessfully"});
})
} 

export const deleteData=(req,res)=>{
  const {email} = req.params;
  const sql = "DELETE FROM info_table WHERE email=?";
  db.query(sql,[email],(err,result)=>{
    if(err){
      console.log("DELETION_ERROR:",err);
      return res.status(500).json({message:"Deletion problem"});
    }
    return res.status(200).json({message:"Deleted sucessfully"});
  })
}

export const showData=(req,res)=>{
  const sql="SELECT * FROM info_table;";
  db.query(sql,(err,result)=>{
    if(err){
      console.log("FETCHING_ERROR:",err);
      return res.status(500).json({message:"fetching error"});
    }
    return res.status(200).json(
      {
        message:"data fetched successfully",
        data:result
      },
    );
  })
}

export const updateData=(req,res)=>{
  const {email}=req.params;
  const {fullname,address,number}=req.body;

  const sql = "UPDATE info_table SET fullname=?, address=?, number=? where email=?";
  db.query(sql,[fullname,address,number,email],(err,result)=>{
    if(err){
      console.log("UPDATION_ERROR:",err);
      return res.status(500).json({message:"problem in upadtion!"});
    }
    return res.status(200).json({message:"data updated sucessfully"});
  })
}