import {SignedIn, SignedOut, SignInButton, UserButton} from "@clerk/clerk-react"

const App = () => {
  return (
    <div>
      <p>Home</p> 
      <SignedOut>
        <SignInButton />
      </SignedOut>

      <SignedIn> <UserButton/> </SignedIn>
    </div>
  )
}

export default App
