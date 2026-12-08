import { useState } from "react"
import { useNavigate } from "react-router-dom"

interface LoginResponse {
    accessToken: string
    username: string
}

function Login() {
    const navigate = useNavigate()

    const [username, setUsername] = useState<string>("")
    const [password, setPassword] = useState<string>("")
    const [error, setError] = useState<string>("")
    const [loading, setLoading] = useState<boolean>(false)

    async function handleLogin(): Promise<void> {
        if (username === "" || password === "") {
            setError("Please enter username and password")
            return
        }

        setError("")
        setLoading(true)

        try {
            const response = await fetch("https://dummyjson.com/auth/login", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    username,
                    password,
                    expiresInMins: 30,
                }),
            })

            if (!response.ok) {
                throw new Error("Login failed")
            }

            const data: LoginResponse = await response.json()

            sessionStorage.setItem("token", data.accessToken)
            sessionStorage.setItem("username", data.username)

            navigate("/dashboard")
        }
        catch {
            setError("Login failed. Please check your credentials.")
        }
        finally {
            setLoading(false)
        }
    }

    return (
        <div className="grid min-h-screen lg:grid-cols-2">

            {/* Brand panel */}
            <div className="relative hidden overflow-hidden bg-slate-950 p-12 text-white lg:flex lg:flex-col lg:justify-between">
                <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-indigo-600/30" />
                <div className="absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-red-400/20" />

                <div className="relative flex items-center gap-3">
                    <span className="text-[22px] font-extrabold tracking-tight">Admin Panel</span>
                </div>

                <div className="relative max-w-md">
                    <h2 className="text-5xl font-extrabold leading-[1.05] tracking-tight">
                        Run everything <span className="text-indigo-400">from one place.</span>
                    </h2>
                    <p className="mt-5 text-base leading-relaxed text-white/60">
                        Products, users and posts, all in one calm, fast workspace.
                    </p>
                    <div className="mt-10 grid grid-cols-3 gap-3">
                        {[["Products", "194+"], ["Users", "208+"], ["Posts", "251+"]].map(([k, v]) => (
                            <div key={k} className="rounded-2xl bg-white/6 p-4 ring-1 ring-white/10 backdrop-blur">
                                <p className="text-2xl font-extrabold">{v}</p>
                                <p className="text-xs text-white/50">{k}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <p className="relative text-xs text-white/40">Demo credentials: emilys / emilyspass</p>
            </div>

            {/* Form */}
            <div className="flex items-center justify-center bg-slate-100 p-6 text-slate-900">
                <div className="w-full max-w-md">
                    <div className="mb-8 flex items-center gap-3 lg:hidden">
                        <span className="text-lg font-extrabold">Admin Panel</span>
                    </div>

                    <h1 className="text-3xl font-extrabold tracking-tight text-slate-900">Welcome back</h1>
                    <p className="mt-2 text-sm text-slate-500">Sign in to continue to your dashboard.</p>

                    <form onSubmit={(e) => { e.preventDefault(); handleLogin() }} className="mt-8 space-y-5">
                        <div>
                            <label htmlFor="username" className="mb-2 block text-sm font-semibold text-slate-800">Username</label>
                            <input id="username" type="text" placeholder="Enter your username" value={username}
                                onChange={(e) => setUsername(e.target.value)} className="w-full rounded-xl border border-gray-300 bg-white p-3 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100" />
                        </div>

                        <div>
                            <label htmlFor="password" className="mb-2 block text-sm font-semibold text-slate-800">Password</label>
                            <input id="password" type="password" placeholder="Enter your password" value={password}
                                onChange={(e) => setPassword(e.target.value)} className="w-full rounded-xl border border-gray-300 bg-white p-3 text-sm outline-none focus:border-indigo-500 focus:ring-4 focus:ring-indigo-100" />
                        </div>

                        {error && (
                            <div className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-600 ring-1 ring-red-200">{error}</div>
                        )}

                        <button type="submit" disabled={loading} className="rounded-xl bg-indigo-600 font-bold text-white shadow transition hover:bg-indigo-700 disabled:opacity-60 w-full p-3.5">
                            {loading ? "Signing in..." : "Sign in"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default Login
