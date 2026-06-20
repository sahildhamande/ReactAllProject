import React from "react";
import Header from "./component/Header/Header.jsx";
import Footer from "./component/footer/Footer.jsx";
import {Outlet} from "react-router-dom";
function Layout(){
    return(
        <>
         <Header/>
          <Outlet/>
         <Footer/>
        </>
       
    )
}
export default Layout;