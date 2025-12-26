import express from "express";
import { insertData ,deleteData,showData,updateData} from "../controllers/data_controller.js";

const router = express.Router();

router.post("/insertData", insertData);
router.delete("/deleteData/:email", deleteData);
router.put("/updateData/:email",updateData);
router.get("/showData",showData);

export default router;

