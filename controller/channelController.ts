import prisma from "@/lib/prisma";

export async function getAllChannels(){
    const channels = await prisma.channel.findMany()
    console.log(channels)
    return channels
}

export async function getChannelByName(name:string){
    return await prisma.channel.findFirst({
        where: {
            name: name
        }
    })
}

export async function createChannel(name:string){
    return await prisma.channel.create({
        data: {
            name:name
        }
    })
}

export async function updateChannel(id:number,data:any){
    return await prisma.channel.update({
        where: {
            id:id
        },
        data: data
    })
}

export async function deleteChannel(id:number){
    await prisma.channel.delete({
        where: {
            id: id
        }
    })
}