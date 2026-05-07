import React, { useState } from 'react'
import Modal from '../common/Modal'
import Input from '../common/Input'
import toast from 'react-hot-toast'
import axios from 'axios'

function AddCampaign({open,setOpen,reload}:{open:any,setOpen:any,reload:()=>void}) {
    const [name,setName] = useState("")
    const [loading,setLoading] = useState(false)

    async function add(){
        try{
            setLoading(true)
            if(name.trim()==="") throw new Error("Ingrese el nombre del nuevo canal.")
            
            const data = {
                name: name.trim().toUpperCase()
            }

            await axios.post("/api/campaigns",data)

            toast.success("Campania creada exitosamente.")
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
            <h1 className='font-bold text-lg'>Crear Campana</h1>
            <Input value={name} setValue={setName} placeholder={'Nombre'} type={'text'}/>
            <button disabled={loading} onClick={add} className='bg-purple-700 text-white p-1 rounded-md hover:bg-purple-800 hover:cursor-pointer flex flex-row gap-1 items-center justify-center disabled:opacity-60 disabled:pointer-events-none'>
                Add
            </button>
            <button disabled={loading} onClick={()=>setOpen(false)} className='px-2 py-1 bg-zinc-300 rounded-md hover:bg-zinc-400 disabled:pointer-events-none disabled:opacity-60'>Cancelar</button>
        </div>
    </Modal>
  )
}

export default AddCampaign
