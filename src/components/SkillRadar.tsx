'use client'

import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, Tooltip } from 'recharts'
import type { SkillScore } from '@/lib/types'
import { useTheme } from '@/context/theme'

interface Props {
  skillScores: SkillScore[]
}

export function SkillRadar({ skillScores }: Props) {
  const { theme } = useTheme()
  const isDark = theme === 'dark'

  const data = skillScores.map(s => ({
    category: s.category.replace(' & ', ' &\n').replace('/ ', '/\n'),
    score: s.score,
    fullMark: 10,
  }))

  const textColor = isDark ? '#94A3B8' : '#475569'
  const gridColor = isDark ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.08)'

  return (
    <ResponsiveContainer width="100%" height={260}>
      <RadarChart data={data} margin={{ top: 10, right: 20, bottom: 10, left: 20 }}>
        <PolarGrid stroke={gridColor} />
        <PolarAngleAxis
          dataKey="category"
          tick={{ fill: textColor, fontSize: 10, fontFamily: 'Inter, sans-serif' }}
        />
        <Radar
          name="Score"
          dataKey="score"
          stroke="#8B5CF6"
          fill="#8B5CF6"
          fillOpacity={0.2}
          strokeWidth={2}
        />
        <Tooltip
          contentStyle={{
            background: isDark ? '#12121E' : '#FFFFFF',
            border: `1px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)'}`,
            borderRadius: '8px',
            color: isDark ? '#E2E8F0' : '#0F172A',
            fontSize: '12px',
          }}
          formatter={(value: number) => [`${value}/10`, 'Score']}
        />
      </RadarChart>
    </ResponsiveContainer>
  )
}
