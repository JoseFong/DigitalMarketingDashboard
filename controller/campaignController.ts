import prisma from "@/lib/prisma";

export async function getAllCampaigns() {
    return await prisma.campaign.findMany()
}

export async function getCampaignByName(name:string){
    return await prisma.campaign.findFirst({
        where:{
            name:name
        }
    })
}

export async function createCampaign(name:string){
    return await prisma.campaign.create({
        data: {
            name: name
        }
    })
}

export async function deleteCampaign(id:number){
    await prisma.campaign.delete({
        where:{
            id: id
        }
    })
}

export async function updateCampaign(id:number,data:any){
    await prisma.campaign.update({
        where:{
            id: id
        },
        data: data
    })
}