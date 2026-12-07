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
        <div className="flex min-h-screen items-center justify-center bg-gray-100">
            <div className="w-full max-w-md rounded-lg bg-white p-8 shadow-lg">

                <h1 className="text-2xl font-bold text-blue-700">
                    Login Page
                </h1>

                <form onSubmit={(e) => {
                    e.preventDefault()
                    handleLogin()
                }}>
                    <div className="mt-6">
                        <h3 className="mb-2 block text-sm font-medium text-gray-700">
                            Username:
                        </h3>

                        <input
                            type="text"
                            placeholder="Enter your username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full rounded-lg border border-gray-300 p-2"
                        />
                    </div>

                    <div className="mt-6">
                        <h3 className="mb-2 block text-sm font-medium text-gray-700">
                            Password:
                        </h3>

                        <input
                            type="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full rounded-lg border border-gray-300 p-2"
                        />
                    </div>

                    {error && (
                        <div className="mt-4 text-sm text-red-600">
                            {error}
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="mt-6 w-full rounded-lg bg-blue-600 p-3 font-semibold text-white hover:bg-blue-800 disabled:opacity-50"
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>
            </div>
        </div>
    )
}

export default Login
