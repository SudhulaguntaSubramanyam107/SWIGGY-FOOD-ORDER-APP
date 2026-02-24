import { useDispatch, useSelector } from "react-redux"
import CartItemCard from "./CartItemCard"
import { clearCart } from "../utils/CartSlice"
const Cart = () =>{
    const CartItems = useSelector((store=>store.Cart.items))
    console.log(CartItems,"--------")
    const dispatch = useDispatch()
    const handleRemoveItem = ()=>{
        dispatch(clearCart())
    }
    if (CartItems.length === 0) {
    return <h1 className="text-center text-2xl mt-10">Cart is Empty 🛒</h1>; }
    return (
        <>
         <button onClick={()=>handleRemoveItem()} className="bg-emerald-600 cursor-pointer text-white p-2 m-2 rounded-2xl">Clear cart</button>
        <div  className="flex flex-wrap">
        {CartItems.map((item)=> <CartItemCard key = {item.id} {...item}/> )}
        </div>
        </>
    )
}
export default Cart