import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeftIcon, LockIcon } from '../component/Icons'

const ForgotPassword = () => {
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    // Simple check: something@something.something
    const isValidEmail = /\S+@\S+\.\S+/.test(email)

    if (!isValidEmail) {
      setError('Please enter a valid email address.')
      return
    }

    // There is no real backend, so we only show a success message
    setError('')
    setSent(true)
  }

  return (
    <main className="flex min-h-[75vh] items-center justify-center px-4 py-24 sm:px-8">
      <div className="w-full max-w-[560px] rounded-3xl border border-stone-100 bg-white p-8 text-center shadow-sm sm:p-14">
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-stone-100">
          <LockIcon className="h-6 w-6 text-navy" />
        </span>

        {sent ? (
          <>
            <h1 className="mt-6 text-4xl font-bold">Check your email</h1>
            <p className="mt-4 text-lg text-slate-500">
              We sent a reset link to <span className="font-semibold text-navy">{email}</span>.
            </p>
          </>
        ) : (
          <>
            <h1 className="mt-6 text-4xl font-bold">Forgot Password?</h1>
            <p className="mt-4 text-lg text-slate-500">Enter your email and we will send you a link.</p>

            <form onSubmit={handleSubmit} noValidate className="mt-10 text-left">
              <label htmlFor="email" className="font-medium">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="e.g. sarah@example.com"
                className="mt-3 w-full rounded-xl bg-stone-50 px-5 py-5 text-lg outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-brand"
              />

              {error && <p className="mt-2 text-sm text-red-600">{error}</p>}

              <button
                type="submit"
                className="mt-8 w-full rounded-xl bg-brand py-5 text-xl font-semibold text-white hover:bg-brand-dark"
              >
                Send Link
              </button>
            </form>
          </>
        )}

        <Link to="/login" className="mt-8 inline-flex items-center gap-2 text-lg hover:underline">
          <ArrowLeftIcon className="h-5 w-5" />
          Back to Login
        </Link>
      </div>
    </main>
  )
}

export default ForgotPassword
