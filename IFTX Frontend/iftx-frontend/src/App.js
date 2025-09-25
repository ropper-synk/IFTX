import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing.js";
import Home from "./pages/Home.js";
import Login from "./pages/Login.js";
import Signup from "./pages/Signup.js";
import Navbar from "./components/Navbar.js";
import Footer from "./components/Footer.js";
import ProductDetail from "./pages/ProductDetail.js";

function App() {
  return (
    <Router>
      {/* For Landing page without Navbar/Footer */}
      <Routes>
        <Route path="/" element={<Landing />} />

        {/* Pages with Navbar/Footer */}
        <Route
          path="/home"
          element={
            <>
              <Navbar />
              <Home />
              <Footer />
            </>
          }
        />
        <Route
          path="/login"
          element={
            <>
              <Navbar />
              <Login />
              <Footer />
            </>
          }
        />
        <Route
          path="/signup"
          element={
            <>
              <Navbar />
              <Signup />
              <Footer />
            </>
          }
        />
        <Route
          path="/product/:id"
          element={
            <>
              <Navbar />
              <ProductDetail />
              <Footer />
            </>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;













// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Landing from "./pages/Landing.js";
// import Home from "./pages/Home.js";
// import Login from "./pages/Login.js";
// import Signup from "./pages/Signup.js";
// import Navbar from "./components/Navbar.js";
// import Footer from "./components/Footer.js";
// import ProductDetail from "./pages/ProductDetail.js";

// function App() {
//   return (
//     <Router> {/* ✅ Only one Router in entire app */}
//       <Routes>
//         <Route path="/product/:id" element={<ProductDetail />} />

//         {/* Landing page without Navbar/Footer */}
//         <Route path="/" element={<Landing />} />

//         {/* All other pages with Navbar/Footer */}
//         <Route
//           path="/*"
//           element={
//             <>
//               <Navbar />
//               <Routes>
//                 {/* below added Product id routes */}
//                 <Route path="/product/:id" element={<ProductDetail />} />
//                 <Route path="home" element={<Home />} />
//                 <Route path="login" element={<Login />} />
//                 <Route path="signup" element={<Signup />} />
//               </Routes>
//               <Footer />
//             </>
//           }
//         />
//       </Routes>
//     </Router>
//   );
// }

// export default App;

