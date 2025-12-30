import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem, removeItem, clearCart, selectCartTax } from './redux/cartSlice';

const ShoppingCart = () => {
    const dispatch = useDispatch();
    const cartItems = useSelector((state) => state.cart.items);
    const totalAmount = useSelector((state) => state.cart.totalAmount);
    const tax = useSelector(selectCartTax);

    const products = [
        { id: 'p1', price: 6, name: 'Book' },
        { id: 'p2', price: 5, name: 'Pen' },
    ];

    return (
        <div className="card">
            <h2>Shopping Cart (Redux)</h2>

            {/* Product List */}
            <div style={{ marginBottom: '1rem' }}>
                <h3>Products</h3>
                {products.map((p) => (
                    <button
                        key={p.id}
                        onClick={() => dispatch(addItem(p))}
                        style={{ marginRight: '10px' }}
                    >
                        Add {p.name} (${p.price})
                    </button>
                ))}
            </div>

            {/* Cart Items */}
            <ul>
                {cartItems.map((item) => (
                    <li key={item.id} style={{ display: 'flex', justifyContent: 'space-between', margin: '5px 0' }}>
                        <span>{item.name} (x{item.quantity}) - ${item.price * item.quantity}</span>
                        <button
                            onClick={() => dispatch(removeItem(item.id))}
                            style={{ marginLeft: '10px', padding: '2px 8px', fontSize: '0.8em' }}
                        >
                            -
                        </button>
                    </li>
                ))}
            </ul>

            <div style={{ borderTop: '1px solid #555', marginTop: '1rem', paddingTop: '0.5rem' }}>
                <p>Total: <strong>${totalAmount.toFixed(2)}</strong></p>
                <p>Tax (10%): <strong>${tax.toFixed(2)}</strong></p>
                <p>Grand Total: <strong>${(totalAmount + tax).toFixed(2)}</strong></p>
            </div>

            <button onClick={() => dispatch(clearCart())} style={{ marginTop: '10px', background: '#d32f2f' }}>
                Clear Cart
            </button>
        </div>
    );
};

export default ShoppingCart;