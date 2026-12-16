
import { useState } from "react";
import { products, type CartItem, type Product } from "./data/product";




export const App = () => {

  const [cart, setCart] = useState<CartItem[]>([]);

  // Add product to cart
  const addToCart = (product: Product): void => {

    setCart((prevCart) => {

      const existingItem = prevCart.find(
        (item) => item.id === product.id
      );

      if (existingItem) {

        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );

      } else {

        return [
          ...prevCart,
          { ...product, quantity: 1 }
        ];

      }

    });

  };

  return (
    <div>

      <h1>Shopping Cart</h1>

      <h2>Products</h2>

      {products.map((product) => {

        const cartItem = cart.find(
          (item) => item.id === product.id
        );

        return (
          <div key={product.id}>

            <h3>{product.name}</h3>

            <p>Price: ₹{product.price}</p>

            <p>Category: {product.category}</p>

            {cartItem && (
              <p>In Cart: {cartItem.quantity}</p>
            )}

            <button onClick={() => addToCart(product)}>
              Add to Cart
            </button>

          </div>
        );

      })}

      <hr />

      <h2>My Cart</h2>

      {cart.map((item) => (

        <div key={item.id}>

          <h3>{item.name}</h3>

          <p>Price: ₹{item.price}</p>

          <p>Quantity: {item.quantity}</p>

          <p>
            Item Total: ₹{item.price * item.quantity}
          </p>

        </div>

      ))}

    </div>
  );
}

