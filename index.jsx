import React, { useEffect, useState } from "react";
import { Card, CardContent, CardHeader } from "../components/SimpleUI";
import { Button, Input, Textarea } from "../components/SimpleUI";
import { motion } from "framer-motion";
import { ShoppingCart, Phone, Mail, X } from "lucide-react";

export default function CrustimoSite() {
  const productsData = [
    { id: 1, name: "Brown Gold Bread", desc: "Multigrain, high-fiber loaf", price: 55, img: "/images/brown-gold.jpg" },
    { id: 2, name: "Milk Bread", desc: "Soft, pillowy sandwich bread", price: 45, img: "/images/milk-bread.jpg" },
    { id: 3, name: "Sweet Bun", desc: "Buttery & lightly sweet", price: 25, img: "/images/sweet-bun.jpg" },
  ];

  const [products] = useState(productsData);
  const [cart, setCart] = useState(() => {
    try {
      const raw = localStorage.getItem("crustimo_cart");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [orderForm, setOrderForm] = useState({ name: "", phone: "", address: "", details: "" });
  const [showCart, setShowCart] = useState(false);
  const [email, setEmail] = useState("");
  const year = new Date().getFullYear();

  useEffect(() => {
    localStorage.setItem("crustimo_cart", JSON.stringify(cart));
  }, [cart]);

  function addToCart(product) {
    setCart((c) => {
      const found = c.find((i) => i.id === product.id);
      if (found) return c.map((i) => (i.id === product.id ? { ...i, qty: i.qty + 1 } : i));
      return [...c, { ...product, qty: 1 }];
    });
    setShowCart(true);
  }

  function removeFromCart(id) {
    setCart((c) => c.filter((i) => i.id !== id));
  }

  function updateQty(id, qty) {
    if (qty < 1) return;
    setCart((c) => c.map((i) => (i.id === id ? { ...i, qty } : i)));
  }

  function cartTotal() {
    return cart.reduce((s, p) => s + p.price * p.qty, 0);
  }

  function subscribeProduct(product) {
    const msg = `Subscribe request for ${product.name} - please contact me at ${orderForm.phone || "[phone]"}`;
    window.open(`https://wa.me/916382911596?text=${encodeURIComponent(msg)}`, "_blank");
  }

  function handleInputChange(e) {
    const { name, value } = e.target;
    setOrderForm((s) => ({ ...s, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const minimum = cart.length > 0;
    if (!minimum) {
      alert("Please add at least one product to cart before ordering.");
      return;
    }
    if (!orderForm.name || !orderForm.phone || !orderForm.address) {
      alert("Please fill name, phone and address.");
      return;
    }
    const items = cart.map((p) => `${p.qty} x ${p.name}`).join("; ");
    const message = `Order from ${orderForm.name}%0APhone: ${orderForm.phone}%0AAddress: ${orderForm.address}%0AItems: ${items}%0ATotal: ₹${cartTotal()}`;
    window.open(`https://wa.me/916382911596?text=${encodeURIComponent(message)}`, "_blank");
    setOrderForm({ name: "", phone: "", address: "", details: "" });
    setCart([]);
    setShowCart(false);
  }

  function quickOrder() {
    if (!cart.length) {
      alert("Your cart is empty.");
      return;
    }
    const items = cart.map((p) => `${p.qty} x ${p.name}`).join(", ");
    const message = `Hi, I want to order: ${items}. Total ₹${cartTotal()}. My name: ${orderForm.name || "[name]"}, phone: ${orderForm.phone || "[phone]"}`;
    window.open(`https://wa.me/916382911596?text=${encodeURIComponent(message)}`, "_blank");
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-amber-50 to-white text-slate-900">
      <header className="max-w-6xl mx-auto p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-yellow-400 to-amber-700 flex items-center justify-center shadow-lg">
            <img src="/logo.png" alt="Crustimo logo" className="w-12 h-12 object-contain"/>
          </div>
          <div>
            <h1 className="text-2xl font-extrabold">CRUSTIMO</h1>
            <p className="text-sm text-slate-600">Freshness in Every Slice</p>
          </div>
        </div>
        <nav className="hidden md:flex gap-6 items-center text-sm text-slate-700">
          <a href="#products" className="hover:text-amber-700">Products</a>
          <a href="#about" className="hover:text-amber-700">About</a>
          <a href="#order" className="hover:text-amber-700">Order</a>
          <a href="#contact" className="hover:text-amber-700">Contact</a>
          <div className="flex items-center gap-2">
            <Button variant="ghost" onClick={() => setShowCart((s) => !s)}>
              <div className="flex items-center gap-2"><ShoppingCart size={16} /> Cart ({cart.reduce((s, i) => s + i.qty, 0)})</div>
            </Button>
            <Button className="ml-2" onClick={() => (window.location.hash = "#order")}>Order Now</Button>
          </div>
        </nav>
      </header>

      <section className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-8 px-6 py-12">
        <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.6 }} className="flex-1">
          <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">Artisan bread, baked fresh every morning</h2>
          <p className="mt-4 text-slate-600">Crustimo brings premium, healthy and delicious breads — from Brown Gold multigrain to soft Milk Bread. Order for home delivery or subscribe for daily fresh supplies.</p>

          <div className="mt-6 flex gap-3">
            <Button onClick={() => (window.location.hash = "#order")}>Order Now</Button>
            <Button variant="outline" onClick={() => (window.location.hash = "#products")}>View Menu</Button>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 text-sm text-slate-700">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded bg-amber-100">
                <ShoppingCart size={18} />
              </div>
              <div>
                <div className="font-semibold">Daily Fresh</div>
                <div className="text-xs">Baked every morning at 5 AM</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="p-3 rounded bg-amber-100">
                <Phone size={18} />
              </div>
              <div>
                <div className="font-semibold">Local Delivery</div>
                <div className="text-xs">Fast delivery in nearby areas</div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6 }} className="flex-1">
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <img src="/images/hero-breads.jpg" alt="Fresh breads" className="w-full rounded-lg object-cover h-64" />
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="p-3 rounded border">
                <div className="text-sm font-semibold">Subscribe</div>
                <div className="text-xs text-slate-600">Daily home delivery</div>
              </div>
              <div className="p-3 rounded border">
                <div className="text-sm font-semibold">Catering</div>
                <div className="text-xs text-slate-600">Bulk orders & events</div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section id="products" className="max-w-6xl mx-auto px-6 py-8">
        <h3 className="text-2xl font-bold">Our Products</h3>
        <p className="text-slate-600 mt-2">Handmade, wholesome, and baked fresh every day.</p>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {products.map((p) => (
            <Card key={p.id} className="overflow-hidden">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="font-semibold">{p.name}</div>
                    <div className="text-xs text-slate-600">{p.desc}</div>
                  </div>
                  <div className="text-lg font-bold">₹{p.price}</div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mt-3 flex gap-3 items-center">
                  <img src={p.img} alt={p.name} className="w-20 h-14 rounded object-cover" />
                  <div className="flex-1 flex gap-2 justify-end">
                    <Button onClick={() => addToCart(p)} size="sm">Add</Button>
                    <Button variant="outline" size="sm" onClick={() => subscribeProduct(p)}>Subscribe</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="about" className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
          <div>
            <h3 className="text-2xl font-bold">About Crustimo</h3>
            <p className="mt-3 text-slate-600">Crustimo started with a simple idea: bake premium bread with honest ingredients and deliver it fresh every morning. We focus on nutrition, taste, and consistency.</p>

            <ul className="mt-4 text-sm space-y-2 text-slate-700">
              <li>• Daily fresh baking</li>
              <li>• No preservatives</li>
              <li>• Locally sourced grains</li>
            </ul>
          </div>
          <div>
            <img src="/images/about-kitchen.jpg" alt="Bakery kitchen" className="rounded-lg shadow-lg w-full h-64 object-cover" />
          </div>
        </div>
      </section>

      <section id="order" className="max-w-4xl mx-auto px-6 py-12">
        <h3 className="text-2xl font-bold">Place an Order</h3>
        <p className="text-slate-600 mt-2">Fill the form and we'll contact you to confirm delivery time.</p>

        <form onSubmit={handleSubmit} className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input name="name" value={orderForm.name} onChange={handleInputChange} placeholder="Full name" />
          <Input name="phone" value={orderForm.phone} onChange={handleInputChange} placeholder="Phone number" />
          <Input name="address" value={orderForm.address} onChange={handleInputChange} placeholder="Delivery address (with pincode)" className="md:col-span-2" />
          <Textarea name="details" value={orderForm.details} onChange={handleInputChange} placeholder="Order details (e.g., 2x Brown Gold, 3x Milk Bread)" className="md:col-span-2" />
          <div className="md:col-span-2 flex gap-3">
            <Button type="submit">Send Order</Button>
            <Button variant="outline" type="button" onClick={() => window.location.href = 'tel:+91'}>Call Us</Button>
            <Button variant="ghost" onClick={quickOrder}>Quick WhatsApp</Button>
          </div>
        </form>
      </section>

      <footer id="contact" className="bg-amber-50 mt-12 py-8">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <h4 className="font-bold">CRUSTIMO</h4>
            <p className="text-sm text-slate-700">Freshness In Every Slice</p>
            <p className="text-sm mt-2">Address: ______________</p>
          </div>

          <div>
            <h4 className="font-semibold">Contact</h4>
            <p className="text-sm flex items-center gap-2"><Phone size={14} /> +91 ________</p>
            <p className="text-sm flex items-center gap-2"><Mail size={14} /> hello@crustimo.com</p>
          </div>

          <div>
            <h4 className="font-semibold">Subscribe</h4>
            <p className="text-sm">Get weekly offers & launch news</p>
            <div className="mt-3 flex gap-2">
              <Input placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} />
              <Button onClick={() => alert(`Subscribed ${email || "(no email)"}`)}>Subscribe</Button>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-6 text-xs text-slate-500 mt-6">© {year} CRUSTIMO. All rights reserved.</div>
      </footer>

      {showCart && (
        <div className="fixed right-6 bottom-6 w-96 bg-white rounded-xl shadow-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="font-semibold flex items-center gap-2"><ShoppingCart /> Your Cart</div>
            <button onClick={() => setShowCart(false)} className="p-1 rounded hover:bg-slate-100"><X /></button>
          </div>
          <div className="max-h-64 overflow-y-auto">
            {cart.length === 0 && <div className="text-sm text-slate-500">Cart is empty</div>}
            {cart.map((item) => (
              <div key={item.id} className="flex items-center gap-3 py-2 border-b">
                <img src={item.img} alt={item.name} className="w-14 h-12 object-cover rounded" />
                <div className="flex-1 text-sm">
                  <div className="font-medium">{item.name}</div>
                  <div className="text-xs text-slate-600">₹{item.price} x {item.qty}</div>
                  <div className="mt-1 flex items-center gap-2">
                    <button onClick={() => updateQty(item.id, item.qty - 1)} className="px-2 rounded border">-</button>
                    <div className="px-2">{item.qty}</div>
                    <button onClick={() => updateQty(item.id, item.qty + 1)} className="px-2 rounded border">+</button>
                    <button onClick={() => removeFromCart(item.id)} className="ml-2 text-xs text-red-600">Remove</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3">
            <div className="flex items-center justify-between text-sm font-semibold">Total <div>₹{cartTotal()}</div></div>
            <div className="mt-3 flex gap-2">
              <Button onClick={quickOrder} className="flex-1">Order via WhatsApp</Button>
              <Button variant="outline" onClick={() => (window.location.hash = "#order")}>Checkout</Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}