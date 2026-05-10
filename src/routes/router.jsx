import { createBrowserRouter } from "react-router";
import RootLayout from "../layout/RootLayout";
import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import Items from "../components/Items/Items";
import AddItem from "../components/Items/Add Item/AddItem";
import ProtectedRoute from "../components/ProtectedRoute/ProtectedRoute";
import SignIn from "../pages/SignIn/SignIN";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: RootLayout,
        children: [
            {
                index: true,
                element: <Home></Home>
            },
            {
                path: "/about",
                element: <About></About>
            }, {
                path: "/items",
                element: <Items></Items>
            }
            , {
                path: "/additem",

                element: <ProtectedRoute><AddItem></AddItem></ProtectedRoute>
            }, { path: "/sign-in", element: <SignIn></SignIn>, },

        ]
    },
]);