import Image from "next/image";

type FakeStoreProduct = {
  id: number;
  title: string;
  price: number;
  category: string;
  image: string;
};

export default async function Home() {
  const res = await fetch("https://fakestoreapi.com/products", {
    cache: "no-store",
  });

  const data = (await res.json()) as FakeStoreProduct[];

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <header className="mb-10">
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">
            Storefront
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            รายการสินค้าทั้งหมดจาก FakeStore API
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {data.map((item) => (
            <article
              key={item.id}
              className="bg-white flex flex-col rounded-2xl border border-gray-200 p-5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all duration-200"
            >
              {/* ส่วนรูปภาพที่ใช้ next/image */}
              <div className="aspect-square w-full relative mb-5 bg-white rounded-xl overflow-hidden p-4 flex items-center justify-center">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-contain mix-blend-multiply p-4"
                  priority={false}
                />
              </div>

              {/* ส่วนเนื้อหา (เปลี่ยน flex-grow เป็น grow) */}
              <div className="flex flex-col grow">
                <span className="text-xs font-semibold text-blue-600 uppercase tracking-wider mb-2">
                  {item.category}
                </span>
                
                <h2 className="text-sm font-medium text-gray-800 line-clamp-2 mb-4 leading-snug">
                  {item.title}
                </h2>

                <div className="mt-auto flex items-center justify-between">
                  <span className="text-lg font-bold text-gray-900">
                    ${item.price.toFixed(2)}
                  </span>
                  <button className="text-xs font-medium bg-gray-900 text-white px-3 py-1.5 rounded-lg hover:bg-gray-800 transition-colors">
                    Add to cart
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}