import { getProducts } from "@/libs/actions";
import ProductCard from "../ProductCard";
import Link from "next/link";
import Image from "next/image";

const Clothes = async () => {
    const category = "Clothes"
    const allProducts = await getProducts()

    const filterProducts = allProducts.filter((product: ProductType) =>
        product.category.includes(category)
    )

    const products = filterProducts.slice(0, 10)

    return (
        <div>
            <Link href={`/products/productCategory/${category}`} >
                <Image src="/cloths.avif" alt="clothes" width={1000} height={1000} className="w-full h-500px mix-blend-multiply my-10" />
            </Link>
            <div className="flex items-center">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 mx-auto gap-6 mt-10">
                    {
                        products.map((product: ProductType) => (
                            <ProductCard key={product._id} product={product} />
                        ))
                    }
                </div>
            </div>
            <div className="flex justify-end my-5">
                <Link href={`/products/productCategory/${category}`} className=" underline text-blue-500 w-fit hover:bg-slate-200 px-2" >Show more</Link>
            </div>

        </div>
    )
}
export const dynamic = "force-dynamic"
export default Clothes;