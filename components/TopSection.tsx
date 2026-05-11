import { Campaign, Channel } from '@/app/generated/prisma/client'
import React from 'react'
import DateSelector from './DateSelector'

function TopSection({channels,channelFilter,setChannelFilter,campaigns,campaignFilter,setCampaignFilter,filterByDate}:{channels:Channel[],channelFilter:any,setChannelFilter:any,campaigns:any,campaignFilter:any,setCampaignFilter:any,filterByDate:(startDate:string,endDate:string)=>void}) {
  return (
    <div className='p-3 bg-purple-700 text-white shadow-xl flex text-sm items-center justify-around'>
        <div className='border-2 border-white py-1 px-3 rounded-2xl'>
            <select value={channelFilter} onChange={(e)=>setChannelFilter(e.target.value)} className='outline-none'>
                <option className='text-black' key={""} value={""}>{channelFilter!=="" ? "Clear" : "Channel"}</option>
                {channels.map((c:Channel)=>(
                    <option key={c.id} className="text-black " value={c.id}>{c.name}</option>
                ))}
            </select>
        </div>
        <div className='border-2 border-white py-1 px-3 rounded-2xl'>
            <select value={campaignFilter} onChange={(e)=>setCampaignFilter(e.target.value)} className='outline-none'>
                <option className='text-black' key={""} value={""}>{campaignFilter!=="" ? "Clear" : "Campaign"}</option>
                {campaigns.map((c:Campaign)=>(
                    <option key={c.id} className="text-black " value={c.id}>{c.name}</option>
                ))}
            </select>
        </div>
        <DateSelector filterByDate={filterByDate}/>
    </div>
  )
}

export default TopSection
