import React from 'react';

function CartModal({ isOpen, onClose, cartItems, onIncrease, onDecrease, onRemove, onCheckout }) {
  if (!isOpen) return null;

  const totalPrice = cartItems.reduce((total, item) => {
    const numericPrice = parseInt(item.price.replace('Rs.', '')) || 0;
    return total + numericPrice * item.quantity;
  }, 0);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Your Cart</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        {cartItems.length === 0 ? (
          <p className="empty-cart-msg">Your cart is empty.</p>
        ) : (
          <div className="cart-items-list">
            <div className="cart-scroll-area">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} className="cart-item-img" />
                  <div className="cart-item-info">
                    <h4>{item.name}</h4>
                    <p>{item.price}</p>
                  </div>
                  <div className="cart-item-controls">
                    <button className="qty-btn" onClick={() => onDecrease(item.id)}>-</button>
                    <span className="qty-count">{item.quantity}</span>
                    <button className="qty-btn" onClick={() => onIncrease(item.id)}>+</button>
                    <button className="remove-btn" onClick={() => onRemove(item.id)}>🗑️</button>
                  </div>
                </div>
              ))}
            </div>
            <div className="cart-footer">
              <div className="cart-total">Total: Rs. {totalPrice}</div>
              <button className="checkout-btn" onClick={onCheckout}>Checkout</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default CartModal;