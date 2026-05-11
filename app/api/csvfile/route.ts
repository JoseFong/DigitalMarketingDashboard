import { Metric } from "@/app/generated/prisma/client"
import { createCampaign, getCampaignByName } from "@/controller/campaignController"
import { createChannel, getChannelByName } from "@/controller/channelController"
import { createManyMetrics, getAllMetrics, updateMetric } from "@/controller/metricController"
import { NextRequest, NextResponse } from "next/server"

export async function POST(req:NextRequest){
    try{
        const data = await req.formData()

        const allMetrics = await getAllMetrics()
        
        console.log(allMetrics)

        const file = data.get("file") as File
        const text = await file.text()
        let lines = text.split(/\r?\n/)

        let metrics:any[] = []
        for(let i=0;i<lines.length;i++){
            let l = lines[i]
            if(i!==0 && l.trim()!==""){
                let parts = l.split(",")
                if(parts.length!==8) return NextResponse.json({message:"Su archivo .csv tiene la estructura equivocada."},{status:300})
                const channelName = parts[6].trim().toUpperCase()
                let channel = await getChannelByName(channelName)
                if(!channel) channel = await createChannel(channelName)
                const campaignName = parts[7].trim().toUpperCase()
                let campaign = await getCampaignByName(campaignName)
                if(!campaign) campaign = await createCampaign(campaignName)
                const metric = allMetrics.find((m:Metric)=>m.campaignId===campaign.id && m.channelId===channel.id && m.date===parts[0].trim())
                if(metric){
                    console.log("ES IGUAL")
                    const dataToEdit = {date:parts[0],spend:parseFloat(parts[1]),impressions:parseInt(parts[2]),clicks:parseInt(parts[3]),views:parseInt(parts[4]),conversions:parseInt(parts[5]),channelId:channel.id,campaignId:campaign.id}
                    await updateMetric(metric.id,dataToEdit)
                }else{
                    metrics.push({date:parts[0],spend:parseFloat(parts[1]),impressions:parseInt(parts[2]),clicks:parseInt(parts[3]),views:parseInt(parts[4]),conversions:parseInt(parts[5]),channelId:channel.id,campaignId:campaign.id})
                }
            }
        }

        await createManyMetrics(metrics)

        return NextResponse.json({status:200})
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    }
}