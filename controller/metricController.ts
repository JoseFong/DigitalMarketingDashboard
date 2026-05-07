import prisma from "@/lib/prisma";

export async function getAllMetrics(){
    return await prisma.metric.findMany()
}

export async function createManyMetrics(data:any[]){
    await prisma.metric.createMany({
        data: data
    })
}

export async function updateMetric(id:number,data:any){
    await prisma.metric.update({
        where: {
            id: id
        },
        data: data
    })
}

export async function createMetric(data:any){
    return await prisma.metric.create({
        data: data
    })
}

export async function deleteMetric(id:number){
    await prisma.metric.delete({
        where: {
            id:id
        }
    })
}