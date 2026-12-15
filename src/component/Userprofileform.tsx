
import { useState } from 'react'
import type { ChangeEvent, FormEvent } from 'react'
import { UserIcon } from './Icons'

const inputClass =
    'w-full rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-gray-800 transition-colors focus:border-navy focus:bg-white focus:outline-none'

const labelClass = 'text-sm font-medium text-gray-700'

function Userprofileform() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [phone, setPhone] = useState('')
    const [address, setAddress] = useState('')
    const [profileImg, setProfileImg] = useState('')
    const [saved, setSaved] = useState(false)

    function handleImageChange(e: ChangeEvent<HTMLInputElement>) {
        const file = e.target.files?.[0]

        if (file) {
            setProfileImg(URL.createObjectURL(file))
        }
    }

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setSaved(true)
    }

    return (
        <section className="rounded-2xl bg-white p-8 shadow-sm lg:p-10">
            <div className="mb-10 flex items-center gap-6">
                {profileImg ? (
                    <img
                        src={profileImg}
                        alt="Profile photo"
                        className="h-24 w-24 rounded-full object-cover shadow-sm"
                    />
                ) : (
                    <div className="flex h-24 w-24 items-center justify-center rounded-full bg-gray-100 text-gray-400">
                        <UserIcon className="h-10 w-10" />
                    </div>
                )}

                <label className="cursor-pointer text-sm font-medium text-brand-dark underline">
                    Change photo
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                    />
                </label>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="flex flex-col gap-2">
                    <label htmlFor="name" className={labelClass}>
                        Full name
                    </label>
                    <input
                        id="name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Enter your full name"
                        required
                        className={inputClass}
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="email" className={labelClass}>
                        Email
                    </label>
                    <input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address"
                        required
                        className={inputClass}
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="phone" className={labelClass}>
                        Phone number
                    </label>
                    <input
                        id="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Enter your phone number"
                        required
                        className={inputClass}
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label htmlFor="address" className={labelClass}>
                        Address
                    </label>
                    <input
                        id="address"
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Enter your address"
                        required
                        className={inputClass}
                    />
                </div>

                {saved && <p className="text-sm text-green-700">Changes saved.</p>}

                <div className="pt-2">
                    <button
                        type="submit"
                        className="rounded-xl bg-brand px-8 py-3.5 font-semibold text-white shadow-sm transition-colors hover:bg-brand-dark"
                    >
                        Save Changes
                    </button>
                </div>
            </form>
        </section>
    )
}

export default Userprofileform
