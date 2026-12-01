import { Link, useNavigate, Outlet } from "react-router-dom"

function Dashboard() {
    const navigate = useNavigate()
    const username = sessionStorage.getItem("username")

    function handleLogout() {
        sessionStorage.removeItem("token")
        navigate("/")
    }

    return (
        <div className="flex min-h-screen flex-col bg-gray-100 md:flex-row">

            {/* Sidebar */}
            <aside className="w-full bg-white p-4 shadow-sm md:min-h-screen md:w-64 md:p-6">

                <h2 className="mb-8 text-2xl font-bold text-blue-700">
                    Admin Panel
                </h2>

                <nav className="flex flex-row flex-wrap gap-2 md:flex-col md:gap-4">

                    <Link to="/dashboard" className="rounded-lg p-3 text-gray-700 hover:bg-gray-100">
                        Dashboard
                    </Link>

                    <Link to="/dashboard/products" className="rounded-lg p-3 text-gray-700 hover:bg-gray-100">
                        Products
                    </Link>

                    <Link to="/dashboard/users" className="rounded-lg p-3 text-gray-700 hover:bg-gray-100">
                        Users
                    </Link>

                    <Link to="/dashboard/posts" className="rounded-lg p-3 text-gray-700 hover:bg-gray-100">
                        Posts
                    </Link>

                </nav>

                <button
                    onClick={handleLogout}
                    className="mt-8 w-full rounded-lg bg-blue-600 p-3 text-white hover:bg-blue-700"
                >
                    Logout
                </button>

            </aside>

            {/* Main Area */}
            <div className="flex-1">
                {/* Top Navbar */}
                <header className="flex items-center justify-between bg-white px-8 py-5 shadow-sm">
                    <p className="text-lg font-semibold text-gray-700">
                        Admin Dashboard
                    </p>
                    <p className="text-sm text-gray-600">
                        Welcome, {username}
                    </p>
                </header>

                {/* Page Content */}
                <main className="p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}

export default Dashboard
