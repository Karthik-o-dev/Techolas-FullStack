export const Navbar = () =>{
    return <div className="flex justify-between bg-black text-white items-center p-2 px-5 mb-2">
        <h1 className="text-center text-4xl font-bold">Shopping Cart</h1>
        <p className="text-2xl font-bold">CartItem: {cartLen}</p>
      </div>
}