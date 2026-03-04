import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "../Components/Login";
import Signup from "../Components/Singup";
import Usernavbar from "../Components/user/UserNavbar";
import Adminsidebar from "../Components/admin/Adminsidebar";
import { Womendress } from "../Components/user/Womendress";
import { Suits } from "../Components/user/Suits";
import { Alluserlist } from "../Components/admin/Alluserlist";

const router = createBrowserRouter([
    {path:"/login",element:<Login />},
    {path:"/Singup", element:<Signup />},
    {
        path:"/user",element:<Usernavbar />,
        children :[
            {path:"Womendress",element:<Womendress />},
            {path:"Suits",element:<Suits />}
        ]

        

    },
    {path:"/Adminsidebar",element:<Adminsidebar />,
        children:[
            {path:"Alluserlist",element:<Alluserlist />}
        ]
    }

])

const AppRouter = ()=>{
    return <RouterProvider router={router}></RouterProvider>
    

}
export default AppRouter