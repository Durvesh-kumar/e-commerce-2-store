import { getProducts } from "@/libs/actions";
import ProductCard from "../ProductCard";
import Link from "next/link";
import Image from "next/image";

const Watches = async () => {
    const category = "Watches"
    const allProducts = await getProducts();

    const filterProducts = allProducts.filter((product: ProductType) =>
        product.category.includes(category)
    )

    const products = filterProducts.slice(0, 10);

    return (
        <div>
            <Link href={`/products/productCategory/${category}`} >
                <Image src="/89670937352801.573d3df298ad9.jpg" alt="watch" width={1000} height={1000} className="w-full h-600px mix-blend-multiply py-10" />
            </Link>
            <div className="flex items-center justify-center">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 xl:grid-cols-4 2xl:grid-cols-4 mx-auto gap-6 mt-10">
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
export default Watches;
