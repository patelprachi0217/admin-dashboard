import { useState, useEffect } from "react"
import { PageHeader, SearchBox, ErrorNote, EmptyState, IconHeart, IconEye } from "./ui"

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
        <div>
            <PageHeader title="Posts" subtitle={`${filteredPosts.length} posts published`}>
                <SearchBox value={search} onChange={setSearch} placeholder="Search posts..." />
            </PageHeader>

            {loading && <div className="grid gap-5 md:grid-cols-2">{Array.from({ length: 6 }).map((_, i) => <div key={i} className="animate-pulse rounded-xl bg-indigo-100 h-48" />)}</div>}
            {error && <ErrorNote message={error} />}

            <div className="grid gap-5 md:grid-cols-2">
                {!loading && !error && filteredPosts.map((post, i) => (
                    <article key={post.id} className="rounded-2xl border border-indigo-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg flex flex-col p-6" style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}>
                        {post.tags && (
                            <div className="mb-3 flex flex-wrap gap-2">
                                {post.tags.map((tag: string) => (
                                    <span key={tag} className="rounded-full bg-indigo-50 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-indigo-600">{tag}</span>
                                ))}
                            </div>
                        )}
                        <h2 className="text-lg font-extrabold capitalize leading-snug text-slate-900">
                            {post.title}
                        </h2>
                        <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-slate-600">
                            {post.body}
                        </p>
                        <div className="mt-auto flex items-center gap-5 pt-5 text-xs font-semibold text-slate-500">
                            <span className="inline-flex items-center gap-1.5"><IconHeart className="text-red-400" />{post.reactions?.likes ?? 0}</span>
                            <span className="inline-flex items-center gap-1.5"><IconEye />{post.views ?? 0}</span>
                        </div>
                    </article>
                ))}
            </div>

            {!loading && !error && filteredPosts.length === 0 && <EmptyState text="No posts found." />}
        </div>
    )
}
export default Posts
