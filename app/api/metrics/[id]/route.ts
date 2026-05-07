import { deleteMetric, updateMetric } from "@/controller/metricController";
import { NextRequest, NextResponse } from "next/server";

export async function DELETE(req:NextRequest,{params}:{params:any}){
    try{
        const {id} = await params
        const idNum = Number(id)

        await deleteMetric(idNum)
        return NextResponse.json({status:200})
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    }
}

export async function PATCH(req:NextRequest,{params}:{params:any}){
    try{
        const {id} = await params
        const idNum = Number(id)

        const data = await req.json()

        await updateMetric(idNum,data)
        return NextResponse.json({status:200})
    }catch(e:any){
        return NextResponse.json({message:e.message},{status:500})
    }
}