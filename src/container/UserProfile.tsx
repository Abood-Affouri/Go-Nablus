import AccountSidebar from '../component/AccountSidebar'
import Userprofileform from '../component/Userprofileform'

function UserProfile() {
    return (
        <main className="mx-auto max-w-[1504px] px-4 py-10 sm:px-8">
            <h1 className="mb-8 text-3xl font-bold tracking-tight text-navy">
                My Profile
            </h1>

            <div className="grid items-start gap-10 md:grid-cols-[320px_1fr]">
                <AccountSidebar />
                <Userprofileform />
            </div>
        </main>
    )
}

export default UserProfile
