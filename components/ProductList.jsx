import ProductCard from "./ProductCard";

function ProductList({ products }) {
return (
<div className="grid gap-6
grid-cols-1
sm:grid-cols-2
lg:grid-cols-3">
{products.map(product => (
<ProductCard key={product.id} {...product} />
))}
</div>
);
}

export default ProductList;