"use client"
import React, { useState } from 'react'

function Select({options,value,setValue,placeholder}:{options:any,value:any,setValue:any,placeholder:any}) {
  const [focused,setFocused] = useState(false)
  
    return (
    <div className='relative w-full'>
        <label className={`absolute pointer-events-none transition-all top-4 ${focused && "text-black text-sm -translate-y-full"} ${value!==null && "text-pink-700 text-sm -translate-y-full"} ${(!focused && value==="") && "text-slate-400 translate-y-0"}`}>{placeholder}</label>
        <select
            onFocus={()=>setFocused(true)}
            onBlur={()=>setFocused(false)}
            className={`pt-5 outline-none border-b-2 w-full ${focused && "border-b-black"} ${value!==null && "border-b-pink-700"} ${(!focused && value==="") && "border-b-slate-400"}`}
            value={value}
            onChange={(e)=>setValue(e.target.value)}
        >
            <option value=""></option>
            {options.map((q:any)=>(
                <option value={q.id} key={q.id}>{q.name}</option>
            ))}
        </select>
    </div>
  )
}

export default Select
