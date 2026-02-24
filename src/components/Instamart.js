import { useState } from "react"

const Section = ({title,description}) =>{
    const [isVisibble,setIsVisible] = useState(false)
    return (
        <div className="border border-amber-600 m-2 p-2 shadow-2xl">
            <h3 className="font-black">{title}</h3>
            {isVisibble ? (<button className="underline cursor-pointer" onClick={()=>setIsVisible(false)}>Hide</button>) :  (<button className="underline cursor-pointer" onClick={()=>setIsVisible(true)}>Show</button> )}
            {isVisibble && <h4>{description}</h4>}
        </div>
    )
}
    const Instamart = () =>{
    return (
        <>
        <div>
          <h1 className="font-bold m-2 p-2 text-3xl">Instamart</h1>
        </div>
        <div>
         <Section title = {"About of Instamart"} description ={"Conditional rendering is a technique in React where UI elements are rendered or hidden based on certain conditions, usually using boolean values. React allows conditional rendering through JavaScript expressions inside JSX such as logical operators, ternary operators, or variables.Conditional rendering is a technique in React where UI elements are rendered or hidden based on certain conditions, usually using boolean values. React allows conditional rendering through JavaScript expressions inside JSX such as logical operators, ternary operators, or variables."}/>
         <Section title = {"Team of Instamart"} description ={"Boolean state management involves controlling UI behavior using true or false values stored in React state. It is commonly used for features like show/hide, toggle buttons, modals, dropdowns, and accordions. React’s useState hook is typically used for this purpose.Conditional rendering is a technique in React where UI elements are rendered or hidden based on certain conditions, usually using boolean values. React allows conditional rendering through JavaScript expressions inside JSX such as logical operators, ternary operators, or variables."}/>
         <Section title = {"Carrers of Instamart"} description ={"The show and hide toggle pattern is a UI design approach where a single action alternates between displaying and hiding content. This is implemented by toggling a boolean state value using logical negation (!) on every user interaction such as a button click.Conditional rendering is a technique in React where UI elements are rendered or hidden based on certain conditions, usually using boolean values. React allows conditional rendering through JavaScript expressions inside JSX such as logical operators, ternary operators, or variables."}/>
        </div>
        </>
    )

}
export default Instamart