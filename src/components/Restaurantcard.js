import { IMG_URL_CDN } from "../Constants"
import { useContext } from "react"
import UserContext from "../utils/UserContext"
const RestaurantCard = ({name,areaName,cuisines,avgRating,cloudinaryImageId}) =>{
    const {user} = useContext(UserContext)
    return (
        <div className="w-56 bg-pink-50 m-2 p-2">
            <img src = {  IMG_URL_CDN + cloudinaryImageId}/>
            <h2 className="text-xl font-bold">{name}</h2>
            <h3>{areaName}</h3>
            <h3>{cuisines.join(", ")}</h3>
            <h3>{avgRating}</h3>
            <h3>{user.names}</h3>
            <h4>{user.email}</h4>
        </div>
    )
}  


export default RestaurantCard