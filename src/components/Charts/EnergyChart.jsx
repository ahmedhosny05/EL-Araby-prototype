import React from 'react'
import { ResponsiveContainer, AreaChart, Area, XAxis, Tooltip, CartesianGrid, Line } from 'recharts'
import { energySeries } from '../../mock/data'

export default function EnergyChart(){
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={energySeries} margin={{ top: 10, right: 18, left: 0, bottom: 0 }}>
        <defs>
          <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#D7263D" stopOpacity={0.8}/>
            <stop offset="95%" stopColor="#D7263D" stopOpacity={0}/>
          </linearGradient>
          <linearGradient id="colorPeak" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.45}/>
            <stop offset="95%" stopColor="#F59E0B" stopOpacity={0}/>
          </linearGradient>
        </defs>
        <CartesianGrid stroke="rgba(255,255,255,0.07)" vertical={false} />
        <XAxis dataKey="name" stroke="#9CA3AF" tickLine={false} axisLine={false} />
        <Tooltip
          contentStyle={{
            background: 'rgba(15, 23, 42, 0.96)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '14px',
            color: '#fff'
          }}
          labelStyle={{ color: '#CBD5E1' }}
        />
        <Area type="monotone" dataKey="usage" stroke="#D7263D" fillOpacity={1} fill="url(#colorUv)" />
        <Line type="monotone" dataKey="peak" stroke="#F59E0B" strokeWidth={2} dot={false} />
      </AreaChart>
    </ResponsiveContainer>
  )
}
