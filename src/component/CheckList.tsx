import type { ReactNode } from 'react'
import { CheckCircleIcon } from './Icons'

type CheckListProps = {
  icon: ReactNode
  title: string
  items: string[]
}

const CheckList = ({ icon, title, items }: CheckListProps) => {
  return (
    <div className="rounded-3xl border border-stone-200 bg-white p-10">
      <h2 className="mb-8 flex items-center gap-3 text-2xl font-bold">
        <span className="text-brand">{icon}</span>
        {title}
      </h2>

      <ul className="space-y-5">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-4 text-lg">
            <CheckCircleIcon className="h-6 w-6 text-emerald-600" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default CheckList
