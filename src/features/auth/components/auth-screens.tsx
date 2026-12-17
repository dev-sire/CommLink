'use client'

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { useConvexAuth } from "convex/react"
import { SignInFlow } from "../type"
import { SignInCard } from "./sign-in-card"
import { SignUpCard } from "./sign-up-card"

interface AuthScreenProps {
    initialFlow?: SignInFlow;
}

const AuthScreen = ({ initialFlow = "signIn" }: AuthScreenProps) => {
    const [state, setState] = useState<SignInFlow>(initialFlow)
    const router = useRouter()
    const { isAuthenticated, isLoading } = useConvexAuth()

    // Decided on the client, where the Convex session is actually verified. A
    // server-side redirect here can disagree with the client and trap the user
    // in a /auth <-> /home loop; this way the form is always reachable.
    useEffect(() => {
        if (!isLoading && isAuthenticated) router.replace("/home")
    }, [isLoading, isAuthenticated, router])

  return (
    <div className="flex h-full items-center justify-center bg-[#001a6e]">
      <div className="md:h-auto md:w-[420px]">
        {state === 'signIn' ? (
          <SignInCard setState={setState} />
        ) : (
          <SignUpCard setState={setState} />
        )}
      </div>
    </div>
  )
}
export default AuthScreen