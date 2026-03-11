import { Outlet } from "react-router-dom";
import NavbarComp from "./components/NavbarComp";

export default function Template() {
    return (
        <>
            <NavbarComp />
            <div className="container mx-auto">
                <Outlet />
            </div>
        </>
    );
}