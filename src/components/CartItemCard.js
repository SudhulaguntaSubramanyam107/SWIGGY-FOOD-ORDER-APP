
import { useDispatch, useSelector } from "react-redux"
import { IMG_URL_CDN } from "../Constants"
import Store from "../utils/Store"
import { removeItem } from "../utils/CartSlice"
const CartItemCard = ({cloudinaryImageId,name,areaName,cuisines,totalRatings, avgRating,id }) =>{
    const CartItems = useSelector((store)=>store.Cart.items)
    const dispatch = useDispatch()
    const handleRemoveItem = (id)=>{
        dispatch(removeItem(id))
    }
    return (
    <div className="w-56 bg-pink-50 m-2 p-2">
          <img src = {  IMG_URL_CDN + cloudinaryImageId}/>
            <h2 className="text-xl font-bold">{name}</h2>
            <h2 className="text-xl font-bold">{areaName}</h2>
            <h3>Cuisines :{cuisines.join(", ")}</h3>
            <h3>Avg Rating :{avgRating}</h3>
            <h4>Total Ratings :{totalRatings/100}K</h4>
            <button className="bg-amber-700 text-white rounded-2xl cursor-pointer p-2"
            onClick={() => handleRemoveItem(id)}> Remove Item </button>
    </div>
    )
}

export default CartItemCard