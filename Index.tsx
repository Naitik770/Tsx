"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "/components/ui/card";
import { Button } from "/components/ui/button";

interface Product {
  id: number;
  name: string;
  price: number;
  category: string;
  inWishlist: boolean;
  inCart: boolean;
}

const JewelleryShop = () => {
  const [products, setProducts] = useState<Product[]>([
    {
      id: 1,
      name: "Diamond Solitaire Ring",
      price: 2999,
      category: "Rings",
      inWishlist: false,
      inCart: false
    },
    {
      id: 2,
      name: "Pearl Drop Earrings",
      price: 899,
      category: "Earrings",
      inWishlist: false,
      inCart: false
    },
    {
      id: 3,
      name: "Gold Chain Necklace",
      price: 1599,
      category: "Necklaces",
      inWishlist: false,
      inCart: false
    },
    {
      id: 4,
      name: "Emerald Tennis Bracelet",
      price: 2499,
      category: "Bracelets",
      inWishlist: false,
      inCart: false
    },
    {
      id: 5,
      name: "Sapphire Pendant Set",
      price: 1899,
      category: "Sets",
      inWishlist: false,
      inCart: false
    },
    {
      id: 6,
      name: "Rose Gold Bangle",
      price: 699,
      category: "Bracelets",
      inWishlist: false,
      inCart: false
    }
  ]);

  const [cartItems, setCartItems] = useState<Product[]>([]);
  const [wishlistItems, setWishlistItems] = useState<Product[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [currentView, setCurrentView] = useState<"shop" | "wishlist" | "cart">("shop");

  useEffect(() => {
    const savedCart = localStorage.getItem("jewelleryCart");
    const savedWishlist = localStorage.getItem("jewelleryWishlist");
    
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
    if (savedWishlist) {
      setWishlistItems(JSON.parse(savedWishlist));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("jewelleryCart", JSON.stringify(cartItems));
    localStorage.setItem("jewelleryWishlist", JSON.stringify(wishlistItems));
  }, [cartItems, wishlistItems]);

  const toggleWishlist = (productId: number) => {
    setProducts(prev => prev.map(product => 
      product.id === productId 
        ? { ...product, inWishlist: !product.inWishlist }
        : product
    ));

    const product = products.find(p => p.id === productId);
    if (product) {
      if (wishlistItems.some(item => item.id === productId)) {
        setWishlistItems(prev => prev.filter(item => item.id !== productId));
      } else {
        setWishlistItems(prev => [...prev, { ...product, inWishlist: true }]);
      }
    }
  };

  const addToCart = (productId: number) => {
    setProducts(prev => prev.map(product => 
      product.id === productId 
        ? { ...product, inCart: true }
        : product
    ));

    const product = products.find(p => p.id === productId);
    if (product && !cartItems.some(item => item.id === productId)) {
      setCartItems(prev => [...prev, { ...product, inCart: true }]);
    }
  };

  const removeFromCart = (productId: number) => {
    setProducts(prev => prev.map(product => 
      product.id === productId 
        ? { ...product, inCart: false }
        : product
    ));
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };

  const categories = ["All", "Rings", "Earrings", "Necklaces", "Bracelets", "Sets"];
  const filteredProducts = activeCategory === "All" 
    ? products 
    : products.filter(product => product.category === activeCategory);

  const whatsappMessage = (product?: Product) => {
    const message = product 
      ? `Hello! I'm interested in purchasing the ${product.name} for $${product.price}. Can you provide more details?`
      : `Hello! I'm interested in your jewellery collection. Can you send me your catalog?`;
    
    const phoneNumber = "1234567890"; // Replace with actual WhatsApp number
    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white border-b border-amber-100 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-2xl font-serif font-bold text-amber-800"
            >
              Luxe Jewels
            </motion.div>
            
            <div className="hidden md:flex space-x-8">
              {["Home", "Collections", "About", "Testimonials", "Contact"].map((item) => (
                <button key={item} className="text-amber-700 hover:text-amber-900 transition-colors">
                  {item}
                </button>
              ))}
            </div>

            <div className="flex items-center space-x-4">
              <button 
                onClick={() => setCurrentView("wishlist")}
                className="relative p-2 text-amber-700 hover:text-amber-900 transition-colors"
              >
                <span className="absolute -top-1 -right-1 bg-amber-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">
                  {wishlistItems.length}
                </span>
                ♡
              </button>
              <button 
                onClick={() => setCurrentView("cart")}
                className="relative p-2 text-amber-700 hover:text-amber-900 transition-colors"
              >
                <span className="absolute -top-1 -right-1 bg-amber-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">
                  {cartItems.length}
                </span>
                🛒
              </button>
              <button 
                onClick={() => setCurrentView("shop")}
                className="hidden md:block text-amber-700 hover:text-amber-900 transition-colors px-4 py-2 border border-amber-200 rounded-lg"
              >
                Shop
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-gradient-to-r from-amber-50 to-amber-100 overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center z-10 px-4"
        >
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-amber-900 mb-4">
            Timeless Elegance
          </h1>
          <p className="text-xl md:text-2xl text-amber-700 mb-8 max-w-2xl mx-auto">
            Discover our exquisite collection of handcrafted jewellery pieces that embody luxury and sophistication
          </p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button 
              className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-3 text-lg"
              onClick={() => window.open(whatsappMessage(), '_blank')}
            >
              Shop on WhatsApp
            </Button>
          </motion.div>
        </motion.div>
        
        {/* Animated floating elements */}
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-8 h-8 bg-amber-200 rounded-full opacity-50"
        />
        <motion.div
          animate={{ y: [0, -30, 0] }}
          transition={{ duration: 4, repeat: Infinity, delay: 1 }}
          className="absolute bottom-1/4 right-1/4 w-6 h-6 bg-amber-300 rounded-full opacity-30"
        />
      </section>

      {/* Back Button for Wishlist and Cart Views */}
      {currentView !== "shop" && (
        <section className="py-8 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <button
              onClick={() => setCurrentView("shop")}
              className="flex items-center text-amber-600 hover:text-amber-800 transition-colors"
            >
              ← Back to Shop
            </button>
          </div>
        </section>
      )}

      {/* Wishlist View */}
      {currentView === "wishlist" && (
        <section className="py-12 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-serif font-bold text-amber-900 mb-8 text-center">
              Your Wishlist
            </h2>
            {wishlistItems.length === 0 ? (
              <div className="text-center text-amber-600 py-12">
                <p className="text-lg mb-4">Your wishlist is empty</p>
                <Button onClick={() => setCurrentView("shop")}>
                  Start Shopping
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {wishlistItems.map((product) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="group"
                  >
                    <Card className="bg-white border border-amber-100 overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-1">
                      <div className="relative overflow-hidden">
                        <img 
                          src="https://placeholder-image-service.onrender.com/image/400x400?prompt=Elegant luxury jewellery piece on black velvet background with professional lighting&id=f2fdfd6a-d89d-4e59-854f-0590cdf73b44" 
                          alt={`Premium ${product.name} displayed on velvet background`}
                          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <button
                          onClick={() => toggleWishlist(product.id)}
                          className="absolute top-4 right-4 p-2 bg-red-500 text-white rounded-full hover:scale-110 transition-transform"
                        >
                          ❤️
                        </button>
                      </div>
                      <CardContent className="p-6">
                        <h3 className="font-serif text-xl font-semibold text-amber-900 mb-2">
                          {product.name}
                        </h3>
                        <p className="text-amber-600 mb-4">{product.category}</p>
                        <div className="flex justify-between items-center">
                          <span className="text-2xl font-bold text-amber-700">${product.price}</span>
                          <div className="flex gap-2">
                            <Button 
                              className="bg-amber-600 hover:bg-amber-700"
                              onClick={() => addToCart(product.id)}
                            >
                              Add to Cart
                            </Button>
                            <Button 
                              variant="outline"
                              className="border-green-200 text-green-700"
                              onClick={() => window.open(whatsappMessage(product), '_blank')}
                            >
                              WhatsApp
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* Cart View */}
      {currentView === "cart" && (
        <section className="py-12 px-4 bg-white">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-serif font-bold text-amber-900 mb-8 text-center">
              Your Shopping Cart
            </h2>
            {cartItems.length === 0 ? (
              <div className="text-center text-amber-600 py-12">
                <p className="text-lg mb-4">Your cart is empty</p>
                <Button onClick={() => setCurrentView("shop")}>
                  Start Shopping
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-8">
                {cartItems.map((product) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col md:flex-row items-center gap-6 p-6 border border-amber-100 rounded-lg"
                  >
                    <img 
                      src="https://placeholder-image-service.onrender.com/image/200x200?prompt=Elegant luxury jewellery piece&id=f2fdfd6a-d89d-4e59-854f-0590cdf73b44" 
                      alt={`Premium ${product.name}`}
                      className="w-24 h-24 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="font-serif text-xl font-semibold text-amber-900 mb-2">
                        {product.name}
                      </h3>
                      <p className="text-amber-600">{product.category}</p>
                    </div>
                    <div className="text-2xl font-bold text-amber-700">${product.price}</div>
                    <Button 
                      variant="outline" 
                      className="border-amber-200 text-amber-700"
                      onClick={() => removeFromCart(product.id)}
                    >
                      Remove
                    </Button>
                  </motion.div>
                ))}
                <div className="flex justify-between items-center p-6 bg-amber-50 rounded-lg mt-8">
                  <div className="text-xl font-bold text-amber-900">
                    Total: ${cartItems.reduce((total, item) => total + item.price, 0)}
                  </div>
                  <Button 
                    className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg"
                    onClick={() => window.open(whatsappMessage(), '_blank')}
                  >
                    Checkout via WhatsApp
                  </Button>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Shop View (Main Products) */}
      {currentView === "shop" && (
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-serif font-bold text-amber-900 mb-4">
              Featured Collections
            </h2>
            <p className="text-amber-600 text-lg">Handpicked luxury pieces for the discerning</p>
          </motion.div>

          {/* Category Filters */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full transition-all ${
                  activeCategory === category
                    ? "bg-amber-600 text-white"
                    : "bg-white text-amber-700 border border-amber-200 hover:bg-amber-50"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Card className="bg-white border border-amber-100 overflow-hidden hover:shadow-xl transition-all duration-300">
                  <div className="relative overflow-hidden">
                    <img 
                      src="https://placeholder-image-service.onrender.com/image/400x400?prompt=Elegant luxury jewellery piece on black velvet background with professional lighting&id=f2fdfd6a-d89d-4e59-854f-0590cdf73b44" 
                      alt={`Premium ${product.name} displayed on velvet background`}
                      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <button
                      onClick={() => toggleWishlist(product.id)}
                      className={`absolute top-4 right-4 p-2 rounded-full ${
                        product.inWishlist ? "bg-red-500 text-white" : "bg-white/80 text-amber-600"
                      } hover:scale-110 transition-transform`}
                    >
                      {product.inWishlist ? "❤️" : "♡"}
                    </button>
                  </div>
                  
                  <CardContent className="p-6">
                    <h3 className="font-serif text-xl font-semibold text-amber-900 mb-2">
                      {product.name}
                    </h3>
                    <p className="text-amber-600 mb-4">{product.category}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-amber-700">${product.price}</span>
                      <div className="flex gap-2">
                        {product.inCart ? (
                          <Button 
                            variant="outline" 
                            className="border-amber-200 text-amber-700"
                            onClick={() => removeFromCart(product.id)}
                          >
                            Remove
                          </Button>
                        ) : (
                          <Button 
                            className="bg-amber-600 hover:bg-amber-700"
                            onClick={() => addToCart(product.id)}
                          >
                            Add to Cart
                          </Button>
                        )}
                        <Button 
                          variant="outline"
                          className="border-green-200 text-green-700"
                          onClick={() => window.open(whatsappMessage(product), '_blank')}
                        >
                          WhatsApp
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      )}
      
      {/* About Section */}
      <section className="py-20 bg-amber-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
            >
              <h2 className="text-4xl font-serif font-bold text-amber-900 mb-6">
                Craftsmanship & Heritage
              </h2>
              <p className="text-amber-700 text-lg leading-relaxed mb-4">
                For over three generations, Luxe Jewels has been synonymous with exceptional craftsmanship 
                and timeless elegance. Each piece is meticulously handcrafted by our master artisans.
              </p>
              <p className="text-amber-700 text-lg leading-relaxed">
                We source only the finest materials and precious stones, ensuring every creation meets 
                our uncompromising standards of quality and beauty.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="relative"
            >
              <img 
                src="https://placeholder-image-service.onrender.com/image/600x400?prompt=Elegant jewellery workshop with artisan crafting premium pieces&id=f2fdfd6a-d89d-4e59-854f-0590cdf73b44" 
                alt="Master artisan crafting luxury jewellery in elegant workshop setting"
                className="rounded-lg shadow-2xl"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-serif font-bold text-amber-900 mb-4">
              Client Testimonials
            </h2>
          </motion.div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((item) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="text-center"
              >
                <div className="bg-amber-50 p-8 rounded-lg">
                  <div className="text-amber-400 text-4xl mb-4">"</div>
                  <p className="text-amber-700 mb-4">
                    The quality and craftsmanship exceeded my expectations. The WhatsApp ordering process was seamless!
                  </p>
                  <div className="font-semibold text-amber-900">Sarah M.</div>
                  <div className="text-amber-600 text-sm">Verified Customer</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gradient-to-br from-amber-900 to-amber-800 text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
          >
            <h2 className="text-4xl font-serif font-bold mb-4">Ready to Elevate Your Style?</h2>
            <p className="text-amber-100 text-xl mb-8 max-w-2xl mx-auto">
              Connect with us directly on WhatsApp for personalized service and expert guidance
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg"
                onClick={() => window.open(whatsappMessage(), '_blank')}
              >
                💬 Chat on WhatsApp
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-amber-950 text-amber-200 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="text-2xl font-serif font-bold mb-4">Luxe Jewels</div>
          <p className="mb-4">Crafting Timeless Elegance Since 1985</p>
          <p className="text-amber-400">© 2024 Luxe Jewels. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default JewelleryShop;
