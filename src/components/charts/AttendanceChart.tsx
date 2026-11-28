'use client'
import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

export default function AttendanceChart({ data }: { data: { label: string; present: number }[] }) {
  return (
    <div className="h-52">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ left: -24, top: 4 }}>
          <XAxis dataKey="label" tickLine={false} axisLine={false} fontSize={12} />
          <YAxis allowDecimals={false} tickLine={false} axisLine={false} fontSize={12} />
          <Tooltip cursor={{ fill: 'var(--muted)' }} contentStyle={{ borderRadius: 8, fontSize: 12 }} />
          <Bar dataKey="present" radius={[4, 4, 0, 0]}>
            {data.map((_, i) => <Cell key={i} fill={i === data.length - 1 ? 'var(--primary)' : 'var(--chart-1)'} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
