import { deleteChannel, updateChannel } from "@/controller/channelController";
import { NextRequest, NextResponse } from "next/server";

export async function PATCH(req:NextRequest,{params}:{params:any}){
    try{
        const {id} = await params
        const idNum = parseInt(id)
        const data = await req.json()

        await updateChannel(idNum,data)
        return NextResponse.json({status:200})
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    }
}

export async function DELETE(req:NextRequest,{params}:{params:any}){
    try{
        console.log("entraste")
        const {id} = await params
        const idNum = parseInt(id)

        console.log(idNum)
        
        await deleteChannel(idNum)
        return NextResponse.json({status:200})
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    }
}