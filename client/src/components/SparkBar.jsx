import React from 'react'
import { ResponsiveContainer, BarChart, Bar } from 'recharts'
export default function SparkBar(){const data=Array.from({length:22}).map(()=>({v:60+Math.round(Math.random()*60)}));return <div className="h-16"><ResponsiveContainer width="100%" height="100%"><BarChart data={data}><Bar dataKey="v"/></BarChart></ResponsiveContainer></div>}