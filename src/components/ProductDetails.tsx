import type { ReactNode } from "react"
import type { Product } from "./product"
import { IconArrowLeft, Stars } from "./ui"

interface ProductDetailsProps {
    product: Product
    onClose: () => void
}

function Section({ title, children }: { title: string; children: ReactNode }) {
    return (
        <section className="rounded-2xl border border-indigo-100 bg-white shadow-sm p-6">
            <h3 className="mb-4 text-base font-extrabold text-slate-900">{title}</h3>
            {children}
        </section>
    )
}

function Fact({ label, value }: { label: string; value: ReactNode }) {
    return (
        <div className="rounded-xl bg-indigo-50/60 px-4 py-3">
            <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">{label}</p>
            <p className="mt-0.5 text-sm font-semibold text-slate-900">{value}</p>
        </div>
    )
}

function ProductDetails({ product, onClose }: ProductDetailsProps) {
    return (
        <div className="space-y-5">
            <button onClick={onClose} className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-bold text-slate-800 shadow-sm ring-1 ring-black/5 transition hover:-translate-x-0.5 hover:text-indigo-600">
                <IconArrowLeft /> Back to products
            </button>

            {/* Hero */}
            <div className="rounded-2xl border border-indigo-100 bg-white shadow-sm grid gap-8 p-6 md:grid-cols-2 md:p-8">
                <div className="grid place-items-center rounded-3xl bg-indigo-50 p-6">
                    <img src={product.thumbnail} alt={product.title} className="h-72 w-full object-contain drop-shadow-xl" />
                </div>

                <div className="flex flex-col">
                    <span className="w-fit rounded-full bg-indigo-50 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-indigo-600">
                        {product.category.replace(/-/g, " ")}
                    </span>
                    <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">{product.title}</h2>
                    <p className="mt-1 text-sm font-semibold text-slate-500">{product.brand}</p>
                    <p className="mt-4 leading-relaxed text-slate-600">{product.description}</p>

                    <div className="mt-6 flex flex-wrap items-end gap-4">
                        <p className="text-4xl font-extrabold tracking-tight text-slate-900">₹{product.price}</p>
                        {product.discountPercentage > 0 && (
                            <span className="mb-1 rounded-full bg-red-400 px-2.5 py-1 text-xs font-extrabold text-white">{product.discountPercentage}% off</span>
                        )}
                        <span className="mb-1 ml-auto"><Stars value={product.rating} /></span>
                    </div>

                    <div className="mt-6 grid grid-cols-2 gap-3">
                        <Fact label="Stock" value={product.stock} />
                        <Fact label="Availability" value={product.availabilityStatus} />
                    </div>

                    <div className="mt-6 flex flex-wrap gap-2">
                        {product.tags.map((tag, index) => (
                            <span key={index} className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold text-white">#{tag}</span>
                        ))}
                    </div>
                </div>
            </div>

            <div className="grid gap-5 lg:grid-cols-2">
                <Section title="General information">
                    <div className="grid gap-3 sm:grid-cols-2">
                        <Fact label="Product ID" value={product.id} />
                        <Fact label="SKU" value={<span className="font-mono">{product.sku}</span>} />
                        <Fact label="Weight" value={product.weight} />
                        <Fact label="Minimum order" value={product.minimumOrderQuantity} />
                        <Fact label="Return policy" value={product.returnPolicy} />
                        <Fact label="Shipping" value={product.shippingInformation} />
                        <Fact label="Warranty" value={product.warrantyInformation} />
                    </div>
                </Section>

                <div className="space-y-5">
                    <Section title="Dimensions">
                        <div className="grid grid-cols-3 gap-3">
                            <Fact label="Width" value={product.dimensions.width} />
                            <Fact label="Height" value={product.dimensions.height} />
                            <Fact label="Depth" value={product.dimensions.depth} />
                        </div>
                    </Section>

                    <Section title="Meta information">
                        <div className="flex items-center gap-5">
                            <img src={product.meta.qrCode} alt="Product QR Code" className="h-24 w-24 rounded-xl bg-white p-1 ring-1 ring-black/5" />
                            <div className="space-y-1 text-sm text-slate-600">
                                <p><span className="font-bold text-slate-900">Created</span> {new Date(product.meta.createdAt).toLocaleDateString()}</p>
                                <p><span className="font-bold text-slate-900">Updated</span> {new Date(product.meta.updatedAt).toLocaleDateString()}</p>
                                <p><span className="font-bold text-slate-900">Barcode</span> <span className="font-mono">{product.meta.barcode}</span></p>
                            </div>
                        </div>
                    </Section>
                </div>
            </div>

            <Section title="Product images">
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                    {product.images.map((image, index) => (
                        <img key={index} src={image} alt={product.title} className="h-36 w-full rounded-2xl bg-indigo-50/60 object-contain p-3 transition hover:scale-[1.03]" />
                    ))}
                </div>
            </Section>

            <Section title={`Reviews (${product.reviews.length})`}>
                <div className="grid gap-3 md:grid-cols-3">
                    {product.reviews.map((review, index) => (
                        <div key={index} className="rounded-2xl bg-indigo-50/60 p-4">
                            <div className="flex items-center gap-3">
                                <div className="grid h-9 w-9 place-items-center rounded-full bg-indigo-600 text-sm font-extrabold text-white">
                                    {review.reviewerName.slice(0, 1)}
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-slate-900">{review.reviewerName}</p>
                                    <Stars value={review.rating} />
                                </div>
                            </div>
                            <p className="mt-3 text-sm text-slate-600">“{review.comment}”</p>
                        </div>
                    ))}
                </div>
            </Section>
        </div>
    )
}

export default ProductDetails
