import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "../components/ui/button";
import { UtensilsCrossed, ArrowLeft, Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import axios from "axios";

const BACKEND_URL =
  process.env.REACT_APP_BACKEND_URL || "http://127.0.0.1:8000";

const API = `${BACKEND_URL}/api`;


const CartPage = ({ user, logout, setCartCount }) => {
  const navigate = useNavigate();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [placing, setPlacing] = useState(false);

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const response = await axios.get(`${API}/cart/${user.user_id}`);
      setCart(response.data);
      const totalItems = response.data.items.reduce((sum, item) => sum + item.quantity, 0);
      setCartCount(totalItems);
    } catch (error) {
      toast.error("Failed to load cart");
    } finally {
      setLoading(false);
    }
  };

  const updateQuantity = async (menuItemId, newQuantity) => {
    try {
      await axios.post(`${API}/cart/update`, {
        user_id: user.user_id,
        menu_item_id: menuItemId,
        quantity: newQuantity,
      });
      fetchCart();
      if (newQuantity === 0) {
        toast.success("Item removed from cart");
      }
    } catch (error) {
      toast.error("Failed to update cart");
    }
  };

  const placeOrder = async () => {
    if (!cart || cart.items.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    setPlacing(true);
    try {
      const response = await axios.post(`${API}/order/place`, {
        user_id: user.user_id,
      });
      toast.success("Order placed successfully!");
      setCartCount(0);
      navigate(`/order-confirmation/${response.data.order_id}`);
    } catch (error) {
      toast.error(error.response?.data?.detail || "Failed to place order");
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-yellow-50">
      {/* Header */}
      <header className="sticky top-4 mx-4 z-50">
        <nav className="max-w-7xl mx-auto bg-white/80 backdrop-blur-xl border border-white/20 shadow-lg rounded-2xl px-6 md:px-12 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-br from-[#FF6B35] to-[#88C140] p-3 rounded-xl">
                <UtensilsCrossed className="text-white" size={28} />
              </div>
              <div>
                <h1 className="text-xl font-extrabold tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  Your Cart
                </h1>
              </div>
            </div>
            <Button
              data-testid="back-to-menu-btn"
              onClick={() => navigate("/menu")}
              className="border-2 border-[#FF6B35] text-[#FF6B35] hover:bg-[#FF6B35]/10 rounded-full px-6 py-2 transition-all active:scale-95"
              style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 600 }}
            >
              <ArrowLeft size={18} className="mr-2" />
              Back to Menu
            </Button>
          </div>
        </nav>
      </header>

      {/* Cart Content */}
      <section className="max-w-5xl mx-auto px-6 md:px-12 py-12">
        {loading ? (
          <div className="text-center py-20">
            <p className="text-xl text-[#666666]" style={{ fontFamily: 'DM Sans, sans-serif' }}>
              Loading cart...
            </p>
          </div>
        ) : !cart || cart.items.length === 0 ? (
          <div className="text-center py-20" data-testid="empty-cart">
            <div className="bg-white rounded-3xl p-12 inline-block mb-6 shadow-lg">
              <ShoppingBag className="text-[#FF6B35] mx-auto" size={64} />
            </div>
            <h2
              className="text-3xl md:text-4xl font-bold tracking-tight mb-4"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              Your Cart is Empty
            </h2>
            <p
              className="text-lg text-[#666666] mb-8"
              style={{ fontFamily: 'DM Sans, sans-serif' }}
            >
              Add some delicious items from our menu!
            </p>
            <Button
              data-testid="browse-menu-btn"
              onClick={() => navigate("/menu")}
              className="bg-[#FF6B35] text-white hover:bg-[#FF6B35]/90 rounded-full px-8 py-6 text-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all active:scale-95"
              style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 600 }}
            >
              Browse Menu
            </Button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4" data-testid="cart-items-list">
              {cart.items.map((item, index) => (
                <div
                  key={index}
                  data-testid={`cart-item-${index}`}
                  className="bg-white rounded-3xl p-6 border border-[#E5E5E5]/50 shadow-sm hover:shadow-md transition-all duration-300"
                >
                  <div className="flex gap-6">
                    <img
                      src={item.menu_item.image_url}
                      alt={item.menu_item.name}
                      className="w-24 h-24 object-cover rounded-2xl"
                      data-testid={`cart-item-image-${index}`}
                    />
                    <div className="flex-1">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h3
                            className="text-lg font-bold"
                            style={{ fontFamily: 'Outfit, sans-serif' }}
                            data-testid={`cart-item-name-${index}`}
                          >
                            {item.menu_item.name}
                          </h3>
                          <p
                            className="text-sm text-[#666666]"
                            style={{ fontFamily: 'DM Sans, sans-serif' }}
                          >
                            {item.menu_item.description}
                          </p>
                        </div>
                        <div
                          className={`${item.menu_item.category === 'veg' ? 'bg-[#22C55E]' : 'bg-[#EF4444]'} p-1.5 rounded-lg`}
                        >
                          <div className="w-2 h-2 bg-white rounded-full"></div>
                        </div>
                      </div>
                      <div className="flex justify-between items-center mt-4">
                        <p
                          className="text-xl font-bold text-[#FF6B35]"
                          style={{ fontFamily: 'Outfit, sans-serif' }}
                          data-testid={`cart-item-price-${index}`}
                        >
                          ₹{item.menu_item.price} x {item.quantity} = ₹{item.item_total}
                        </p>
                        <div className="flex items-center gap-3">
                          <Button
                            data-testid={`decrease-quantity-btn-${index}`}
                            onClick={() => updateQuantity(item.menu_item.id, item.quantity - 1)}
                            size="sm"
                            className="bg-[#F2F2F2] text-[#1A1A1A] hover:bg-[#E5E5E5] rounded-full w-8 h-8 p-0"
                          >
                            <Minus size={16} />
                          </Button>
                          <span
                            className="text-lg font-bold"
                            style={{ fontFamily: 'Outfit, sans-serif' }}
                            data-testid={`cart-item-quantity-${index}`}
                          >
                            {item.quantity}
                          </span>
                          <Button
                            data-testid={`increase-quantity-btn-${index}`}
                            onClick={() => updateQuantity(item.menu_item.id, item.quantity + 1)}
                            size="sm"
                            className="bg-[#88C140] text-white hover:bg-[#88C140]/90 rounded-full w-8 h-8 p-0"
                          >
                            <Plus size={16} />
                          </Button>
                          <Button
                            data-testid={`remove-item-btn-${index}`}
                            onClick={() => updateQuantity(item.menu_item.id, 0)}
                            size="sm"
                            variant="ghost"
                            className="text-[#EF4444] hover:bg-[#EF4444]/10 rounded-full"
                          >
                            <Trash2 size={18} />
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-3xl p-8 border border-[#E5E5E5]/50 shadow-lg sticky top-24" data-testid="order-summary">
                <h3
                  className="text-2xl font-bold mb-6"
                  style={{ fontFamily: 'Outfit, sans-serif' }}
                >
                  Order Summary
                </h3>
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-[#666666]" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                    <span>Subtotal</span>
                    <span data-testid="subtotal">₹{cart.total_amount.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[#666666]" style={{ fontFamily: 'DM Sans, sans-serif' }}>
                    <span>Tax (5%)</span>
                    <span data-testid="tax">₹{(cart.total_amount * 0.05).toFixed(2)}</span>
                  </div>
                  <div className="border-t border-[#E5E5E5] pt-4 flex justify-between text-xl font-bold" style={{ fontFamily: 'Outfit, sans-serif' }}>
                    <span>Total</span>
                    <span className="text-[#FF6B35]" data-testid="total">₹{(cart.total_amount * 1.05).toFixed(2)}</span>
                  </div>
                </div>
                <Button
                  data-testid="place-order-btn"
                  onClick={placeOrder}
                  disabled={placing}
                  className="w-full bg-[#FF6B35] text-white hover:bg-[#FF6B35]/90 rounded-full py-6 text-lg shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all active:scale-95"
                  style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 600 }}
                >
                  {placing ? "Placing Order..." : "Place Order"}
                  <ShoppingBag className="ml-2" size={20} />
                </Button>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
};

export default CartPage;