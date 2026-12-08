import { useState } from "react"
import { NavLink, useNavigate, Outlet } from "react-router-dom"
import { IconGrid, IconBox, IconUsers, IconPost, IconLogout, IconMenu, IconSparkle } from "./ui"

const links = [
    { to: "/dashboard", label: "Overview", Icon: IconGrid, end: true },
    { to: "/dashboard/products", label: "Products", Icon: IconBox, end: false },
    { to: "/dashboard/users", label: "Users", Icon: IconUsers, end: false },
    { to: "/dashboard/posts", label: "Posts", Icon: IconPost, end: false },
]

function Dashboard() {
    const navigate = useNavigate()
    const [open, setOpen] = useState(false)
    const username = sessionStorage.getItem("username") ?? "Admin"

    function handleLogout() {
        sessionStorage.removeItem("token")
        navigate("/")
    }

    return (
        <div className="min-h-screen bg-slate-100 text-slate-900 lg:flex">

            {/* Mobile scrim */}
            {open && <div className="fixed inset-0 z-30 bg-slate-950/50 backdrop-blur-sm lg:hidden" onClick={() => setOpen(false)} />}

            {/* Sidebar */}
            <aside className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col overflow-hidden bg-slate-950 p-5 text-white transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
                <div className="relative mb-10 flex items-center gap-3 px-2 pt-2">
                    <div className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-600">
                        <IconSparkle className="text-lg" />
                    </div>
                    <div>
                        <p className="text-base font-extrabold leading-tight">Admin Panel</p>
                        <p className="text-xs text-white/40">Control center</p>
                    </div>
                </div>

                <p className="relative mb-3 px-3 text-[11px] font-bold uppercase tracking-widest text-white/30">Menu</p>
                <nav className="relative flex flex-col gap-1.5">
                    {links.map(({ to, label, Icon, end }) => (
                        <NavLink key={to} to={to} end={end} onClick={() => setOpen(false)}
                            className={({ isActive }) =>
                                `group flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold transition-all ${isActive
                                    ? "bg-indigo-600 text-white"
                                    : "text-white/55 hover:bg-white/[0.06] hover:text-white"}`}>
                            <Icon className="text-lg transition-transform group-hover:scale-110" />
                            {label}
                        </NavLink>
                    ))}
                </nav>

                <div className="relative mt-auto rounded-2xl bg-white/[0.06] p-4 ring-1 ring-white/10">
                    <div className="flex items-center gap-3">
                        <div className="grid h-10 w-10 place-items-center rounded-full bg-red-400 text-sm font-extrabold uppercase">
                            {username.slice(0, 1)}
                        </div>
                        <div className="min-w-0">
                            <p className="truncate text-sm font-bold">{username}</p>
                            <p className="text-xs text-white/40">Administrator</p>
                        </div>
                    </div>
                    <button onClick={handleLogout}
                        className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-white/[0.08] py-2.5 text-sm font-semibold text-white/80 transition hover:bg-red-400 hover:text-white">
                        <IconLogout /> Log out
                    </button>
                </div>
            </aside>

            {/* Main */}
            <div className="min-w-0 flex-1">
                <header className="sticky top-0 z-20 flex items-center justify-between border-b border-indigo-600/5 bg-white/70 px-5 py-4 backdrop-blur-xl lg:px-10">
                    <div className="flex items-center gap-3">
                        <button onClick={() => setOpen(true)} className="grid h-10 w-10 place-items-center rounded-xl bg-white shadow-sm ring-1 ring-black/5 lg:hidden" aria-label="Open menu">
                            <IconMenu className="text-xl" />
                        </button>
                        <p className="text-sm font-semibold text-slate-500">Hi, <span className="font-extrabold capitalize text-slate-900">{username}</span> 👋</p>
                    </div>
                    <span className="hidden items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs font-bold text-emerald-700 sm:inline-flex">
                        <span className="h-2 w-2 rounded-full bg-emerald-500" /> All systems normal
                    </span>
                </header>

                <main className="mx-auto max-w-7xl p-5 lg:p-10">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}

export default Dashboard
