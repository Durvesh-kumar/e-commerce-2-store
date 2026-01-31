
import ProductCard from "@/app/components/products/ProductCard"
import { categoryProduct } from "@/libs/actions";
import { Metadata } from "next";

export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {

    const category = (await params).category
    const product = (await categoryProduct(category))[0];

    return {
        title: `${category} - Shop`,
        description: product.discription || "Best product available on Shop.",
        openGraph: {
            title: `${product.title} - Shop`,
            description: product.discription || "Best product available on Shop.",
            images: [product.media[0] || "/default-image.jpg"],
            // url: `https://e-Shop.com/products/${product.id},`
            type: "website",
        },

        twitter: {
            card: "summary_large_image",
            title: category,
            description: product.discription || "Best product available on e-Shop.",
            images: [product.media[0] || "/default-image.jpg"],
        }


    }
}

const Category = async ({ params }: { params: Promise<{ category: string }> }) => {
    const category = (await params).category
    const products = await categoryProduct(category)
    return (
        <div className="flex items-center">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 mx-auto gap-6 mt-10">
                {
                    products.map((product: ProductType) => (
                        <ProductCard key={product._id} product={product} />
                    ))
                }
            </div>
        </div>
    )
}

export const dynamic = "force-dynamic";
export default Category;