import express, { json } from "express";
import {connectDB} from "../database/mongo.js";
import { getquestionpaper } from "../src/createQuestions.js";
import cors from "cors";
let app=express();

app.use(cors({
    origin: 'http://localhost:4000'
}));

const PORT = 5001;
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});

app.use('/api/questions', async (req, res) => {
  let data=await getquestionpaper();
  data=JSON.stringify(data);
  console.log("data is ",data);
  res.send(data);
  console.log("sent");
})