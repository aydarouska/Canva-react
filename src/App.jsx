
// import {
//   createBrowserRouter,
//   createRoutesFromElements,
//   Route,
//   RouterProvider
// } from "react-router-dom";
// import NavBar from "./components/NavBar";




// const layout = () => {
//   return (
//     <div>
//       <NavBar />
//       <Outlet />
//       <Footer />
//     </div>
//   )
// }




// const App = () => {

//   const router = createBrowserRouter(
//     createRoutesFromElements(

//     <Route>

//       <Route  element={<Layout />}>
//         <Route index element={<Home />} />
//         <Route path="/products" element={<Products />}/>
//         <Route path="/contact" element={<Contact />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/cart" element={<Cart />} />
// {/*        
//         <Route path="*" element={<NotFound />} />
//         <Route path="/register" element={<Register />} />
//         <Route path="/profile" element={<Profile />} />
//         <Route path="/checkout" element={<Checkout />} />
//         <Route path="/orders" element={<Orders />} />
//         <Route path="/admin" element={<Admin />} />
//         <Route path="/admin/products" element={<AdminProducts />} />
//         <Route path="/admin/orders" element={<AdminOrders />} />
//         <Route path="/admin/users" element={<AdminUsers />} />
//         <Route path="/admin/reports" element={<AdminReports />} />
//         <Route path="/admin/settings" element={<AdminSettings />} />
//         <Route path="/admin/analytics" element={<AdminAnalytics />} />
//         <Route path="/admin/feedback" element={<AdminFeedback />} /> */}
//       </Route>
//      <Route path="/signin" element={<SignIn />} />
//     </Route>
      
//     )
//   )

//   return (
//     <div>
//       <RouterProvider router={router} />
//     </div>
//   )
// }

// export default App


import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
  RouterProvider,
  Outlet
} from "react-router-dom";

import NavBar from "./components/NavBar";
import Footer from "./components/Footer";
import Home from "./components/Home";

import products from "./components/products";
import Contact from "./components/Contact";
import About from "./components/About";
import Shop from "./components/Shop";
import Blog from "./components/Blog";

import Cart from "./components/Cart";
import SignIn from "./components/SignIn";


const Layout = () => {
  return (
    <div>
      <NavBar />
      <Outlet />
      <Footer />
    </div>
  );
};

const App = () => {
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
         
          <Route path="/Contact" element={<Contact />} />
          <Route path="/About" element={<About />} />
          <Route path="/Cart" element={<Cart />} />
          <Route path="/Shop" element={<Shop />} />
          <Route path="/Blog" element={<Blog />} />
        </Route>
        <Route path="/signin" element={<SignIn />} />
      </Route>
    )
  );

  return <RouterProvider router={router} />;
};

export default App;
