import { deleteCampaign, updateCampaign } from "@/controller/campaignController"
import { NextRequest, NextResponse } from "next/server"

export async function DELETE(req:NextRequest,{params}:{params:any}){
    try{
        const {id} = await params;
        
        const idnum = parseInt(id)

        await deleteCampaign(idnum)

        return NextResponse.json({status:200})
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    }
}

export async function PATCH(req:NextRequest,{params}:{params:any}){
    try{
        const {id} = await params;
        const idnum = parseInt(id)

        const data = await req.json()

        await updateCampaign(idnum,data)

        return NextResponse.json({status:200})
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    }
}