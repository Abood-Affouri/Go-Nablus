import type { ReactNode } from 'react'

type SpecCardProps = {
  icon: ReactNode
  label: string
  value: string
}

const SpecCard = ({ icon, label, value }: SpecCardProps) => {
  return (
    <div className="flex items-center gap-5 rounded-2xl border border-stone-200 bg-white p-7">
      <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-stone-100 text-brand">
        {icon}
      </span>
      <div>
        <p className="text-sm text-slate-600">{label}</p>
        <p className="mt-1 text-xl font-bold">{value}</p>
      </div>
    </div>
  )
}

export default SpecCard
