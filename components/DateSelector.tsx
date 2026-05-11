import React, { useEffect, useRef, useState } from 'react'
import Input from './common/Input'
import toast from 'react-hot-toast'

function DateSelector({filterByDate}:{filterByDate:(startDate:string,endDate:string)=>void}) {
    const [shown,setShown] = useState(false)
    const [startDate,setStartDate] = useState("")
    const [endDate,setEndDate] = useState("")

    const containerRef = useRef<HTMLDivElement>(null)

    useEffect(()=>{
        function handleClickOutside(e:MouseEvent){
            if(containerRef.current && !containerRef.current.contains(e.target as Node)){
                setShown(false)
            }
        }

        document.addEventListener("mousedown",handleClickOutside)

        return()=>{
            document.removeEventListener("mousedown",handleClickOutside)
        }
    },[])

    function apply(){
        try{
            if(startDate==="") throw new Error("Insert a date to filter by")

            if(startDate!=="" && endDate!=="" && endDate<startDate) throw new Error("Select a valid date range")

            filterByDate(startDate,endDate)
        }catch(e:any){
            toast.error(e.message)
        }
    }

    function clear(){
        filterByDate("clear","clear")
        setStartDate("")
        setEndDate("")
    }

  return (
    <div className='relative' ref={containerRef}>
        <div onClick={()=>setShown(true)} className='border-2 border-white px-3 py-1 rounded-2xl hover:cursor-pointer hover:bg-purple-800'>Date</div>
        {shown &&
            <div className='bg-white shadow-xl rounded-xl p-3 text-black absolute right-0 top-full flex flex-col gap-2 translate-y-1'>
                <Input value={startDate} setValue={setStartDate} placeholder={"Start"} type={'date'}/>
                <Input value={endDate} setValue={setEndDate} placeholder={"End"} type={'date'}/>
                <button onClick={apply} className='bg-purple-700 p-1 text-white rounded-md hover:cursor-pointer hover:bg-purple-800'>Apply</button>
                <button onClick={clear} className='bg-zinc-300 p-1 rounded-md hover:cursor-pointer hover:bg-zinc-400'>Clear</button>
                
            </div>
        }
    </div>
  )
}

export default DateSelector
