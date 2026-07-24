export default function ProductSearch() {
  return (
    <div className="mx-auto max-w-2xl">
      <input
        type="text"
        placeholder="🔍 Search dresses, mukut, mala..."
        className="w-full rounded-xl border border-gray-300 px-5 py-4 outline-none transition focus:border-orange-500"
      />
    </div>
  );
}