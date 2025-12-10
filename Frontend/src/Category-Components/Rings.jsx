// // import React from "react";
// // import { useEffect, useState } from "react";
// // import { Link } from "react-router-dom";
// // const Rings = () => {
// //     const [ring, setringprod] = useState([]);

// //     useEffect(() => {
// //         fetch("http://localhost:5000/rings")
// //             .then((res) => res.json())
// //             .then((ring) => setringprod(ring))
// //     }, []);

// //     return (
// //         <>
// //             <div id="breadcrumbs">
// //                 <div className="container">
// //                     <ul>
// //                         <li><Link to="/">Home</Link></li>
// //                         <li>Product results</li>
// //                     </ul>
// //                 </div>
// //             </div>

// //             <div id="content">
// //                 <section className="products">
// //                     {ring.map((item) => (
// //                         <li>
// //                             <div class="card">
// //                                 <div class="badge">HOT SALE</div>
// //                                 <div class="tilt">
// //                                     <div class="img"><img src={item.image_url} alt="Premium Laptop" /></div>
// //                                 </div>
// //                                 <div class="info">
// //                                     {/* <div class="cat">High-Performance Laptop</div> */}
// //                                     <h2 class="title">{item.prod_name} </h2>
// //                                     <p class="desc">{item.details}</p>
// //                                     <div class="bottom">
// //                                         <div class="price">
// //                                             <span class="new">Rs. {item.price}</span>
// //                                         </div>
// //                                         <button class="btn">
// //                                             <span>Add to Cart</span>
// //                                             <svg class="icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
// //                                                 <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4" />
// //                                                 <line x1="3" y1="6" x2="21" y2="6" />
// //                                                 <path d="M16 10a4 4 0 01-8 0" />
// //                                             </svg>
// //                                         </button>
// //                                     </div>
// //                                     <div class="meta">
// //                                         <div class="rating">
// //                                             <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFD700" stroke="#FFD700" stroke-width="0.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
// //                                             <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFD700" stroke="#FFD700" stroke-width="0.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
// //                                             <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFD700" stroke="#FFD700" stroke-width="0.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
// //                                             <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFD700" stroke="#FFD700" stroke-width="0.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
// //                                             <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFD700" stroke="#FFD700" stroke-width="0.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
// //                                             <span class="rcount">245 Reviews</span>
// //                                         </div>
// //                                         <div class="stock">In Stock</div>
// //                                     </div>
// //                                 </div>
// //                             </div>
// //                         </li>
// //                     ))}
// //                 </section>
// //             </div>
// //         </>
// //     );
// // }

// // export default Rings;

// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";

// const Rings = () => {
//     const [ring, setRingProd] = useState([]);
//     const [ratings, setRatings] = useState({}); // ⭐ store rating for each product

//     useEffect(() => {
//         fetch("http://localhost:5000/rings")
//             .then((res) => res.json())
//             .then((ring) => setRingProd(ring));
//     }, []);

//     // ⭐ set rating for a specific product
//     const handleRating = (productId, value) => {
//         setRatings((prev) => ({ ...prev, [productId]: value }));
//     };

//     return (
//         <>
//             <div id="breadcrumbs">
//                 <div className="container">
//                     <ul>
//                         <li><Link to="/">Home</Link></li>
//                         <li>Product results</li>
//                     </ul>
//                 </div>
//             </div>

//             <div id="content">
//                 <section className="products">
//                     {ring.map((rings) => (
//                         <li key={rings.id}>
//                             <div className="card">
//                                 <div className="badge">HOT SALE</div>
//                                 <div className="tilt">
//                                     <div className="img">
//                                         <img src={rings.image_url} alt="Ring" />
//                                     </div>
//                                 </div>

//                                 <div className="info">
//                                     <h2 className="title">{rings.prod_name}</h2>
//                                     <p className="desc">{rings.details}</p>

//                                     <div className="bottom">
//                                         <div className="price">
//                                             <span className="new">Rs. {rings.price}</span>
//                                         </div>
//                                         <button className="btn">
//                                             <span>Add to Cart</span>
//                                             <svg className="icon" width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" fill="none">
//                                                 <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4" />
//                                                 <line x1="3" y1="6" x2="21" y2="6" />
//                                                 <path d="M16 10a4 4 0 01-8 0" />
//                                             </svg>
//                                         </button>
//                                     </div>

//                                     <div className="meta">

