
import ProductList from "../components/ProductList";

const products = [
{
id: 1,
name: "Absolut",
price: 3620,
category: "alcohol",
inStock: true,
imageUrl: "https://tse2.mm.bing.net/th/id/OIP.h6ciC2o3zqpHdrXrSDi48AHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
},
{
id: 2,
name: "Smirnoff",
price: 590,
category: "alcohol",
inStock: true,
imageUrl: "https://cdn.shopify.com/s/files/1/0054/5157/9462/products/smifla_1024x1024@2x.jpg?v=1621545717",
},
{
id: 3,
name: "Grey Goose",
price: 2500,
category: "alcohol",
inStock: false,
imageUrl: "https://www.drinkhacker.com/wp-content/uploads/2021/03/grey-goose-scaled.jpg",
},
{
id: 4,
name: "Johnnie Walke",
price: 1290,
category: "alcohol",
inStock: true,
imageUrl: "https://tse2.mm.bing.net/th/id/OIP.JTKX3kc1gvZ9a56xOI4RKQHaHa?rs=1&pid=ImgDetMain&o=7&rm=3",
},
{
id: 5,
name: "Jack Daniel’",
price: 890,
category: "alcohol",
inStock: false,
imageUrl: "https://th.bing.com/th/id/OIP.25yd4NDyIUwxjh7IX6mPAgHaHa?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"
},
{
id: 6,
name: "José Cuervo",
price: 1590,
category: "alcohol",
inStock: true,
imageUrl: "https://th.bing.com/th/id/OIP.LaiwtJAMA45xvgFcCsvGsQHaHa?o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
},
];

function App() {
return (
<div className="max-w-6xl mx-auto p-6">
<h1 className="text-3xl font-bold mb-6">รายการสินค้า</h1>
<ProductList products={products} />
</div>
);
}

export default App;