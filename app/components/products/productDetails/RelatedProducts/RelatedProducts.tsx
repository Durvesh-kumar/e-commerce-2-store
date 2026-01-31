import { getRelatedProducts } from "@/libs/actions";
import ProductCard from "../../ProductCard";

interface RelatedProductsPropes {
    productId: string
}

const RelatedProducts: React.FC<RelatedProductsPropes> = async ({ productId }) => {
    const products = await getRelatedProducts(productId)

    return (
        <>
            {
                products?.length > 0 && (
                    <div className="w-full flex items-center justify-center">
                        {/* <hr className="py-1px bg-gray-900 shadow-md mb-6" /> */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6 mx-auto mt-5">
                            {
                                products?.map((product: ProductType) => (
                                    <ProductCard key={product._id} product={product} />
                                ))
                            }
                        </div>
                    </div>
                )
            }

        </>
    )
}

export default RelatedProducts;