//                                         {/* ⭐ Dynamic Rating */}
//                                         <div className="rating">
//                                             {[1, 2, 3, 4, 5].map((value) => (
//                                                 <svg
//                                                     key={value}
//                                                     onClick={() => handleRating(rings.id, value)}
//                                                     width="18"
//                                                     height="18"
//                                                     viewBox="0 0 24 24"
//                                                     fill={value <= (ratings[rings.id] || 0) ? "#FFD700" : "none"}
//                                                     stroke="#FFD700"
//                                                     strokeWidth="1.5"
//                                                     style={{ cursor: "pointer" }}
//                                                 >
//                                                     <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 
//                                                                      18.18 21.02 12 17.77 5.82 21.02 
//                                                                      7 14.14 2 9.27 8.91 8.26 12 2" />
//                                                 </svg>
//                                             ))}

//                                             {/* <span className="rcount">245 Reviews</span> */}
//                                         </div>

//                                         <div className="stock">In Stock</div>
//                                     </div>

//                                 </div>
//                             </div>
//                         </li>
//                     ))}
//                 </section>
//             </div>
//         </>
//     );
// };

// export default Rings;

import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";



const Rings = () => {
    const addToCart = async (product) => {
    try {
            await fetch("http://localhost:5000/cart", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    item_num: product.item_num,
                    prod_name: product.prod_name,
                    price: product.price,
                    image_url: product.image_url,
                    quantity: 1,
                })
            });
            
            window.dispatchEvent(new Event("cartUpdated"));
            console.log("Item added to cart!");
        } 
        catch (err) {
            console.error(err);
        }
    };
    const [ring, setRingProd] = useState([]);
    const [ratings, setRatings] = useState({}); // store rating for each product

    useEffect(() => {
        fetch("http://localhost:5000/rings")
            .then((res) => res.json())
            .then((ring) => setRingProd(ring));
    }, []);

    // Update rating for each product
    const handleRating = (productId, value) => {
        setRatings((prev) => ({ ...prev, [productId]: value }));
    };

    return (
        <>
            <div id="breadcrumbs">
                <div className="container">
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li>Rings</li>
                    </ul>
                </div>
            </div>

            <div id="content">
                <section className="products">
                    {ring.map((rings) => (
                        <li key={rings.item_num}>

                            {/* ⭐ Entire card clickable except Add to Cart */}
                                <div className="card">
                            <Link
                                to={`/product/rings/${rings.item_num}`}
                                style={{ textDecoration: "none", color: "inherit" }}
                            >
                                    <div className="badge">HOT SALE</div>

                                    <div className="tilt">
                                        <div className="img">
                                            <img src={rings.image_url} alt="Ring" />
                                        </div>
                                    </div>
                            </Link>        
                                    <div className="info">
                                        <h2 className="title">{rings.prod_name}</h2>
                                        <p className="desc">{rings.details}</p>

                                        <div className="bottom">
                                            <div className="price">
                                                <span className="new">Rs. {rings.price}</span>
                                            </div>
                                            <button className="btn" onClick={() => addToCart(rings)}>
                                                Add to Cart
                                            </button>
                                        </div>

                                        <div className="meta">

                                            {/* ⭐ Dynamic Rating System */}
                                            <div className="rating">
                                                {[1, 2, 3, 4, 5].map((value) => (
                                                    <svg
                                                        key={value}
                                                        onClick={(e) => {
                                                            e.preventDefault(); // stop navigation
                                                            handleRating(rings.id, value);
                                                        }}
                                                        width="18"
                                                        height="18"
                                                        viewBox="0 0 24 24"
                                                        fill={value <= (ratings[rings.id] || 0) ? "#FFD700" : "none"}
                                                        stroke="#FFD700"
                                                        strokeWidth="1.5"
                                                        style={{ cursor: "pointer" }}
                                                    >
                                                        <polygon points="12 2 15.09 8.26 22 9.27 
                                                                         17 14.14 18.18 21.02 
                                                                         12 17.77 5.82 21.02 
                                                                         7 14.14 2 9.27 
                                                                         8.91 8.26 12 2" />
                                                    </svg>
                                                ))}
                                            </div>

                                            <div className="stock">In Stock</div>
                                        </div>
                                    </div>
                                </div>
                            

                            {/* ⭐ Add to Cart button kept OUTSIDE Link */}

                        </li>
                    ))}
                </section>
            </div>
        </>
    );
};

export default Rings;
