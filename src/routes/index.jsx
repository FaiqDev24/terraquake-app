import { createBrowserRouter } from "react-router-dom";
import Template from "../Template";
import App from "../App";
import Station from "../pages/Station";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <Template />,
        children: [
            {
                path: "/",
                element: <App />
            },
            {
                path: "/station",
                element: <Station />
            }
        ],
    },
]);
