// // // import { useState } from 'react'
// // // import heroImg from './assets/hero.png'
// // // import reactLogo from './assets/react.svg'
// // // import viteLogo from './assets/vite.svg'
// // // import './App.css'

// // // function App() {
// // //   const [count, setCount] = useState(0)

// // //   return (
// // //     <>
// // //       <section id="center">
// // //         <div className="hero">
// // //           <img src={heroImg} className="base" width="170" height="179" alt="" />
// // //           <img src={reactLogo} className="framework" alt="React logo" />
// // //           <img src={viteLogo} className="vite" alt="Vite logo" />
// // //         </div>
// // //         <div>
// // //           <h1>Get started</h1>
// // //           <p>
// // //             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
// // //           </p>
// // //         </div>
// // //         <button
// // //           type="button"
// // //           className="counter"
// // //           onClick={() => setCount((count) => count + 1)}
// // //         >
// // //           Count is {count}
// // //         </button>
// // //       </section>

// // //       <div className="ticks"></div>

// // //       <section id="next-steps">
// // //         <div id="docs">
// // //           <svg className="icon" role="presentation" aria-hidden="true">
// // //             <use href="/icons.svg#documentation-icon"></use>
// // //           </svg>
// // //           <h2>Documentation</h2>
// // //           <p>Your questions, answered</p>
// // //           <ul>
// // //             <li>
// // //               <a href="https://vite.dev/" target="_blank">
// // //                 <img className="logo" src={viteLogo} alt="" />
// // //                 Explore Vite
// // //               </a>
// // //             </li>
// // //             <li>
// // //               <a href="https://react.dev/" target="_blank">
// // //                 <img className="button-icon" src={reactLogo} alt="" />
// // //                 Learn more
// // //               </a>
// // //             </li>
// // //           </ul>
// // //         </div>
// // //         <div id="social">
// // //           <svg className="icon" role="presentation" aria-hidden="true">
// // //             <use href="/icons.svg#social-icon"></use>
// // //           </svg>
// // //           <h2>Connect with us</h2>
// // //           <p>Join the Vite community</p>
// // //           <ul>
// // //             <li>
// // // -              <a href="https://github.com/vitejs/vite" target="_blank">
// // //                 <svg
// // //                   className="button-icon"
// // //                   role="presentation"
// // //                   aria-hidden="true"
// // //                 >
// // //                   <use href="/icons.svg#github-icon"></use>
// // //                 </svg>
// // //                 GitHub
// // //               </a>
// // //             </li>
// // //             <li>
// // //               <a href="https://chat.vite.dev/" target="_blank">
// // //                 <svg
// // //                   className="button-icon"
// // //                   role="presentation"
// // //                   aria-hidden="true"
// // //                 >
// // //                   <use href="/icons.svg#discord-icon"></use>
// // //                 </svg>
// // //                 Discord
// // //               </a>
// // //             </li>
// // //             <li>
// // //               <a href="https://x.com/vite_js" target="_blank">
// // //                 <svg
// // //                   className="button-icon"
// // //                   role="presentation"
// // //                   aria-hidden="true"
// // //                 >
// // //                   <use href="/icons.svg#x-icon"></use>
// // //                 </svg>
// // //                 X.com
// // //               </a>
// // //             </li>
// // //             <li>
// // //               <a href="https://bsky.app/profile/vite.dev" target="_blank">
// // //                 <svg
// // //                   className="button-icon"
// // //                   role="presentation"
// // //                   aria-hidden="true"
// // //                 >
// // //                   <use href="/icons.svg#bluesky-icon"></use>
// // //                 </svg>
// // //                 Bluesky
// // //               </a>
// // //             </li>
// // //           </ul>
// // //         </div>
// // //       </section>

// // //       <div className="ticks"></div>
// // //       <section id="spacer"></section>
// // //     </>
// // //   )
// // // }

// // // export default App


// // // import { useEffect, useState } from "react";
// // // import { Link, Outlet } from "react-router-dom";
// // // export function Product() {
// // //     const [products, setProducts] = useState([]);
// // //     useEffect(() => {
// // //         const getData = localStorage.getItem("product");
// // //         const arrayObject = getData ? JSON.parse(getData) : [];
// // //         setProducts(arrayObject);
// // //     }, []);
// // //     const categories = products.map((p) => p.category);
// // //     const uniqueCategories = [...new Set(categories)];
// // //     const cLinks = uniqueCategories.map((c) => (
// // //         <div key = {c} className = "mb1">
// // //             <Link to = {c} > {c}</Link>
// // //         </div>
// // //     ));
// // //     return (
// // //         <div className = "h95 fx ">

// // //         </div>
// // //     )
// // // } 

