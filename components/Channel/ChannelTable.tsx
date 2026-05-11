import React, { useState } from 'react'
import CreateChannel from './CreateChannel'
import { Channel } from '@/app/generated/prisma/client'
import Image from "next/image"
import edit from "@/assets/icons8-edit-30.png"
import trash from "@/assets/icons8-trash-30.png"
import EditChannel from './EditChannel'
import DeleteChannel from './DeleteChannel'

function ChannelTable({channels,reload}:{channels:Channel[],reload:()=>void}) {
    const [cChanOpen,setCChanOpen] = useState(false)
        const [uChanOpen,setUChanOpen] = useState(false)
        const [dChannel,setDChannel] = useState(false)

        const [selectedChannel,setSelectedChannel] = useState<Channel>()

  return (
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
            <CreateChannel open={cChanOpen} setOpen={setCChanOpen} reload={reload}/>
            {selectedChannel && <EditChannel open={uChanOpen} setOpen={setUChanOpen} reload={reload} channel={selectedChannel}/>}
            {selectedChannel && <DeleteChannel open={dChannel} setOpen={setDChannel} channel={selectedChannel} reload={reload}/>}
      </div>
  )
}

export default ChannelTable
