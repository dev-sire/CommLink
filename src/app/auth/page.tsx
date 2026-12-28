import AuthScreen from "@/features/auth/components/auth-screens"

interface AuthPageProps {
  searchParams: { flow?: string }
}

// /auth?flow=signUp opens the sign-up form (used by the landing page).
const AuthPage = ({ searchParams }: AuthPageProps) => {
  return <AuthScreen initialFlow={searchParams.flow === "signUp" ? "signUp" : "signIn"} />
}

export default AuthPage