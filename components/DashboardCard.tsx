import Link from 'next/link'

interface DashboardCardProps {
  title: string
  count: number
  icon: string
  href: string
  color: 'blue' | 'amber' | 'emerald' | 'purple'
}

const colorMap = {
  blue: {
    bg: 'bg-blue-50',
    text: 'text-blue-700',
    accent: 'bg-blue-100',
    border: 'border-blue-100',
  },
  amber: {
    bg: 'bg-amber-50',
    text: 'text-amber-700',
    accent: 'bg-amber-100',
    border: 'border-amber-100',
  },
  emerald: {
    bg: 'bg-emerald-50',
    text: 'text-emerald-700',
    accent: 'bg-emerald-100',
    border: 'border-emerald-100',
  },
  purple: {
    bg: 'bg-purple-50',
    text: 'text-purple-700',
    accent: 'bg-purple-100',
    border: 'border-purple-100',
  },
}

export default function DashboardCard({
  title,
  count,
  icon,
  href,
  color,
}: DashboardCardProps) {
  const colors = colorMap[color]

  return (
    <Link
      href={href}
      className="group bg-white rounded-xl border border-dashboard-border shadow-card hover:shadow-card-hover transition-all duration-200 p-5"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 font-medium">{title}</p>
          <p className="text-3xl font-bold text-gray-900 mt-1">{count}</p>
        </div>
        <div
          className={`w-11 h-11 ${colors.bg} ${colors.border} border rounded-lg flex items-center justify-center text-xl group-hover:scale-110 transition-transform duration-200`}
        >
          {icon}
        </div>
      </div>
      <div className="mt-3 flex items-center gap-1 text-xs font-medium text-brand-600">
        View all
        <svg
          className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>
    </Link>
  )
}