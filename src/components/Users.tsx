import { useState, useEffect } from "react"
import { PageHeader, SearchBox, ErrorNote, EmptyState } from "./ui"

interface User {
    id: number
    firstName: string
    lastName: string
    email: string
    phone: string
    image?: string
    company?: { name: string }
}

function Users() {

    const [users, setUsers] = useState<User[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [search, setSearch] = useState("")

    const filteredUsers = users.filter((user) =>
        user.firstName.toLowerCase().includes(search.toLowerCase()) ||
        user.lastName.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase())
    )

    useEffect(() => {
        async function getUsers() {
            try {
                const response = await fetch(
                    "https://dummyjson.com/users?limit=30"
                )

                if (!response.ok) {
                    throw new Error("Failed to fetch users")
                }

                const data = await response.json()

                setUsers(data.users)
            } catch (error) {
                setError("Unable to load users")
            } finally {
                setLoading(false)
            }
        }

        getUsers()
    }, [])

    return (
        <div>
            <PageHeader title="Users" subtitle={`${filteredUsers.length} people in your workspace`}>
                <SearchBox value={search} onChange={setSearch} placeholder="Search by name or email..." />
            </PageHeader>

            {loading && <div className="space-y-3">{Array.from({ length: 8 }).map((_, i) => <div key={i} className="animate-pulse rounded-xl bg-indigo-100 h-16" />)}</div>}
            {error && <ErrorNote message={error} />}

            {!loading && !error && (
                <div className="rounded-2xl border border-indigo-100 bg-white shadow-sm overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[640px] text-left">
                            <thead>
                                <tr className="bg-indigo-50/70 text-xs font-bold uppercase tracking-wider text-slate-500">
                                    <th className="px-6 py-4">Name</th>
                                    <th className="px-6 py-4">Email</th>
                                    <th className="px-6 py-4">Phone</th>
                                    <th className="px-6 py-4">Company</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredUsers.map((user) => (
                                    <tr key={user.id} className="border-t border-indigo-600/5 transition hover:bg-indigo-50/50">
                                        <td className="px-6 py-3.5">
                                            <div className="flex items-center gap-3">
                                                {user.image
                                                    ? <img src={user.image} alt="" className="h-10 w-10 rounded-full bg-indigo-50 ring-2 ring-white" />
                                                    : <div className="grid h-10 w-10 place-items-center rounded-full bg-indigo-100 font-bold text-indigo-700">{user.firstName[0]}</div>}
                                                <span className="font-bold text-slate-900">{user.firstName} {user.lastName}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-3.5 text-sm text-slate-600">{user.email}</td>
                                        <td className="px-6 py-3.5 font-mono text-xs text-slate-600">{user.phone}</td>
                                        <td className="px-6 py-3.5">
                                            <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">{user.company?.name || "N/A"}</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {filteredUsers.length === 0 && <div className="p-6"><EmptyState text="No users found." /></div>}
                </div>
            )}
        </div>
    )
}
export default Users
