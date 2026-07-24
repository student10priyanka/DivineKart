export default function ProductFilters() {
  return (
    <aside className="space-y-8 rounded-2xl border p-6 shadow-sm">
      {/* Categories */}
      <div>
        <h3 className="mb-4 text-xl font-bold">
          Categories
        </h3>

        <div className="space-y-3">
          <label className="flex items-center gap-3">
            <input type="checkbox" />
            Dresses
          </label>

          <label className="flex items-center gap-3">
            <input type="checkbox" />
            Mukut
          </label>

          <label className="flex items-center gap-3">
            <input type="checkbox" />
            Mala
          </label>

          <label className="flex items-center gap-3">
            <input type="checkbox" />
            Bansuri
          </label>

          <label className="flex items-center gap-3">
            <input type="checkbox" />
            Jewellery
          </label>
        </div>
      </div>

      {/* Price Filter */}
      <div>
        <h3 className="mb-4 text-xl font-bold">
          Price
        </h3>

        <input
          type="range"
          min="100"
          max="5000"
          className="w-full"
        />

        <p className="mt-2 text-gray-600">
          ₹100 - ₹5000
        </p>
      </div>

      {/* Sort */}
      <div>
        <h3 className="mb-4 text-xl font-bold">
          Sort By
        </h3>

        <select className="w-full rounded-lg border p-3">
          <option>Newest</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
          <option>Best Selling</option>
        </select>
      </div>
    </aside>
  );
}