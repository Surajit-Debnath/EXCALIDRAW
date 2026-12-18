import { WebSocketServer } from "ws";
const wss=new WebSocketServer({port:8080});
import jwt, { JwtPayload } from "jsonwebtoken";
import { JWT_SECRET } from "@repo/backend-common/config";
wss.on("connection",function(ws,request){
    const url=request.url;
    if(!url){
        return;
    }
    const queryParams=new URLSearchParams(url.split('?')[1]);
    const token =queryParams.get('token')|| "";
    const decoded=jwt.verify(token,JWT_SECRET);
    if (typeof decoded === "string" ||typeof decoded.userId !== "string")
        {
            ws.close(1008, "Invalid token");
            return;
        }

    const userId = decoded.userId;

    ws.on("message",function message(data){
        ws.send("pong");
    })
})