import { Outlet } from "react-router";
import NavBar from "./navBar";

const MainLayout = () => {
    return (
        <div className="container">
            <NavBar />
            <main className="page">
                <Outlet />
            </main>
        </div>
    )
}

export default MainLayout;