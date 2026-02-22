import React, { useEffect, useState } from "react";
import { axiosinstance } from "../config/axiosinstance";

const Women = () => {
  const [products, setProducts] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const categories = ["All", "New In", "Dresses", "Tops", "Jeans", "Denim"];

  const getAllProducts = async () => {
    try {
  // backend returns all products at GET /api/products — we'll fetch all and filter client-side
  let res = await axiosinstance.get("products");
      if (res) {
        setProducts(res.data.products);
      }
    } catch (error) {
      console.log("error in pro apis", error);
    }
  };

  useEffect(() => {
    getAllProducts();
  }, []);

  const filteredProducts = selectedCategory === "All" 
    ? products 
    : products.filter(p => p.subCategory?.toLowerCase() === selectedCategory.toLowerCase());

  return (
    <div className="font-sans bg-white min-h-screen">
  <section className="relative h-screen w-full overflow-hidden flex items-center justify-center bg-cover bg-center bg-no-repeat " 
     style={{ backgroundImage: "url('https://imgs.search.brave.com/-5J3w4xmjYH1XmqxEjifSbErHx7jWGGbE8BkysUP-JY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvNDY4/ODU2MzYyL3Bob3Rv/L2gtbS1zaG9wLW9u/LWVtcm91LXN0cmVl/dC1pbi1hdGhlbnMt/Z3JlZWNlLmpwZz9z/PTYxMng2MTImdz0w/Jms9MjAmYz1KSkRa/RFN5Q1lGd3FuSnNK/Z2ltb2ZEVGI2Qm00/YmZPWmF4N2JqY25x/MDBJPQ')" }}> {/* Use your screenshot hero image */}

        {/* Main Promotion Text - Pixel-perfect match */}
        <div className="absolute bottom-32 left-1/2 transform -translate-x-1/2 text-center text-white z-10 px-8 max-w-2xl">
          <h1 className="text-7xl md:text-8xl xl:text-9xl font-black uppercase leading-tight mb-6 drop-shadow-2xl tracking-wider">
            FLAT 14% OFF
          </h1>
          <p className="text-4xl md:text-5xl xl:text-6xl font-light uppercase mb-12 drop-shadow-xl">
            Valentine's Special
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-white text-black px-12 py-5 text-xl font-semibold rounded-full hover:bg-gray-100 transition-all duration-300 shadow-2xl">
              Shop Now
            </button>
            <span className="text-lg opacity-90">*T&Cs Apply</span>
          </div>
        </div>

        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent z-5" />
      </section>

      {/* Products Section - Below hero */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 py-20">
        {/* Category Tabs */}
        <nav className="flex flex-wrap gap-4 mb-16 justify-center lg:justify-start">
          {categories.map(cat => (
            <button 
              key={cat}
              className={`px-8 py-4 border-2 border-gray-300 rounded-full text-lg font-semibold transition-all duration-300 hover:shadow-xl ${
                selectedCategory === cat 
                  ? "bg-black text-white border-black shadow-lg" 
                  : "text-gray-700 hover:bg-gray-50"
              }`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </nav>

        {/* Product Grid - H&M style */}
        <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
          {filteredProducts.map((product) => (
            <div 
              key={product._id} 
              className="group bg-white border rounded-2xl overflow-hidden hover:shadow-2xl hover:-translate-y-3 transition-all duration-500"
            >
              <div className="relative h-64 md:h-72 overflow-hidden">
                <img 
                  src={product.image || "/placeholder.jpg"}
                  alt={product.productName}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  loading="lazy"
                />
                <button className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 bg-black/90 text-white px-4 py-2 rounded-full text-sm transition-all duration-300 backdrop-blur">
                  Quick view
                </button>
              </div>
              <div className="p-6">
                <h3 className="text-base font-semibold text-gray-900 line-clamp-2 mb-3">
                  {product.productName}
                </h3>
                <p className="text-2xl font-bold text-gray-900 mb-5">
                  {product.price && typeof product.price === 'object'
                    ? `${product.price.currency} ${product.price.amount}`
                    : (product.price || "$29.99")
                  }
                </p>
                <button className="w-full bg-black text-white py-4 px-6 rounded-xl text-base font-semibold hover:bg-gray-900 transition-all duration-300 shadow-lg hover:shadow-xl">
                  Add to bag
                </button>
              </div>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};

export default Women;
