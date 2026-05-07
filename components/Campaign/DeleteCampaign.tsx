import React, { useState } from 'react'
import Modal from '../common/Modal'
import { Campaign } from '@/app/generated/prisma/client'
import toast from 'react-hot-toast'
import axios from 'axios'

function DeleteCampaign({open,setOpen,campaign,reload}:{open:any,setOpen:any,campaign:Campaign,reload:()=>void}) {
    const [loading,setLoading] = useState(false)

  async function deleteCampaign(){
    try{
        setLoading(true)
        await axios.delete("/api/campaigns/"+campaign.id)
        setLoading(false)
        reload()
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
        <div className='flex flex-col gap-1'>
            <h1 className='font-bold text-lg'>Esta seguro que desea eliminar la campania '{campaign.name}'?</h1>
            <p className='text-red-600'>Esta accion es permanente!</p>
            <div className='flex flex-row gap-2 justify-end'>
                <button onClick={deleteCampaign} disabled={loading} className='px-2 py-1 bg-red-600 text-white rounded-md hover:bg-red-700 disabled:pointer-events-none disabled:opacity-60'>Eliminar</button>
                <button disabled={loading} onClick={()=>setOpen(false)} className='px-2 py-1 bg-zinc-300 rounded-md hover:bg-zinc-400 disabled:pointer-events-none disabled:opacity-60'>Cancelar</button>
            </div>
        </div>
    </Modal>
  )
}

export default DeleteCampaign
