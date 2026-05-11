import React, { useState } from 'react'
import AddCampaign from './AddCampaign'
import { Campaign } from '@/app/generated/prisma/client'
import DeleteCampaign from './DeleteCampaign'
import EditCampaign from './EditCampaign'
import Image from "next/image"
import edit from "@/assets/icons8-edit-30.png"
import trash from "@/assets/icons8-trash-30.png"

function CampaignTable({campaigns,reload}:{campaigns:Campaign[],reload:()=>void}) {
    const [createCampaignModalOpen,setCreateCampaignModalOpen] = useState(false)
        const [delCampOpen,setDelCampOpen] = useState(false)
        const [editCampOpen,setEditCampOpen] = useState(false)

        const [selectedCampaign,setSelectedCampaign] = useState<Campaign>()

  return (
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
        <AddCampaign reload={reload} open={createCampaignModalOpen} setOpen={setCreateCampaignModalOpen}/>
        {selectedCampaign && <DeleteCampaign reload={reload} open={delCampOpen} setOpen={setDelCampOpen} campaign={selectedCampaign}/>}
        {selectedCampaign && <EditCampaign open={editCampOpen} setOpen={setEditCampOpen} reload={reload} campaign={selectedCampaign}/>}
      </div>
  )
}

export default CampaignTable
