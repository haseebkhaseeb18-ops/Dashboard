



// import React, { useEffect } from "react";
// import { Routes, Route, useLocation } from "react-router-dom";

// import "./css/style.css";
// import "./charts/ChartjsConfig";

// import { GroceryProvider } from "./context/GroceryContext";

// // Pages
// import Dashboard from "./pages/Dashboard";

// // Grocery pages
// import GroceryItems from "./pages/ViewProduct";
// import CreateProduct from "./pages/CreateProduct";

// // Category pages
// import ViewCategory from "./pages/ViewCategory";
// import CreateCategory from "./pages/CreateCategory";
// import EditCategory from "./pages/EditCategory";

// function App() {
//   const location = useLocation();

//   useEffect(() => {
//     document.querySelector("html").style.scrollBehavior = "auto";
//     window.scroll({ top: 0 });
//     document.querySelector("html").style.scrollBehavior = "";
//   }, [location.pathname]);

//   return (
//     <GroceryProvider>
//       <Routes>
//         <Route path="/" element={<Dashboard />}>
//           {/* Grocery Routes */}
//           <Route index element={<GroceryItems />} /> {/* default child */}
//           <Route path="grocery" element={<GroceryItems />} />
//           <Route path="/create" element={<CreateProduct />} />



//           {/* Category Routes */}
//           <Route path="categories" element={<ViewCategory />} />
//           <Route path="categories/create" element={<CreateCategory />} />
//           <Route path="categories/edit/:id" element={<EditCategory />} />
//         </Route>
//       </Routes>
//     </GroceryProvider>
//   );
// }

// export default App;

import React, { useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import "./css/style.css";
import "./charts/ChartjsConfig";

import { GroceryProvider } from "./context/GroceryContext";

// Pages
import Dashboard from "./pages/Dashboard";

// Grocery pages
import ViewProduct from "./pages/ViewProduct";
import CreateProduct from "./pages/CreateProduct";
import EditProduct from "./pages/EditProduct";

// Category pages
import ViewCategory from "./pages/ViewCategory";
import CreateCategory from "./pages/CreateCategory";
import EditCategory from "./pages/EditCategory";

import Orderlist from "./pages/Orderlist";

function App() {
  const location = useLocation();

  useEffect(() => {
    document.querySelector("html").style.scrollBehavior = "auto";
    window.scroll({ top: 0 });
    document.querySelector("html").style.scrollBehavior = "";
  }, [location.pathname]);

  return (
    <GroceryProvider>
      <Routes>
        <Route path="/" element={<Dashboard />}>
          {/* Grocery Routes */}
          <Route index element={<ViewProduct />} /> {/* default child */}
          <Route path="/view" element={<ViewProduct />} />
          <Route path="/form" element={<CreateProduct />} />
          <Route path="grocery/edit/:id" element={<EditProduct />} />

          {/* Category Routes */}
          <Route path="categories" element={<ViewCategory />} />
          <Route path="categories/create" element={<CreateCategory />} />
          <Route path="categories/edit/:id" element={<EditCategory />} />

          <Route path="/orders" element={<Orderlist/>} />


          
        </Route>
      </Routes>
    </GroceryProvider>
  );
}

export default App;

