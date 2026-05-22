import Link from "next/link";
import Image from "next/image";
import { listProducts } from "@/lib/db/products";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { DeleteProductButton } from "@/components/admin/DeleteProductButton";
import { formatPrice } from "@/lib/utils";

export default async function AdminProductsPage() {
  const products = await listProducts({ sort: "newest" });

  return (
    <>
      <AdminPageHeader
        title="Products"
        description={`${products.length} products in catalog`}
        action={
          <Link
            href="/admin/products/new"
            className="inline-flex rounded-full bg-stone-900 px-6 py-2.5 text-xs font-medium uppercase tracking-wider text-white hover:bg-[#b76e79]"
          >
            Add product
          </Link>
        }
      />

      <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] text-left text-sm">
            <thead>
              <tr className="border-b bg-stone-50 text-xs uppercase tracking-wider text-stone-500">
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => {
                const img = product.images[0];
                return (
                  <tr key={product._id} className="border-b border-stone-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="relative h-12 w-10 shrink-0 overflow-hidden rounded-lg bg-stone-100">
                          {img ? (
                            <Image
                              src={img.url}
                              alt=""
                              fill
                              className="object-cover"
                              sizes="40px"
                            />
                          ) : null}
                        </div>
                        <div>
                          <p className="font-medium text-stone-800 line-clamp-1">
                            {product.name}
                          </p>
                          {product.featured ? (
                            <span className="text-[10px] uppercase tracking-wider text-[#b76e79]">
                              Featured
                            </span>
                          ) : null}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 capitalize text-stone-600">
                      {product.category}
                    </td>
                    <td className="px-4 py-3">{formatPrice(product.price)}</td>
                    <td className="px-4 py-3">
                      <span
                        className={
                          product.inStock
                            ? "text-emerald-600"
                            : "text-stone-400"
                        }
                      >
                        {product.inStock ? "In stock" : "Out"}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Link
                          href={`/admin/products/${product._id}/edit`}
                          className="text-xs font-medium text-[#b76e79] hover:underline"
                        >
                          Edit
                        </Link>
                        <DeleteProductButton
                          productId={product._id}
                          productName={product.name}
                        />
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {products.length === 0 ? (
          <p className="p-8 text-center text-sm text-stone-500">
            No products yet.{" "}
            <Link href="/admin/products/new" className="text-[#b76e79] hover:underline">
              Add your first product
            </Link>
          </p>
        ) : null}
      </div>
    </>
  );
}