// // import { BrowserRouter, Routes, Route } from "react-router-dom";
// // import { Home } from "./Pages/Home";
// // import { About } from "./Pages/About";
// // import { Product } from "./Pages/Product";
// // import { Layout } from "./Components/Layout";
// // import { Product1 } from "./Pages/Product1";
// // import { Product2 } from "./Pages/Product2";
// // import { Product3 } from "./Pages/Product3";
// // import { StoreApp } from "./StoreApp";
// // import { P404 } from "./Pages/P404";
// // // import { LogIn } from "./Pages/LogIn";
// // // import { ProtectedRoutes } from "./utils/ProtectedRoutes";

// // export function App() {
// //   return (
// //     <div>
// //       <BrowserRouter>
// //       <Layout />
// //         <Routes>
// //           <Route path="/store" element={<StoreApp />} />
// //           <Route path="/" element={<Home />} />
// //           <Route path="/about" element={<About />} /> 
// //           {/* <Route element={<ProtectedRoutes />}> */}
            
// //           {/* <Route path="/product" element={<Product />} >
// //             <Route index element={<Product1 />} />
// //             <Route path="product2" element={<Product2 />} />
// //             <Route path="product3" element={<Product3 />} />
// //           </Route> */}
// //           {/* </Route> */}

// //           <Route path = "/product" element = {<Product />}>
// //               <Route index element = { <p>Products</p>} />
// //               <Route path = ":category" element = {<ProductList />}/>
// //           </Route>
// //           <Route path = "/inventory" element = {<StoreApp />} />
// //           <Route path = "/login" element = {<h2>Login</h2>} />
// //           <Route path = "*" element = {<P404 />} />
// //           </Routes>
// //       </BrowserRouter>
// //     </div>
// //   );
// // }


// // import{ BrowserRouter, Routes, Route, Link, Outlet, useParams } from "react-router-dom";
// // import{ SignIn } from "/SignIn";
// // import{ SignUp } from "/SignUp";
// // import{ useAuthStore } from "/stores/useAuthStore";
// // import{ DashBoard } from "/DashBoard";

// // export function Pages0() {
// //   const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
// //   return (
// //     <BrowserRouter>
// //       <Routes>
// //         <Route path="/login" element={<SignIn />} />
// //         <Route path="/signup" element={<SignUp />} />
// //         <Route
// //           path="/dashboard"
// //           element={isLoggedIn ? <DashBoard /> : <SignIn />}
// //         />
// //       </Routes>
// //     </BrowserRouter>
// //   );
// // }

// // export function SignUp() {
// //   const usernameRef = useRef(null);
// //   const mobileRef = useRef(null);
// //   const passwordRef = useRef(null);
// //   const confirmPasswordRef = useRef(null);

// //   const [message, setMessage] = useState("");
// //   const navigate = useNavigate();

// //   const handlesubmit = (e) => {
// //     e.preventDefault();
// //     const username = usernameRef.current.value;
// //     const mobile = mobileRef.current.value;
// //     const password = passwordRef.current.value;
// //     const confirmPassword = confirmPasswordRef.current.value;
    
// //     if (password !== confirmPassword) {
// //       setMessage("Passwords do not match");
// //       return;
// //     }
// //   }
// // }
// // <BrowserRouter>
// //   <Navbar />
// //   <Routes>
// //     <Route path="/" element={<h3> Home Page </h3>} />
// //     <Route path="/about" element={<h3>About </h3>} />
// //     <Route path="/signin" element={<SignIn />} />
// //     <Route path="/signup" element={<SignUp />} />
// //     <Route path="/product" element={<Product />}>
// //       <Route index element={<p>Products</p>} />
// //       <Route path=":category" element={<ProductList />} />
// //     </Route>
// //     <Route path="/inventory" element={<StoreApp />} />
// //     <Route path="/login" element={<h2>Login</h2>} />
// //     <Route path="*" element={<P404 />} />
// //   </Routes>
// // </BrowserRouter>

// import axios from "axios";
// import { useState, useEffect } from "react";
// const style = {
//     display: "grid",
//     gridTemplateColumns: "repeat(auto-fill, minmax(225px, 1fr))",
//     gap: "1rem",
// };
// export function App() {
//     const [movies, setMovies] = useState([]);
//     const [title, setTitle] = useState("");
//     const filteredMovies = movies.fiter((movie) =>
//         movie.title?.toLowerCase().includes(title.trim().toLowerCase()),
//     );
//     const getMovies = async () => {
//         try {
//             const apiKey = import.meta.env.VITE_TMOB_API_KEY;
//             if(!apiKey) {
//                 throw new Error("Missing VITE_TMOD_API_KEY environment variable"); 
//             }
//             const res = await axios.get(
//                 "https://api.themoviedb.org/3/discover/movie",
//                 { params: { api_key: apiKey }},
//             );
//             setMovies(res.data.results || []);
//         } catch (err) {
//             console.error(err);
//         }
//     };
//     useEffect(() => {
//         getMovies();
//     }, []);
     
// }