import type { Product } from "./product"
interface ProductDetailsProps {
    product: Product
    onClose: () => void
}

function ProductDetails({ product, onClose }: ProductDetailsProps) {
    return (
        <div className="rounded-xl bg-white p-6 shadow">
            <div className="mb-6 flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-800">
                    Product Details
                </h2>

                <button
                    onClick={onClose}
                    className="rounded-lg bg-gray-100 px-4 py-2 text-gray-700"
                >
                    Close
                </button>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <div>
                    <img
                        src={product.thumbnail}
                        alt={product.title}
                        className="h-64 w-full rounded-lg object-contain"
                    />
                </div>

                <div>
                    <h3 className="mb-2 text-xl font-bold">{product.title}</h3>
                    <p className="mb-4 text-gray-600">{product.description}</p>

                    <p><b>Price:</b> ₹{product.price}</p>
                    <p><b>Brand:</b> {product.brand}</p>
                    <p><b>Category:</b> {product.category}</p>
                    <p><b>Rating:</b> {product.rating}</p>
                    <p><b>Discount:</b> {product.discountPercentage}%</p>
                    <p><b>Stock:</b> {product.stock}</p>
                    <p><b>Availability:</b> {product.availabilityStatus}</p>
                </div>
            </div>

            <h3 className="mb-4 text-lg font-bold">General Information</h3>
            <div className="grid gap-3 sm:grid-cols-2">
                <p><b>Product ID:</b> {product.id}</p>
                <p><b>SKU:</b> {product.sku}</p>
                <p><b>Weight:</b> {product.weight}</p>
                <p><b>Minimum Order:</b> {product.minimumOrderQuantity}</p>
                <p><b>Return Policy:</b> {product.returnPolicy}</p>
                <p><b>Shipping:</b> {product.shippingInformation}</p>
                <p><b>Warranty:</b> {product.warrantyInformation}</p>
            </div>

            <h3 className="mb-4 text-lg font-bold">Dimensions</h3>
            <div className="grid gap-3 sm:grid-cols-3">
                <p>Width: {product.dimensions.width}</p>
                <p>Height: {product.dimensions.height}</p>
                <p>Depth: {product.dimensions.depth}</p>
            </div>

            <h3 className="mb-3 text-lg font-bold">Tags</h3>
            <div className="flex flex-wrap gap-2">
                {product.tags.map((tag, index) => (
                    <span
                        key={index}
                        className="rounded-full bg-blue-100 px-3 py-1 text-sm text-blue-700"
                    >
                        {tag}
                    </span>
                ))}
            </div>

            <h3 className="mb-4 text-lg font-bold">Product Images</h3>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                {product.images.map((image, index) => (
                    <img
                        key={index}
                        src={image}
                        alt={product.title}
                        className="h-32 w-full rounded-lg border object-contain p-2"
                    />
                ))}
            </div>

            <h3 className="mb-4 text-lg font-bold">Reviews</h3>
            <div className="space-y-4">
                {product.reviews.map((review, index) => (
                    <div key={index} className="rounded-lg bg-gray-50 p-4">
                        <p className="font-semibold">{review.reviewerName}</p>
                        <p>Rating: {review.rating}</p>
                        <p className="text-gray-600">{review.comment}</p>
                    </div>
                ))}
            </div>

            <h3 className="mb-4 text-lg font-bold">Meta Information</h3>
            <p>Created: {new Date(product.meta.createdAt).toLocaleDateString()}</p>
            <p>Updated: {new Date(product.meta.updatedAt).toLocaleDateString()}</p>
            <p>Barcode: {product.meta.barcode}</p>

            <img
                src={product.meta.qrCode}
                alt="Product QR Code"
                className="mt-4 h-32 w-32"
            />
        </div>
    )
}

export default ProductDetails