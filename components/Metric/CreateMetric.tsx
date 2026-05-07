import React, { useState } from 'react'
import Modal from '../common/Modal'
import Input from '../common/Input'
import { Campaign, Channel } from '@/app/generated/prisma/client'
import Select from '../common/Select'
import toast from 'react-hot-toast'
import axios from 'axios'

function CreateMetric({setOpen,open,reload,campaigns,channels}:{open:any,setOpen:any,reload:()=>void,campaigns:Campaign[],channels:Channel[]}) {
    const [date,setDate] = useState("")
    const [spend,setSpend] = useState("")
    const [impressions,setImpressions] = useState("")
    const [clicks,setClicks] = useState("")
    const [conversions,setConversions] = useState("")
    const [views,setViews] = useState("")
    const [channelId,setChannelId] = useState("")
    const [campaignId,setCampaignId] = useState("")

    const [loading,setLoading] = useState(false)

    function reset(){
        setDate("")
        setSpend("")
        setImpressions("")
        setClicks("")
        setConversions("")
        setViews("")
        setCampaignId("")
        setChannelId("")
    }

    async function add(){
        try{
            setLoading(true)
            
            if(date==="") throw new Error("Ingrese una fecha valida.")
            if(spend==="") throw new Error("Ingrese un spend valida.")
            if(impressions==="") throw new Error("Ingrese un valor de impressions valido.")
            if(clicks==="") throw new Error("Ingrese un valor de clicks valido.")
            if(conversions==="") throw new Error("Ingrese un valor de conversions valido.")
            if(views==="") throw new Error("Ingrese un valor de views valido.")
            if(channelId==="") throw new Error("Seleccione un canal.")
            if(campaignId==="") throw new Error("Seleccione una campana.")

            const data = {
                date: date.trim(),
                spend: Number(spend),
                impressions: Number(impressions),
                clicks: Number(clicks),
                conversions: Number(conversions),
                views: Number(views),
                channelId: Number(channelId),
                campaignId: Number(campaignId)
            }

            await axios.post("/api/metrics",data)

            reload()
            reset()
            setLoading(false)
            setOpen(false)
        }catch(e:any){
            setLoading(false)
            if(e.response && e.response.data && e.response.data.message){
                toast.error(e.response.data.message)
            }else{
                toast.error(e.message)
            }
        }
    }

    return (
    <Modal setOpen={setOpen} open={open}>
        <div className='flex flex-col gap-2 max-h-[90vh] overflow-y-scroll'>
            <h1 className='font-bold text-lg'>Crear metrica</h1>
            <Input value={date} setValue={setDate} placeholder={'Fecha'} type={'date'}/>
            <Input value={spend} setValue={setSpend} placeholder={'Spend'} type={'number'}/>
            <Input value={impressions} setValue={setImpressions} placeholder={'Impressions'} type={'number'}/>
            <Input value={clicks} setValue={setClicks} placeholder={'Clicks'} type={'number'}/>
            <Input value={conversions} setValue={setConversions} placeholder={'Conversions'} type={'number'}/>
            <Input value={views} setValue={setViews} placeholder={'Views'} type={'number'}/>
            <Select options={campaigns} value={campaignId} setValue={setCampaignId} placeholder={"Campaign"}/>
            <Select options={channels} value={channelId} setValue={setChannelId} placeholder={"Channel"}/>
            <button disabled={loading} onClick={add} className='bg-purple-700 text-white p-1 rounded-md hover:bg-purple-800 hover:cursor-pointer flex flex-row gap-1 items-center justify-center disabled:opacity-60 disabled:pointer-events-none'>
                Add
            </button>
        </div>
    </Modal>
  )
}

export default CreateMetric
