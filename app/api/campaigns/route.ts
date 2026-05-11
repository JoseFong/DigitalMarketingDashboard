import { createCampaign, getAllCampaigns, getCampaignByName } from "@/controller/campaignController";
import { NextRequest, NextResponse } from "next/server";

export async function GET(){
    try{
        const campaigns= await getAllCampaigns()
        console.log(campaigns)
        return NextResponse.json(campaigns)
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    }
}

export async function POST(req:NextRequest){
    try{
        const data = await req.json()
        
        const campaign = await getCampaignByName(data.name)
        if(campaign) return NextResponse.json({message:"Ya existe una campana con ese nombre."},{status:300})
        
        await createCampaign(data.name)
        return NextResponse.json({status:200})
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    }
}