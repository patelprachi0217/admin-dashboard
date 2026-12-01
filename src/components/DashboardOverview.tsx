import { useState, useEffect } from "react"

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
            <h1 className="text-3xl font-bold text-gray-800">
                Dashboard Overview
            </h1>

            <p className="mt-2 text-gray-600">
                Welcome to your admin dashboard.
            </p>

            {/* Summary Cards */}
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">

                <div className="rounded-lg bg-white p-6 shadow">
                    <h2 className="text-lg font-semibold">
                        Total Products
                    </h2>

                    <p className="mt-2 text-3xl font-bold text-red-600">
                        {productsCount}
                    </p>
                </div>

                <div className="rounded-lg bg-white p-6 shadow">
                    <h2 className="text-lg font-semibold">
                        Total Users
                    </h2>

                    <p className="mt-2 text-3xl font-bold text-green-600">
                        {usersCount}
                    </p>
                </div>

                <div className="rounded-lg bg-white p-6 shadow">
                    <h2 className="text-lg font-semibold">
                        Total Posts
                    </h2>

                    <p className="mt-2 text-3xl font-bold text-purple-600">
                        {postsCount}
                    </p>
                </div>
            </div>
        </div>
    )
}

export default DashboardOverview