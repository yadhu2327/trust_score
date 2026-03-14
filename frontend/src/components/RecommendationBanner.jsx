import { CheckCircle } from 'lucide-react'
import GlassCard from './GlassCard'

/**
 * RecommendationBanner – Highlights the best performing source.
 * Compares interpretations to find the source with the highest trust score.
 */
export default function RecommendationBanner({ interpretations }) {
    if (!interpretations || Object.keys(interpretations).length === 0) return null

    // Find the best source based on smoothed_score (or final_score)
    const bestSource = Object.entries(interpretations).reduce((acc, [id, data]) => {
        const score = data.smoothed_score ?? data.final_score ?? 0
        if (!acc || score > (acc.data.smoothed_score ?? acc.data.final_score ?? 0)) {
            return { id, data }
        }
        return acc
    }, null)

    if (!bestSource) return null

    const { id, data } = bestSource
    const score = data.smoothed_score ?? data.final_score ?? 0
    const scorePercent = (score * 100).toFixed(0)
    
    // Formatting label
    const sourceLabel = id.replace('_', ' ')
    
    return (
        <GlassCard className="!p-4 border-2 animate-fade-in mb-6" style={{ borderColor: 'var(--trusted-green)', background: 'rgba(63, 185, 80, 0.05)' }}>
            <div className="flex items-center justify-between flex-wrap gap-4">
                <div className="flex items-center gap-3">
                    <div className="bg-[var(--trusted-green)] p-1.5 rounded-full">
                        <CheckCircle size={20} className="text-white" />
                    </div>
                    <div>
                        <p className="text-sm font-bold text-[var(--text-main)]">
                            System Recommended Source
                        </p>
                        <p className="text-lg font-extrabold text-[var(--trusted-green)]">
                            {sourceLabel}
                        </p>
                    </div>
                </div>

                <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                    <div className="flex flex-col">
                        <span className="text-[10px] uppercase tracking-wider text-[var(--text-dim)] font-semibold">Trust Score</span>
                        <span className="text-[var(--trusted-green)] font-bold">{scorePercent}%</span>
                    </div>
                    
                    {data.reliability_status && (
                        <div className="flex flex-col">
                            <span className="text-[10px] uppercase tracking-wider text-[var(--text-dim)] font-semibold">Reliability</span>
                            <span className="text-[var(--text-main)] font-bold">{data.reliability_status}</span>
                        </div>
                    )}
                    
                    {data.trend && (
                        <div className="flex flex-col">
                            <span className="text-[10px] uppercase tracking-wider text-[var(--text-dim)] font-semibold">Trend</span>
                            <span className="text-[var(--text-main)] font-bold capitalize">
                                {data.trend === 'improving' ? '📈 ' : data.trend === 'degrading' ? '📉 ' : '➡️ '}
                                {data.trend}
                            </span>
                        </div>
                    )}
                </div>
            </div>
        </GlassCard>
    )
}
