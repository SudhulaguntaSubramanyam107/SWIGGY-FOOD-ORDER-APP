import { useRouteError } from "react-router"
const Error = ()=>{
    const {status,statusText} = useRouteError()
    return (
        <>
        <div>Oopssss............</div>
        <h1>Sometjing went wrong </h1>
        <h1>{status +" : "+statusText}</h1>
        </>
    )
}
export default Error