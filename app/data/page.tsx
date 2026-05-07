"use client"
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Campaign, Channel, Metric } from '../generated/prisma/client'
import NewDataModal from '@/components/NewData/NewDataModal'
import Image from "next/image"
import add from "@/assets/icons8-add-30.png"
import edit from "@/assets/icons8-edit-30.png"
import trash from "@/assets/icons8-trash-30.png"
import AddCampaign from '@/components/Campaign/AddCampaign'
import DeleteCampaign from '@/components/Campaign/DeleteCampaign'
import EditCampaign from '@/components/Campaign/EditCampaign'
import CreateChannel from '@/components/Channel/CreateChannel'
import EditChannel from '@/components/Channel/EditChannel'
import DeleteChannel from '@/components/Channel/DeleteChannel'
import CreateMetric from '@/components/Metric/CreateMetric'
import DeleteMetric from '@/components/Metric/DeleteMetric'
import UpdateMetric from '@/components/Metric/UpdateMetric'

function DataPage() {
    const [channels,setChannels] = useState<Channel[]>([])
    const [campaigns,setCampaigns] = useState([])
    const [metrics,setMetrics] = useState([])

    const [selectedCampaign,setSelectedCampaign] = useState<Campaign>()
    const [selectedChannel,setSelectedChannel] = useState<Channel>()

    const [newInfoModalOpen,setNewInfoModalOpen] = useState(false)
    const [createCampaignModalOpen,setCreateCampaignModalOpen] = useState(false)
    const [delCampOpen,setDelCampOpen] = useState(false)
    const [editCampOpen,setEditCampOpen] = useState(false)

    const [cChanOpen,setCChanOpen] = useState(false)
    const [uChanOpen,setUChanOpen] = useState(false)
    const [dChannel,setDChannel] = useState(false)

    const [cMetricOpen,setCMetricOpen] = useState(false)
    const [dMetricOpen,setDMetricOpen] = useState(false)
    const [selectedMetric,setSelectedMetric] = useState<Metric>()
    const [uMetricOpen,setUMetricOpen] = useState(false)

    const [tab,setTab] = useState("Channels")

    async function getChannels(){
        try{
            const response = await axios.get("/api/channels")
            setChannels(response.data)
        }catch(e:any){
            if(e.response && e.response.data && e.response.data.message){
                toast.error(e.response.data.message)
            }else{
                toast.error(e.message)
            }
        }
    }

    async function getMetrics(){
        try{
            const response = await axios.get("/api/metrics")
            setMetrics(response.data)
        }catch(e:any){
            if(e.response && e.response.data && e.response.data.message){
                toast.error(e.response.data.message)
            }else{
                toast.error(e.message)
            }
        }
    }

    async function getCampaigns(){
        try{
            const response = await axios.get("/api/campaigns")
            setCampaigns(response.data)
        }catch(e:any){
            if(e.response && e.response.data && e.response.data.message){
                toast.error(e.response.data.message)
            }else{
                toast.error(e.message)
            }
        }
    }

    function reload(){
        getChannels()
        getCampaigns()
        getMetrics() 
    }

    useEffect(()=>{
        getChannels()
        getCampaigns()
        getMetrics()
    },[])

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
    <div className='min-h-screen w-screen max-w-screen bg-zinc-100 p-8'>
    <div className='w-full flex items-center justify-center mb-5 text-md'>
        <div className='rounded-3xl shadow-xl py-1 px-5 bg-purple-700 text-white flex flex-row gap-2'>
            <button onClick={()=>setTab("Channels")} className='hover:bg-purple-800 py-1 px-4 rounded-3xl cursor-pointer transition-all'>Channels</button>
            <button onClick={()=>setTab("Campaigns")} className='hover:bg-purple-800 py-1 px-4 rounded-3xl cursor-pointer transition-all'>Campaigns</button>
            <button onClick={()=>setTab("Metrics")} className='hover:bg-purple-800 py-1 px-4 rounded-3xl cursor-pointer transition-all'>Metrics</button>
        </div>
    </div>
    {tab==="Channels" && 
    <div className='flex flex-col gap-1 items-center'>
        <div className='flex flex-row w-full justify-between mb-5 items-center'>
            <h1 className='font-bold text-2xl'>Channels</h1>
            <button onClick={()=>setCChanOpen(true)} className='bg-purple-700 text-white py-1 shadow-md px-4 rounded-md hover:bg-purple-800 hover:cursor-pointer flex flex-row gap-1 items-center justify-center'>
            Create Channel
            </button>
        </div>
        
            <table className='bg-white w-full rounded-xl shadow-xl'>
                <thead>
                    <tr>
                        <th className='text-start px-5 py-2 bg-zinc-200 rounded-tl-xl'>Name</th>
                        <th className='text-start px-5 py-2 bg-zinc-200 rounded-tr-xl'>Actions</th>
                    </tr>
                </thead>
                <tbody className='text-sm'>
                    {channels.map((c:Channel)=>(
                        <tr className='border-b border-zinc-300' key={c.id}>
                            <td className='px-5 py-2'>{c.name}</td>
                            <td className='px-5 py-2'>
                                <button
                                    onClick={()=>{
                                        setSelectedChannel(c)
                                        setDChannel(true) 
                                    }}
                                    className='opacity-30 hover:opacity-100 cursor-pointer transition-all'
                                >
                                    <Image src={trash} alt="Eliminar" className='w-5'/>
                                </button>
                                <button className='opacity-30 hover:opacity-100 cursor-pointer transition-all' onClick={()=>{
                                    setSelectedChannel(c)
                                    setUChanOpen(true)
                                }}> 
                                    <Image src={edit} alt="Editar" className='w-5'/>
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        
      </div>
    }
    {tab==="Campaigns" &&
    <div className='flex flex-col gap-1 items-center'>
        <div className='flex flex-row w-full justify-between mb-5 items-center'>
            <h1 className='font-bold text-2xl'>Campaigns</h1>
            <button onClick={()=>setCreateCampaignModalOpen(true)} className='bg-purple-700 text-white py-1 shadow-md px-4 rounded-md hover:bg-purple-800 hover:cursor-pointer flex flex-row gap-1 items-center justify-center'>
            Create Campaign
            </button>
        </div>
        <table className='bg-white w-full rounded-xl shadow-xl'>
            <thead>
                <tr>
                    <th className='text-start px-5 py-2 bg-zinc-200 rounded-tl-xl'>Nombre</th>
                    <th className='text-start px-5 py-2 bg-zinc-200 rounded-tr-xl'>Acciones</th>
                </tr>
            </thead>
            <tbody className='text-sm'>
                {campaigns.map((c:Campaign)=>(
                    <tr className='border-b border-zinc-300' key={c.id}>
                        <td className='px-5 py-2'>{c.name}</td>
                        <td className='px-5 py-2'>
                            <button onClick={()=>{
                                setSelectedCampaign(c)
                                setDelCampOpen(true)
                            }} className='opacity-30 hover:opacity-100 cursor-pointer transition-all'>
                                <Image src={trash} alt="Eliminar" className='w-5'/>
                            </button>
                            <button onClick={()=>{
                                setSelectedCampaign(c)
                                setEditCampOpen(true)
                            }} className='opacity-30 hover:opacity-100 cursor-pointer transition-all'>
                                <Image src={edit} alt="Editar" className='w-5'/>
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
      </div>
    }
      {tab==="Metrics" &&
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
      </div>
      }
      
      <button onClick={()=>setNewInfoModalOpen(true)} className='bg-purple-700 text-white p-1 rounded-md hover:bg-purple-800 hover:cursor-pointer'>Import .csv file</button>
    <NewDataModal reload={reload} open={newInfoModalOpen} setOpen={setNewInfoModalOpen}/>
    <AddCampaign reload={reload} open={createCampaignModalOpen} setOpen={setCreateCampaignModalOpen}/>
    <CreateChannel open={cChanOpen} setOpen={setCChanOpen} reload={reload}/>
    <CreateMetric open={cMetricOpen} setOpen={setCMetricOpen} reload={reload} campaigns={campaigns} channels={channels}/>
    {selectedCampaign && <DeleteCampaign reload={reload} open={delCampOpen} setOpen={setDelCampOpen} campaign={selectedCampaign}/>}
    {selectedCampaign && <EditCampaign open={editCampOpen} setOpen={setEditCampOpen} reload={reload} campaign={selectedCampaign}/>}
    {selectedChannel && <EditChannel open={uChanOpen} setOpen={setUChanOpen} reload={reload} channel={selectedChannel}/>}
    {selectedChannel && <DeleteChannel open={dChannel} setOpen={setDChannel} channel={selectedChannel} reload={reload}/>}
    {selectedMetric && <DeleteMetric open={dMetricOpen} setOpen={setDMetricOpen} metric={selectedMetric} reload={reload}/>}
    {selectedMetric && <UpdateMetric open={uMetricOpen} setOpen={setUMetricOpen} reload={reload} campaigns={campaigns} channels={channels} metric={selectedMetric}/>}
    </div>
  )
}

export default DataPage
