import React from "react";
import ProductCard from "../components/ProductCard.js";

const products = [
  { id: 1, name: "Solar Panel A", description: "High efficiency, 300W", price: 120, image: "/assets/solar1.jpg", stock: 10 },
  { id: 2, name: "Solar Panel B", description: "Budget friendly, 250W", price: 90, image: "/assets/solar2.jpg", stock: 15 },
  { id: 3, name: "Solar Panel C", description: "Premium quality, 400W", price: 200, image: "/assets/solar3.jpg", stock: 5 },
];

function Home() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}

export default Home;












// import React from "react";
// import { useParams } from "react-router-dom";

// const products = [
//   { id: 1, name: "Solar Panel A", description: "High efficiency, 300W", price: 120, image: "/assets/solar1.jpg", stock: 10 },
//   { id: 2, name: "Solar Panel B", description: "Budget friendly, 250W", price: 90, image: "/assets/solar2.jpg", stock: 15 },
//   { id: 3, name: "Solar Panel C", description: "Premium quality, 400W", price: 200, image: "/assets/solar3.jpg", stock: 5 },
// ];

// function ProductDetail() {
//   const { id } = useParams(); // get product id from URL
//   const product = products.find(p => p.id === parseInt(id));

//   if (!product) {
//     return <div className="p-6 text-center text-red-500">Product not found!</div>;
//   }

//   return (
//     <div className="max-w-4xl mx-auto p-6">
//       <div className="flex flex-col md:flex-row gap-6">
//         <img src={product.image} alt={product.name} className="w-full md:w-1/2 object-cover rounded-lg" />
//         <div className="flex-1">
//           <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
//           <p className="text-gray-700 mb-4">{product.description}</p>
//           <p className="text-xl font-semibold mb-2">Price: ${product.price}</p>
//           <p className="mb-4">Stock: {product.stock}</p>
//           <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700">
//             Buy Now
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ProductDetail;
