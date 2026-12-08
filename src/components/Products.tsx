import { useEffect, useState } from "react"
import ProductDetails from "./ProductDetails"
import type { Product } from "./product"
import { PageHeader, SearchBox, ErrorNote, EmptyState, Stars } from "./ui"

function Products() {
    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [search, setSearch] = useState("")
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null)

    const filteredProducts = products.filter((product) =>
        product.title.toLowerCase().includes(search.toLowerCase())
    )

    useEffect(() => {
        async function getProducts() {
            try {
                const response = await fetch("https://dummyjson.com/products?limit=30")

                if (!response.ok) {
                    throw new Error("Failed to fetch products")
                }

                const data = await response.json()
                setProducts(data.products)
            } catch (error) {
                setError("Unable to load products")
            } finally {
                setLoading(false)
            }
        }

        getProducts()
    }, [])

    return (
        <div>

            {selectedProduct ? (
                <ProductDetails
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                />
            ) : (
                <>
                    <PageHeader title="Products" subtitle={`${filteredProducts.length} items in your catalogue`}>
                        <SearchBox value={search} onChange={setSearch} placeholder="Search products..." />
                    </PageHeader>

                    {/* Loading */}
                    {loading && (
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                            {Array.from({ length: 6 }).map((_, i) => <div key={i} className="animate-pulse rounded-xl bg-indigo-100 h-80" />)}
                        </div>
                    )}

                    {/* Error */}
                    {error && <ErrorNote message={error} />}

                    {/* Product Cards */}
                    {!loading && !error && (
                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

                            {filteredProducts.map((product, i) => (
                                <div
                                    key={product.id}
                                    className="rounded-2xl border border-indigo-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg group flex flex-col p-4"
                                    style={{ animationDelay: `${Math.min(i, 8) * 40}ms` }}
                                >
                                    <div className="relative grid h-48 place-items-center overflow-hidden rounded-2xl bg-indigo-50">
                                        <img
                                            src={product.thumbnail}
                                            alt={product.title}
                                            className="h-40 w-full object-contain transition-transform duration-500 group-hover:scale-110"
                                        />
                                        {product.discountPercentage > 0 && (
                                            <span className="absolute left-3 top-3 rounded-full bg-red-400 px-2.5 py-1 text-[11px] font-extrabold text-white">
                                                -{Math.round(product.discountPercentage)}%
                                            </span>
                                        )}
                                    </div>

                                    <div className="mt-4 flex items-start justify-between gap-3">
                                        <div className="min-w-0">
                                            <h2 className="truncate font-bold text-slate-900">{product.title}</h2>
                                            <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-indigo-600">
                                                {product.category.replace(/-/g, " ")}
                                            </p>
                                        </div>
                                        <Stars value={product.rating} />
                                    </div>

                                    <div className="mt-4 flex items-end justify-between">
                                        <p className="text-2xl font-extrabold tracking-tight text-slate-900">₹{product.price}</p>
                                        <span className={`rounded-full px-2.5 py-1 text-xs font-bold ${product.stock > 10 ? "bg-emerald-500/10 text-emerald-700" : "bg-amber-500/15 text-amber-700"}`}>
                                            {product.stock > 10 ? "In stock" : `Only ${product.stock} left`}
                                        </span>
                                    </div>

                                    <button
                                        onClick={() => setSelectedProduct(product)}
                                        className="rounded-xl bg-indigo-600 font-bold text-white shadow transition hover:bg-indigo-700 disabled:opacity-60 mt-5 w-full px-4 py-2.5 text-sm"
                                    >
                                        View Details
                                    </button>
                                </div>
                            ))}

                        </div>
                    )}

                    {/* Empty State */}
                    {!loading && !error && filteredProducts.length === 0 && <EmptyState text="No products found." />}
                </>
            )}

        </div>
    )
}

export default Products
