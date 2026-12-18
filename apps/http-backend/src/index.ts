import express from "express";
import jwt from "jsonwebtoken";
import {db} from "@repo/db";
import { JWT_SECRET } from "@repo/backend-common/config";
import { middleware } from "./middleware";
const app=express();
app.listen(3001);
app.get("/",(req,res)=>{
    res.json("hello http");
})
app.post("/signup",async(req,res)=>{
  res.json({
    userId:"123"
  })
})
app.post("/sigin",async(req,res)=>{
  const userId=1;
  const token=jwt.sign({userId},JWT_SECRET);
  res.json({
    token
  })
})
app.post("/room",middleware,(req,res)=>{
   res.json({
    roomId:"123"
   })
})