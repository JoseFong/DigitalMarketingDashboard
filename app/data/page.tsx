"use client"
import axios from 'axios'
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Campaign, Channel, Metric } from '../generated/prisma/client'
import NewDataModal from '@/components/NewData/NewDataModal'
import ChannelTable from '@/components/Channel/ChannelTable'
import MetricTable from '@/components/Metric/MetricTable'
import CampaignTable from '@/components/Campaign/CampaignTable'
import TopSection from '@/components/TopSection'

function DataPage() {
    const [channels,setChannels] = useState<Channel[]>([])
    const [campaigns,setCampaigns] = useState([])
    const [metrics,setMetrics] = useState([])
    const [newInfoModalOpen,setNewInfoModalOpen] = useState(false)
    const [tab,setTab] = useState("Channels")

    const [channelResults,setChannelResults] = useState<Channel[]>([])
    const [campaignResults,setCampaignResults] = useState([])
    const [metricResults,setMetricResults] = useState([])

    const [channelFilter,setChannelFilter] = useState("") 
    const [campaignFilter,setCampaignFilter] = useState("")

    const [startDate,setStartDate] = useState("")
    const [endDate,setEndDate] = useState("")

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

    function filterByDate(startDate1:string,endDate1:string){
        setEndDate(endDate1)
        setStartDate(startDate1)
    }

    useEffect(()=>{
        if(channels && campaigns && metrics){
            filter()
        }
    },[channels,campaigns,metrics])

    useEffect(()=>{
        filter()
    },[channelFilter,campaignFilter,startDate,endDate])

    function filter(){
        let metricsAux = [...metrics]
        let campaignsAux = [...campaigns]
        let channelsAux = [...channels]

        if(channelFilter.trim()!==""){
            metricsAux = metricsAux.filter((m:Metric)=>m.channelId===Number(channelFilter))
            channelsAux =  channelsAux.filter((c:Channel)=>c.id===Number(channelFilter))
        }

        if(campaignFilter!==""){
            metricsAux = metricsAux.filter((m:Metric)=>m.campaignId===Number(campaignFilter))
            campaignsAux = campaignsAux.filter((c:Campaign)=>c.id===Number(campaignFilter))
        }

        if(endDate==="" && startDate!==""){
            metricsAux = metricsAux.filter((m:Metric)=>m.date===startDate)
        }

        if(startDate!=="clear" && startDate!=="" && endDate!==""){
            metricsAux = metricsAux.filter((m:Metric)=>m.date>=startDate && m.date<=endDate)
        }

        setChannelResults([...channelsAux])
        setMetricResults([...metricsAux])
        setCampaignResults([...campaignsAux])
    }

  return (
    <>
        <TopSection channels={channels} channelFilter={channelFilter} setChannelFilter={setChannelFilter} campaigns={campaigns} campaignFilter={campaignFilter} setCampaignFilter={setCampaignFilter} filterByDate={filterByDate }/>
        <div className='min-h-screen w-full bg-zinc-100 p-8'>
            <div className='w-full flex items-center justify-center mb-5 text-md'>
                <div className='rounded-3xl shadow-xl py-1 px-5 bg-purple-700 text-white flex flex-row gap-2'>
                    <button onClick={()=>setTab("Channels")} className='hover:bg-purple-800 py-1 px-4 rounded-3xl cursor-pointer transition-all'>Channels</button>
                    <button onClick={()=>setTab("Campaigns")} className='hover:bg-purple-800 py-1 px-4 rounded-3xl cursor-pointer transition-all'>Campaigns</button>
                    <button onClick={()=>setTab("Metrics")} className='hover:bg-purple-800 py-1 px-4 rounded-3xl cursor-pointer transition-all'>Metrics</button>
                </div>
            </div>
            {tab==="Channels" && 
                <ChannelTable channels={channelResults} reload={reload}/>
            }
            {tab==="Campaigns" &&
                <CampaignTable campaigns={campaignResults} reload={reload}/>
            }
            {tab==="Metrics" &&
                <MetricTable campaigns={campaignResults} channels={channelResults} metrics={metricResults} reload={reload}/>
            }
            
            <button onClick={()=>setNewInfoModalOpen(true)} className='bg-purple-700 text-white p-1 rounded-md hover:bg-purple-800 hover:cursor-pointer'>Import .csv file</button>
            <NewDataModal reload={reload} open={newInfoModalOpen} setOpen={setNewInfoModalOpen}/>
        </div>
    </>
  )
}

export default DataPage
