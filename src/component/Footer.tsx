import { CarIcon } from './Icons'

const Footer = () => {
  return (
    <footer className="bg-navy">
      <div className="mx-auto flex max-w-[1504px] flex-col items-center justify-between gap-3 px-4 py-8 text-center sm:flex-row sm:px-8">
        <p className="flex items-center gap-2 text-xl font-bold">
          <CarIcon className="h-6 w-6 text-brand" />
          <span className="text-brand">Go</span>
          <span className="-ml-1 text-white">Nablus</span>
        </p>
        <p className="text-slate-400">© 2026 Go Nablus. Your Road Starts Here.</p>
      </div>
    </footer>
  )
}

export default Footer
