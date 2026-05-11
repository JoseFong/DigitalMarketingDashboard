import React, { useState } from 'react'
import CreateMetric from './CreateMetric'
import { Campaign, Channel, Metric } from '@/app/generated/prisma/client'
import Image from "next/image"
import DeleteMetric from './DeleteMetric'
import UpdateMetric from './UpdateMetric'
import edit from "@/assets/icons8-edit-30.png"
import trash from "@/assets/icons8-trash-30.png"

function MetricTable({campaigns,channels,metrics,reload}:{campaigns:Campaign[],channels:Channel[],metrics:Metric[],reload:()=>void}) {
    const [cMetricOpen,setCMetricOpen] = useState(false)
        const [dMetricOpen,setDMetricOpen] = useState(false)
        const [selectedMetric,setSelectedMetric] = useState<Metric>()
        const [uMetricOpen,setUMetricOpen] = useState(false)

    function getCampaignName(id:number){
        const campaign:any = campaigns.find((c:Campaign)=>c.id===id)
        if(campaign) return campaign.name
        return "No encontrado"
    }

    function getChannelName(id:number){
        let channel:Channel | undefined = channels.find((c:Channel)=>c.id===id)
        if(channel) return channel.name
        return "No encontrado"
    }

  return (
    <div className='flex flex-col gap-1 items-center'>
        <div className='flex flex-row w-full justify-between mb-5 items-center'>
            <h1 className='font-bold text-2xl'>Metrics</h1>
            <button onClick={()=>setCMetricOpen(true)} className='bg-purple-700 text-white py-1 shadow-md px-4 rounded-md hover:bg-purple-800 hover:cursor-pointer flex flex-row gap-1 items-center justify-center'>
            Create Metric
            </button>
        </div>
        <table className='bg-white w-full rounded-xl shadow-xl'>
            <thead>
                <tr className='text-sm'>
                    <th className='text-start px-2 py-2 bg-zinc-200 rounded-tl-xl'>Date</th>
                    <th className='text-start px-2 py-2 bg-zinc-200'>Spend</th>
                    <th className='text-start px-2 py-2 bg-zinc-200'>Impressions</th>
                    <th className='text-start px-2 py-2 bg-zinc-200'>Clicks</th>
                    <th className='text-start px-2 py-2 bg-zinc-200'>Conversions</th>
                    <th className='text-start px-2 py-2 bg-zinc-200'>Views</th>
                    <th className='text-start px-2 py-2 bg-zinc-200'>Channel</th>
                    <th className='text-start px-2 py-2 bg-zinc-200'>Campaign</th>
                    <th className='text-start px-2 py-2 bg-zinc-200 rounded-tr-xl'>Actions</th>
                </tr>
            </thead>
            <tbody className='text-sm'>
                {metrics.map((m:Metric)=>(
                    <tr className='border-b border-zinc-300' key={m.id}>
                        <td className='p-2'>{m.date}</td>
                        <td className='p-2'>{m.spend}</td>
                        <td className='p-2'>{m.impressions}</td>
                        <td className='p-2'>{m.clicks}</td>
                        <td className='p-2'>{m.conversions}</td>
                        <td className='p-2'>{m.views}</td>
                        <td className='p-2'>{getChannelName(m.channelId)}</td>
                        <td className='p-2'>{getCampaignName(m.campaignId)}</td>
                        <td className='p-2'>
                            <button onClick={()=>{
                                setSelectedMetric(m)
                                setDMetricOpen(true)
                            }} className='opacity-30 hover:opacity-100 cursor-pointer transition-all'>
                                <Image src={trash} alt="Eliminar" className='w-5'/>
                            </button>
                            <button onClick={()=>{
                                setSelectedMetric(m)
                                setUMetricOpen(true)
                            }} className='opacity-30 hover:opacity-100 cursor-pointer transition-all'>
                                <Image src={edit} alt="Editar" className='w-5'/>
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
        <label className='w-full text-start text-sm mt-1'>Results: {metrics.length}</label>
        {selectedMetric && <DeleteMetric open={dMetricOpen} setOpen={setDMetricOpen} metric={selectedMetric} reload={reload}/>}
        {selectedMetric && <UpdateMetric open={uMetricOpen} setOpen={setUMetricOpen} reload={reload} campaigns={campaigns} channels={channels} metric={selectedMetric}/>}
        <CreateMetric open={cMetricOpen} setOpen={setCMetricOpen} reload={reload} campaigns={campaigns} channels={channels}/>
      </div>
  )
}

export default MetricTable
