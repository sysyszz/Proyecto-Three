import Header from "../components/Header";
import Navbar from "../components/Navbar";
import Pie from "../components/Pie";

import {Outlet} from 'react-router-dom'

const Layout = () => {
    return(
        <>
        <Header />
        <Navbar />
        <main>
            <Outlet />
        </main>
        <Pie />
        </>
    )
}

export default Layout;