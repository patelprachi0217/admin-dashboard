import { useEffect, useState } from "react"
import ProductDetails from "./ProductDetails"
import type { Product } from "./product"

function Products() {
    const [products, setProducts] = useState<Product[]>([])
    console.log("Products", products)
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
        <div className="p-6">

            {selectedProduct ? (
                <ProductDetails
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                />
            ) : (
                <>
                    <h1 className="mb-6 text-3xl font-bold text-blue-700">
                        Products
                    </h1>

                    {/* Search */}
                    <input
                        type="text"
                        placeholder="Search products..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="mb-6 w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500 md:w-96"
                    />

                    {/* Loading */}
                    {loading && (
                        <p className="text-center text-blue-600">
                            Loading products...
                        </p>
                    )}

                    {/* Error */}
                    {error && (
                        <p className="text-center text-red-600">
                            {error}
                        </p>
                    )}

                    {/* Product Cards */}
                    {!loading && !error && (
                        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">

                            {filteredProducts.map((product) => (
                                <div
                                    key={product.id}
                                    className="rounded-xl bg-white p-4 shadow"
                                >
                                    <img
                                        src={product.thumbnail}
                                        alt={product.title}
                                        className="mb-3 h-40 w-full object-contain"
                                    />

                                    <h2 className="font-semibold text-gray-800">
                                        {product.title}
                                    </h2>

                                    <p className="text-sm text-gray-500">
                                        {product.category}
                                    </p>

                                    <p className="mt-2 font-bold text-blue-700">
                                        ₹{product.price}
                                    </p>

                                    <p className="text-sm text-gray-600">
                                        Rating: {product.rating}
                                    </p>

                                    <button
                                        onClick={() => setSelectedProduct(product)}
                                        className="mt-4 w-full rounded-lg bg-blue-600 px-4 py-2 text-white"
                                    >
                                        View Details
                                    </button>
                                </div>
                            ))}

                        </div>
                    )}

                    {/* Empty State */}
                    {!loading && !error && filteredProducts.length === 0 && (
                        <p className="mt-8 text-center text-gray-500">
                            No products found.
                        </p>
                    )}
                </>
            )}

        </div>
    )
}

export default Products
