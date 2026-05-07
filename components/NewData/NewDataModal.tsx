import React, { useEffect, useRef, useState } from 'react'
import Modal from '../common/Modal'
import toast from 'react-hot-toast'
import axios from 'axios'

function NewDataModal({open,setOpen,reload}:{open:any,setOpen:any,reload:()=>void}) {
  const fileRef = useRef<any>(null)  
  const [file,setFile] = useState<any>(null)
  const [loading,setLoading] = useState(false)

  function handleFileChange(e:any){
    const file = e.target.files?.[0] || null
    setFile(file)
    e.target.value=""
  }

  useEffect(()=>{
    setFile(null)
  },[open])



  async function accept(){
    try{
      setLoading(true)
      if(file.name.slice(-4)!==".csv") throw new Error("Solo se permiten archivos .csv")
      
      const formData = new FormData()
      formData.append("file",file)

      await axios.post("/api/csvfile",formData)

      reload()
      setLoading(false)
      setOpen(false)
      toast.success("Informacion agregada correctamente.")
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
        <h1 className='font-bold text-lg'>Subir archivo</h1>
        <button onClick={()=>fileRef.current?.click()} className='bg-purple-700 text-white hover:bg-purple-800 hover:cursor-pointer p-1 rounded-md'>Subir archivo</button>
        <label>{!file ? "Ningun archivo seleccionado." : file.name}</label>
        <input onChange={handleFileChange} ref={fileRef} type="file" className='hidden'/>
        <button onClick={accept} disabled={!file || loading} className={`bg-purple-700 text-white p-1 rounded-md hover:bg-purple-800 hover:cursor-pointer disabled:opacity-60 disabled:pointer-events-none`}>Aceptar</button>
      </div>
    </Modal>
  )
}

export default NewDataModal
