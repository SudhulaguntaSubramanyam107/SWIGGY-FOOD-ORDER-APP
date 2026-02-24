import { useEffect, useState } from "react"

const Profile = (props) =>{
    const {name, department} = props
    const [count, setCount] = useState(0)
    const [count2, setCount2]= useState(100)
    useEffect(()=>{
        console.log("Use Effect called")
    },[])
    return (
        <div>
        <h1>This is Profile componenet</h1>
        <h2>Name : {name}</h2>
        <h2>Department : {department}</h2>
        <h2>Count : {count}</h2>
        <h2>Count2 : {count2}</h2>
        <button onClick={()=>{
            setCount(count+1)
            setCount2(count2+1)}
        }>Setcount</button>

        </div>
    )
}
export default Profile