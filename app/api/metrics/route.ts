import { Metric } from "@/app/generated/prisma/client";
import { createCampaign, getCampaignByName } from "@/controller/campaignController";
import { createChannel, getChannelByName } from "@/controller/channelController";
import { createManyMetrics, createMetric, getAllMetrics, updateMetric } from "@/controller/metricController";
import { NextRequest, NextResponse } from "next/server";

export async function GET(){
    try{
        const metrics = await getAllMetrics()
        return NextResponse.json(metrics)
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    }
}

export async function POST(req:NextRequest){
    try{
        const data = await req.json()

        const allMetrics = await getAllMetrics()
        const metric = allMetrics.find((m:Metric)=>m.campaignId===data.campaignId && m.channelId===data.channelId && m.date===data.date)
        if(metric){
            await updateMetric(metric.id,data)
        }else{
            await createMetric(data)
        }
        return NextResponse.json({status:200})
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    }
}