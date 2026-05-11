"use client"
import TopSection from '@/components/TopSection'
import React, { useEffect, useState } from 'react'
import { Campaign, Channel, Metric } from './generated/prisma/client'
import axios from 'axios'
import toast from 'react-hot-toast'

function HomePage() {
  const [channels,setChannels] = useState<Channel[]>([])
      const [campaigns,setCampaigns] = useState([])
      const [metrics,setMetrics] = useState([])

      const [channelFilter,setChannelFilter] = useState("") 
          const [campaignFilter,setCampaignFilter] = useState("")
  const [startDate,setStartDate] = useState("")
      const [endDate,setEndDate] = useState("")

  const [channelResults,setChannelResults] = useState<Channel[]>([])
      const [campaignResults,setCampaignResults] = useState([])
      const [metricResults,setMetricResults] = useState([])

  function filterByDate(startDate1:string,endDate1:string){
        setEndDate(endDate1)
        setStartDate(startDate1)
    }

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

    useEffect(()=>{
            getChannels()
            getCampaigns()
            getMetrics()
        },[])

      useEffect(()=>{
        let totalSpend = 0
        metricResults.forEach((m:Metric)=>{
          totalSpend+=m.spend
        })

        
      },[metricResults])
    
  return (
    <>
      <TopSection channels={channels} channelFilter={channelFilter} setChannelFilter={setChannelFilter} campaigns={campaigns} campaignFilter={campaignFilter} setCampaignFilter={setCampaignFilter} filterByDate={filterByDate}/> 
    </>
  )
}

export default HomePage
