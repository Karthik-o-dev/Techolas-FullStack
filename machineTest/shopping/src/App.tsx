import { useState } from "react"
import { products, type CartItem, type Product } from "./Data/product"

export const App = () => {

  const [cart, setCart] = useState<CartItem[]>([]);
  // const [input, setInput] = useState("")

  const addToCart = (product: Product): void => {
    setCart((prevcart) => {
      const existingItem = prevcart.find((item) => item.id === product.id);

      if (existingItem) {
        return prevcart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item)

      } else {
        return [...prevcart,
        { ...product, quantity: 1 }
        ];
      }
    })
  }

  const cartLen = cart.length
  console.log(cartLen)

  // const searchElement = (product: Product):void =>{
  //   setInput((search) =>{
  //     const searchInput = search.find((item) => item.id === product.id)

  //     if(searchInput){
  //       return search.filter((item)=> item.id != product.id)
  //     }else{
  //       return[...search,...product]
  //     }
  //   })
  // }


  return (
    <div>
      <div className="flex justify-between bg-black text-white items-center p-2 px-5 mb-2">
        <h1 className="text-center text-4xl font-bold">Shopping Cart</h1>
        <p className="text-2xl font-bold">CartItem: {cartLen}</p>
      </div>

      <input type="text" placeholder="search...." className="border w-full rounded-md p-2" />

      <div className="grid grid-cols-3 gap-2 p-5">
        {products.map((product) => {
          const cartItem = cart.find((item) => item.id === product.id)
          return (
            <div key={product.id} className="bg-amber-100 rounded-md flex justify-center flex-col items-center gap-2 p-2">
              <h1>{product.name}</h1>
              <p>Price: ${product.price}</p>
              <p>Category: {product.category}</p>
              {cartItem && (<p>quantity: {cartItem.quantity}</p>)}
              <button onClick={() => addToCart(product)} className="bg-green-400 px-3 py-2 rounded-md">Add to cart</button>
            </div>
          )
        })}
      </div>

      <div>
        <h1 className="text-center text-4xl font-bold">Cart</h1>
        <div className="grid grid-cols-3 gap-2 p-5">{
          cart.map((item) => (
            <div key={item.id} className="bg-red-300 rounded-md flex justify-center flex-col items-center gap-2 p-2">
              <h1>{item.name}</h1>
              <p>Price: ${item.price}</p>
              <p>Category: {item.category}</p>
              <p>Quantity: {item.quantity}</p>
            </div>
          ))
        }</div>
      </div>

    </div>
  )
}