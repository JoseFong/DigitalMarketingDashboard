"use client"
import React, { useState } from 'react'
import Image from "next/image"
import opened from "@/assets/icons8-eye-50.png"
import closed from "@/assets/icons8-closed-eye-50.png"

function Input({value,setValue,placeholder,type}:{value:any,setValue:any,placeholder:string,type:string}) {
    const [focused,setFocused] = useState(false)
    const [show,setShow] = useState(false)
    const [showIcon,setShowIcon] = useState(false)
    

  return (
    <div className='w-full' onMouseEnter={()=>setShowIcon(true)} onMouseLeave={()=>setShowIcon(false)}>
        {type==="password" && (<div className='relative pt-5 w-full'>
            <label className={`absolute pointer-events-none transition-all ${focused && "text-black text-sm -translate-y-full"} ${value!=="" && "text-pink-700 text-sm -translate-y-full"} ${(!focused && value==="") && "text-slate-400 translate-y-0"}`}>{placeholder}</label>
            <input
                type={show ? "text" : "password"}
                onFocus={()=>setFocused(true)}
                onBlur={()=>setFocused(false)}
                className={`outline-none transition-all border-b-2 w-full pr-10 ${focused && "border-b-black" } ${value!=="" && "border-b-pink-700"} ${(!focused && value==="") && "border-b-slate-400"}`}
                value={value}
                onChange={(e)=>setValue(e.target.value)}
            />
            {showIcon && <Image
                src={show ? closed : opened}
                alt="Mostrar Contrasena"
                className='absolute top-4 right-1 w-7 opacity-60 transition-all hover:cursor-pointer hover:opacity-100'
                onClick={()=>setShow(!show)}
            />}    
        </div>)
        }
        {type==="text" && 
            <div className='relative pt-5 w-full'>
                <label className={`absolute pointer-events-none transition-all ${focused && "text-black text-sm -translate-y-full"} ${value!=="" && "text-pink-700 text-sm -translate-y-full"} ${(!focused && value==="") && "text-slate-400 translate-y-0"}`}>{placeholder}</label>
                <input  onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)} className={`outline-none transition-all  border-b-2 w-full ${focused && "border-b-black" } ${value!=="" && "border-b-pink-700"} ${(!focused && value==="") && "border-b-slate-400"}`} value={value} onChange={(e)=>setValue(e.target.value)}/>
            </div>
        }
        {type==="number" && 
            <div className='relative pt-5 w-full'>
                <label className={`absolute pointer-events-none transition-all ${focused && "text-black text-sm -translate-y-full"} ${value!=="" && "text-pink-700 text-sm -translate-y-full"} ${(!focused && value==="") && "text-slate-400 translate-y-0"}`}>{placeholder}</label>
                <input type="number" onFocus={()=>setFocused(true)} onBlur={()=>setFocused(false)} className={`outline-none transition-all  border-b-2 w-full ${focused && "border-b-black" } ${value!=="" && "border-b-pink-700"} ${(!focused && value==="") && "border-b-slate-400"}`} value={value} onChange={(e)=>setValue(e.target.value)}/>
            </div>
        } 
        {type==="date" &&
            <div className='relative pt-5 w-full'>
                <label className={`absolute transition-all -translate-y-full text-sm ${focused && "text-black"} ${value!=="" && "text-pink-700"} ${(!focused && value==="") && "text-slate-400"}`}>{placeholder}</label>
                <input
                    className={`outline-none border-b-2 w-full transition-all ${focused && "border-b-black text-black"} ${value!=="" && "border-b-pink-700 text-black"} ${(value==="" && !focused) && "border-b-slate-400 text-slate-400"}`}
                    type="date"
                    value={value}
                    onChange={(e)=>setValue(e.target.value)}
                    onFocus={()=>setFocused(    true)}
                    onBlur={()=>setFocused(false)}
                />
            </div>
        }
        {type==="time" &&
            <div className='relative pt-5 w-full'>
                <label className={`absolute transition-all -translate-y-full text-sm ${focused && "text-black"} ${value!=="" && "text-pink-700"} ${(!focused && value==="") && "text-slate-400"}`}>{placeholder}</label>
                <input
                    className={`bg-none outline-none border-b-2 w-full transition-all ${focused && "border-b-black text-black"} ${value!=="" && "border-b-pink-700 text-black"} ${(value==="" && !focused) && "border-b-slate-400 text-slate-400"}`}
                    type="time"
                    value={value}
                    onChange={(e)=>setValue(e.target.value)}
                    onFocus={()=>setFocused(    true)}
                    onBlur={()=>setFocused(false)}
                />
            </div>
        }
        
    </div>
    
  )
}

export default Input    
