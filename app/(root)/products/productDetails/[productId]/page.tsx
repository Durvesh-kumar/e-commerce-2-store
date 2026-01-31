import Gallery from "@/app/components/products/productDetails/Gallery";
import ProductInfo from "@/app/components/products/productDetails/ProductInfo";
import RelatedProducts from "@/app/components/products/productDetails/RelatedProducts/RelatedProducts";
import Reviews from "@/app/components/products/productDetails/Reviews";
import { getProductDetails, getReviews } from "@/libs/actions";
import { auth } from "@clerk/nextjs/server";
import { Metadata } from 'next';
import Link from "next/link";

export async function generateMetadata({ params }: { params: Promise<{ productId: string }> }): Promise<Metadata>{
    const product: ProductType = await getProductDetails((await params).productId);
    return {
        title: `${product.title} - Shop`,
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
            title: product.title,
            description: product.discription || "Best product available on e-Shop.",
            images:[product.media[0] || "/default-image.jpg"],
        }


    }
}

const ProductCategory = async ({ params }: { params: Promise<{ productId: string }> }) => {
  const { userId } = await auth();

  const productId = (await params).productId

  const product = await getProductDetails(productId);
  const reviews = await getReviews(productId)
  return (
    <div className="flex flex-col">
      <div className="flex items-start gap-10 justify-center py-10 max-md:flex-col max-md:items-center">
        <Gallery product={product} />
        <ProductInfo product={product} reviews={reviews}/>
      </div>

      <strong className="text-2xl">Related products</strong>

      <RelatedProducts productId={productId} />

      <div className="flex items-center justify-end mt-8">
        <Link
          href={userId ? `/products/productDetails/${productId}/reviews` : "/sign-in"}
          className="px-4 py-1 w-fit border-2 hover:border-black hover:text-black text-white hover:bg-white bg-blue-500 font-bold rounded-lg shadow-lg"
        >Create review</Link>
      </div>

      <Reviews reviews={reviews} />

    </div>
  )
}
export const dynamic = "force-dynamic";
export default ProductCategory;