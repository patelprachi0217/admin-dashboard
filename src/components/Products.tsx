import { useEffect, useState } from "react"

interface Product {
    id: number
    title: string
    thumbnail: string
    category: string
    price: number
    rating: number
}

function Products() {
    const [products, setProducts] = useState<Product[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState("")
    const [search, setSearch] = useState("")

    const filteredProducts = products.filter((product) =>
        product.title.toLowerCase().includes(search.toLowerCase())
    )

    useEffect(() => {
        async function getProducts() {
            try {
                const response = await fetch(
                    "https://dummyjson.com/products?limit=30"
                )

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
            <h1 className="mb-6 text-3xl font-bold text-blue-700">Products</h1>
            <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="mb-6 w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-blue-500 md:w-96"
            />
            {loading && (
                <p className="text-center text-blue-600">
                    Loading products...
                </p>
            )}
            {error &&
                <p className="text-red-600">
                    {error}
                </p>
            }

            {!loading && !error && (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {filteredProducts.map((product) => (
                        <div key={product.id} className="rounded-lg bg-white p-4 shadow">
                            <img
                                src={product.thumbnail}
                                alt={product.title}
                                className="mb-3 h-40 w-full object-contain"
                            />

                            <h2 className="font-semibold">{product.title}</h2>
                            <p className="text-gray-500">{product.category}</p>
                            <p className="mt-2 font-bold">{product.price}</p>
                            <p>Rating: {product.rating}</p>
                        </div>
                    ))}
                </div>
            )}

            {!loading && !error && filteredProducts.length === 0 && (
                <p className="mt-8 text-center text-gray-500">
                    No products found.
                </p>
            )}
        </div>
    )
}
export default Products