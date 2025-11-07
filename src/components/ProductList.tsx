// import { wixClientServer } from "@/lib/wixClientServer";
// import { products } from "@wix/stores";
// import Image from "next/image";
// import Link from "next/link";
// import DOMPurify from "isomorphic-dompurify";

// const ProductList = async ({
//   categoryId,
//   searchParams,
//   limit,
// }: {
//   categoryId: string;
//   limit?: number;
//   searchParams?: any;
// }) => {
//   const wixClient = await wixClientServer();

//   const response = await wixClient.products
//     .queryProducts()
//     .eq("collectionIds", categoryId)
//     .limit(limit || 20)
//     .find();

//   console.log(response.items[0]);
//   return (
//     <div className=" mt-12 flex gap-x-8 gap-y-16 justify-between flex-wrap">
//       {response.items.map((product: products.Product) => (
//         <Link
//           href={"/" + product.slug}
//           className="w-full flex flex-col gap-4 sm:w-[45%] lg:w-[22%]"
//           key={product._id}
//         >
//           <div className="relative w-full h-80">
//             <Image
//               src={product.media?.mainMedia?.image?.url || "/product.png"}
//               alt=""
//               fill
//               sizes="25vw"
//               className="absolute object-cover rounded-md z-10 hover:opacity-0 transition-opacity easy duration-500"
//             />
//             {product.media?.items && (
//               <Image
//                 src={product.media?.items[1].image?.url || "/product.png"}
//                 alt=""
//                 fill
//                 sizes="25vw"
//                 className="absolute object-cover rounded-md "
//               />
//             )}
//           </div>
//           <div className="flex justify-between">
//             <span className="font-medium">{product.name}</span>
//             <span className="font-semibold">
//               {product.priceData?.formatted?.price ||
//                 product.price?.formatted?.price ||
//                 "N/A"}
//             </span>
//           </div>
//           <div className="min-h-[20px]">
//             {" "}
//             {/* Reduced height */}
//             {product.additionalInfoSections && (
//               <div
//                 className="text-sm text-gray-500"
//                 dangerouslySetInnerHTML={{
//                   __html: DOMPurify.sanitize(
//                     product.additionalInfoSections?.find(
//                       (section: any) => section.title === "shortDesc"
//                     )?.description || ""
//                   ),
//                 }}
//               ></div>
//             )}
//           </div>
//           <button className="rounded-2xl ring-1 ring-light-primary text-lama w-max py-2 px-4 text-sm  hover:bg-light-primary ">
//             Add to cart
//           </button>
//         </Link>
//       ))}
//     </div>
//   );
// };
// export default ProductList;

import { wixClientServer } from "@/lib/wixClientServer";
import { products } from "@wix/stores";
import ProductCard from "./ProductCard";

const ProductList = async ({
  categoryId,
  searchParams,
  limit,
}: {
  categoryId: string;
  limit?: number;
  searchParams?: any;
}) => {
  const wixClient = await wixClientServer();

  const response = await wixClient.products
    .queryProducts()
    .eq("collectionIds", categoryId)
    .limit(limit || 20)
    .find();

  return (
    <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 ">
      {response.items.map((product: products.Product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;
