import { RouterProvider } from "react-router"
import {router} from "./app.routes.jsx"
import { AuthProvider } from "./features/auth/auth.context.jsx"
import { InterviewProvider } from "./features/interview/interview.context.jsx"

function App() {
 

  return (
   //here we are wrapping our entire app with the AuthProvider and InterviewProvider so that we can use the context api(shared data) in any component of our app
    <AuthProvider> 
      <InterviewProvider>
        <RouterProvider router={router} />
      </InterviewProvider>
    </AuthProvider>
    
  )
}

export default App
