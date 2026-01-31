import { useDispatch } from "react-redux";
import AuthLayout from "../layout/AuthLayout"
import {createBrowserRouter, RouterProvider} from "react-router-dom";
import { useEffect } from "react";
import { axiosInstance } from "../config/axiosInstance";
import { setUser } from "../feauters/AuthSlice";
import HomeLayout from "../layout/HomeLayout";
import PublicRoute from "../components/PublicRoute";
import ProdectedRoute from "../components/ProdectedRoute";
import Women from "../pages/Women";
import Mens from "../pages/Mens";
import Kids from "../pages/Kids";
import CreateProduct from "../pages/CreateProduct";

const AppRouter = ()=>{
    const dispatch = useDispatch();
    useEffect(()=> {
        (async ()=>{
            try {
                let res = await axiosInstance.get("auth/current-user",{
                    withCredentials: true,
                })
                if(res){
                    dispatch(setUser(res.data.user));
                    console.log(res);
                    
                }
            } catch (error) {
                console.log("error in current user api",error);
            }
        })()
    },[])
    let router = createBrowserRouter([
        {
            path: "/",
            element:<PublicRoute/>,
            children: [
                {
                    path: "",
                    element: <AuthLayout/>
                }
            ]
        },
        {
            path: "/home",
            element:<ProdectedRoute/>,
            children: [
                {
                path: "",
                element: <HomeLayout />,
                children: [
                    {
                        path: "",
                        element: <Women/>
                    },{
                        path: "mens",
                        element: <Mens/>
                    },{
                        path: "kids",
                        element: <Kids/>
                    },{
                        path: "create-product",
                        element: <CreateProduct/>
                    },
                ]
            },
        ],
        },
    ]);
    return <RouterProvider router={router}/>
}
export default AppRouter;