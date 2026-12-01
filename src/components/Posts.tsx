import { useState, useEffect } from "react"

function Posts() {

    const [posts, setPosts] = useState<any[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [search, setSearch] = useState("")

    useEffect(() => {
        async function getPosts() {
            try {
                const response = await fetch("https://dummyjson.com/posts?limit=30")

                if (!response.ok) {
                    throw new Error("Failed to fetch posts")
                }
                const data = await response.json()
                setPosts(data.posts)
            } catch (error) {
                setError("Unable to load posts")
            } finally {
                setLoading(false)
            }
        }
        getPosts()
    }, [])

    const filteredPosts = posts.filter((post) =>
        post.title.toLowerCase().includes(search.toLowerCase())
    )


    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold text-blue-700">
                Posts
            </h1>
            <div className="mt-4">
                <input
                    type="text"
                    placeholder="Search posts..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="mb-6 w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500 md:w-96"
                />
            </div>
            {loading && (
                <p className="text-center text-blue-600">
                    Loading posts...
                </p>
            )}
            {error &&
                <p className="text-red-600">
                    {error}
                </p>
            }
            <div className="mt-8 space-y-4">
                {!loading && !error && filteredPosts.map((post) => (
                    <div key={post.id} className="rounded-lg bg-white p-6 shadow">
                        <h2 className="text-lg font-semibold text-gray-800">
                            {post.title}
                        </h2>
                        <p className="text-gray-600 mt-3">
                            {post.body}
                        </p>
                    </div>
                ))}

                {!loading && !error && filteredPosts.length === 0 && (
                    <p className="rounded-lg text-center text-gray-500">
                        No posts found.
                    </p>
                )}
            </div>
        </div>
    )
}
export default Posts