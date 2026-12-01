import { useState, useEffect } from "react"

interface User {
    id: number
    firstName: string
    lastName: string
    email: string
    phone: string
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
        <div className="p-6">
            <h1 className="mb-6 text-3xl font-bold text-blue-700">Users</h1>

            <input
                type="text"
                placeholder="Search users by name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="mb-6 w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500 md:w-96"
            />

            {loading && (<p className="text-center text-blue-600">Loading users...</p>)}
            {error && (<p className="text-red-600">{error}</p>)}

            {!loading && !error && (
                <div className="rounded-lg bg-white shadow">
                    <table className="w-full text-left">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="p-4">Name</th>
                                <th className="p-4">Email</th>
                                <th className="p-4">Phone</th>
                                <th className="p-4">Company</th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredUsers.map((user) => (
                                <tr key={user.id} className="border-t">
                                    <td className="p-4">
                                        {user.firstName} {user.lastName}
                                    </td>
                                    <td className="p-4">{user.email}</td>
                                    <td className="p-4">{user.phone}</td>
                                    <td className="p-4">{user.company?.name || "N/A"}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    {filteredUsers.length === 0 && (
                        <p className="mt-6 text-center text-gray-500">
                            No users found.
                        </p>
                    )}

                </div>
            )}
        </div>
    )
}
export default Users