export interface Product {
    id: number
    title: string
    thumbnail: string
    category: string
    price: number
    rating: number
    description: string
    brand: string
    discountPercentage: number
    stock: number
    availabilityStatus: string
    images: string[]
    sku: string
    weight: number
    minimumOrderQuantity: number
    returnPolicy: string
    shippingInformation: string
    warrantyInformation: string
    dimensions: {
        width: number
        height: number
        depth: number
    }
    tags: string[]
    reviews: {
        reviewerName: string
        rating: number
        comment: string
    }[]
    meta: {
        createdAt: string
        updatedAt: string
        barcode: string
        qrCode: string
    }
}