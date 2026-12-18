import {createBrowserRouter} from "react-router";
import Login from "./features/auth/pages/Login";
import Register from "./features/auth/pages/Register";
import Protected from "./features/auth/components/Protected";
import Home from "./features/interview/pages/Home";
import Interview from "./features/interview/pages/Interview";

export const router = createBrowserRouter([
    {
        path: "/login" ,
        element:<Login/>
    },
    {
        path: "/register" ,
        element:<Register/>
    },
    {
        path: "/",
        element:<Protected><Home/></Protected> //if user is logged-in then only render the children components (childern component is Home here)because we are using the Protected component here which is a higher order component that checks if the user is logged-in or not and if not then it will navigate to the login page
    },
     {
        path: "/interview/:interviewId",
        element:<Protected><Interview/></Protected> 
    }
])