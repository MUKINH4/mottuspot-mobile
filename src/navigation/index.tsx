import { AuthContext } from "@/src/context/AuthContext"
import React, { useContext } from "react"
import { Auth } from "./Auth"
import RootStack from "./RootStack"

const Index = () => {

    const { firebaseUser } = useContext(AuthContext)

    return (
        firebaseUser ? <RootStack /> : <Auth />
    )
}

export default Index;