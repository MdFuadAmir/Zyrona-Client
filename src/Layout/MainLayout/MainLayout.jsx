import { Outlet } from "react-router-dom";
import Navbar from "../../Shared/Navbar/Navbar";
import Footer from "../../Components/Footer/Footer";


const MainLayout = () => {
    return (
        <div className="mx-auto min-w-sm max-w-7xl">
            <Navbar></Navbar>
            <Outlet></Outlet>
            <Footer></Footer>
        </div>
    );
};

export default MainLayout;