import { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import { IconBox, IconUsers, IconPost } from "./ui"

function DashboardOverview() {

    const [productsCount, setProductsCount] = useState(0)
    const [usersCount, setUsersCount] = useState(0)
    const [postsCount, setPostsCount] = useState(0)

    useEffect(() => {

        async function getCounts() {
            try {
                const productsResponse = await fetch("https://dummyjson.com/products?limit=1")
                const usersResponse = await fetch("https://dummyjson.com/users?limit=1")
                const postsResponse = await fetch("https://dummyjson.com/posts?limit=1")

                const productsData = await productsResponse.json()
                const usersData = await usersResponse.json()
                const postsData = await postsResponse.json()

                setProductsCount(productsData.total)//update the counts
                setUsersCount(usersData.total)
                setPostsCount(postsData.total)

            } catch (error) {
                console.log("Failed to get dashboard counts")
            }
        }

        getCounts()

    }, [])

    return (
        <div>

            {/* Page Title */}
            <h1 className="text-3xl font-extrabold text-slate-900">
                Dashboard Overview
            </h1>

            <p className="mt-2 text-slate-500">
                Welcome to your admin dashboard.
            </p>

            {/* Summary Cards */}
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">

                {/* Products card */}
                <Link to="/dashboard/products" className="rounded-2xl border border-indigo-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg flex items-center justify-between p-6">
                    <div>
                        <h2 className="font-semibold text-slate-500">Total Products</h2>
                        <p className="mt-2 text-4xl font-extrabold text-slate-900">{productsCount}</p>
                    </div>
                    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-red-400 text-2xl text-white">
                        <IconBox />
                    </div>
                </Link>

                {/* Users card */}
                <Link to="/dashboard/users" className="rounded-2xl border border-indigo-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg flex items-center justify-between p-6">
                    <div>
                        <h2 className="font-semibold text-slate-500">Total Users</h2>
                        <p className="mt-2 text-4xl font-extrabold text-slate-900">{usersCount}</p>
                    </div>
                    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-emerald-500 text-2xl text-white">
                        <IconUsers />
                    </div>
                </Link>

                {/* Posts card */}
                <Link to="/dashboard/posts" className="rounded-2xl border border-indigo-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg flex items-center justify-between p-6">
                    <div>
                        <h2 className="font-semibold text-slate-500">Total Posts</h2>
                        <p className="mt-2 text-4xl font-extrabold text-slate-900">{postsCount}</p>
                    </div>
                    <div className="grid h-14 w-14 place-items-center rounded-2xl bg-indigo-600 text-2xl text-white">
                        <IconPost />
                    </div>
                </Link>

            </div>
        </div>
    )
}

export default DashboardOverview
