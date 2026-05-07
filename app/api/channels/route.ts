import { createChannel, getAllChannels } from "@/controller/channelController";
import { NextRequest, NextResponse } from "next/server";

export async function GET(){
    try{
        const channels = await getAllChannels()
        return NextResponse.json(channels)
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    }
}

export async function POST(req:NextRequest){
    try{
        const data = await req.json()
        await createChannel(data.name)
        return NextResponse.json({status:200})
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    }
}