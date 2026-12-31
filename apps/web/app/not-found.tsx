import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-page py-28 max-w-xl text-center">
      <p className="eyebrow mb-3">404</p>
      <h1 className="font-serif text-4xl mb-4">This track skipped</h1>
      <p className="text-stone-500 mb-10">That page isn&rsquo;t on the setlist. Head back to the shop and pick another.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/shop" className="btn-primary">
          Back to Shop
        </Link>
        <Link href="/" className="btn-secondary">
          Home
        </Link>
      </div>
    </div>
  );
}
