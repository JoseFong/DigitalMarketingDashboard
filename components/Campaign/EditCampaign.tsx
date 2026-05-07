import React, { useEffect, useState } from 'react'
import Modal from '../common/Modal'
import Input from '../common/Input'
import toast from 'react-hot-toast'
import axios from 'axios'
import { Campaign } from '@/app/generated/prisma/client'

function EditCampaign({open,setOpen,reload,campaign}:{open:any,setOpen:any,reload:()=>void,campaign:Campaign}) {
    const [name,setName] = useState("")
    const [loading,setLoading] = useState(false)

    function reset(){
        setName(campaign.name)
    }

    useEffect(()=>{
        reset()
    },[open])

    async function editCampaign(){
        try{
            setLoading(true)
            if(name.trim()==="") throw new Error("Ingrese el nombre de la campana.")
            
            const data = {
                name: name.trim().toUpperCase()
            }

            await axios.patch("/api/campaigns/"+campaign.id,data)

            toast.success("Campania editada exitosamente.")
            reload()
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
        <div className='flex flex-col gap-2'>
            <h1 className='font-bold text-lg'>Editar Campana</h1>
            <Input value={name} setValue={setName} placeholder={'Nombre'} type={'text'}/>
            <button disabled={loading} onClick={editCampaign} className='bg-purple-700 text-white p-1 rounded-md hover:bg-purple-800 hover:cursor-pointer flex flex-row gap-1 items-center justify-center disabled:opacity-60 disabled:pointer-events-none'>
                Editar
            </button>
            <button disabled={loading} onClick={()=>setOpen(false)} className='px-2 py-1 bg-zinc-300 rounded-md hover:bg-zinc-400 disabled:pointer-events-none disabled:opacity-60'>Cancelar</button>
        </div>
    </Modal>
  )
}

export default EditCampaign
