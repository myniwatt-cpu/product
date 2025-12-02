
// function ProductCard({ name, price, category, inStock, imageUrl }) {
// return (
// <div
// className={`border rounded-lg p-4 shadow hover:shadow-lg transition
// ${!inStock ? "opacity-50" : ""}`}
// >
// <img src={imageUrl} alt={name} className="rounded mb-3 w-full" />

// <h2 className="text-lg font-semibold">{name}</h2>
// <p className="text-gray-600">{category}</p>

// <p className="text-xl font-bold mt-2">{price.toLocaleString()} บาท</p>

// {!inStock && (
// <p className="text-red-500 font-semibold mt-1">สินค้าหมดรอก่อนนะจ๊ะ</p>
// )}
// </div>
// );
// }

// export default ProductCard;
function ProductCard({ name, price, category, inStock, imageUrl }) {
return (
<div
className={`border rounded-lg p-4 shadow transition
transform hover:-translate-y-2 hover:scale-[1.03] hover:shadow-xl
${!inStock ? "opacity-50" : ""}`}
>
<img src={imageUrl} alt={name} className="rounded mb-3 w-full" />

<h2 className="text-lg font-semibold">{name}</h2>
<p className="text-gray-600">{category}</p>

<p className="text-xl font-bold mt-2">{price.toLocaleString()} บาท</p>

{!inStock && (
<p className="text-red-500 font-semibold mt-1">สินค้าหมด</p>
)}
</div>
);
}

export default ProductCard;