'use client'

import { useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useConvexAuth } from "convex/react"
import { SignInFlow } from "../type"
import { SignInCard } from "./sign-in-card"
import { SignUpCard } from "./sign-up-card"
import { AuthArt } from "./auth-art"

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
    <div className="grid min-h-full bg-white lg:grid-cols-2">
      <AuthArt />
      <div className="flex items-center justify-center bg-[#f4f6fb] px-4 py-10">
        <div className="w-full max-w-[420px]">
          <Link href="/" className="mb-8 flex justify-center lg:hidden">
            <Image src="/logo.svg" alt="CommLink" width={2000} height={424} className="h-9 w-auto" />
          </Link>
          {state === 'signIn' ? (
            <SignInCard setState={setState} />
          ) : (
            <SignUpCard setState={setState} />
          )}
        </div>
      </div>
    </div>
  )
}
export default AuthScreen
