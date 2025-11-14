export default function ProductCard({ product }) {
  return (
    <div className="bg-white p-3 rounded shadow">
      <img src={product.image} alt={product.name} className="w-full h-40 object-cover rounded" />
      <h3 className="font-semibold mt-2">{product.name}</h3>
      <div className="text-sm text-gray-600">{product.category}</div>
      <div className="font-bold mt-1">₹{product.price}</div>
    </div>
  );
}
