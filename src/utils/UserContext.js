import { createContext } from "react";

const UserContext = createContext({

    user : {
        names: "Dummy",
        email: "Dummy123@gmail.com"
    }}
)

export default UserContext