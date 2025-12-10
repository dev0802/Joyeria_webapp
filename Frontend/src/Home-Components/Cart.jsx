import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
// import "./CartModern.css";  // <-- add this

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);

  const loadCart = async () => {
    const res = await fetch("http://localhost:5000/cart");
    const data = await res.json();
    setCartItems(data);
  };

  useEffect(() => {
    loadCart();
  }, []);

  const updateQuantity = async (id, quantity) => {
    await fetch(`http://localhost:5000/cart/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ quantity }),
    });
    loadCart();
  };

  const deleteItem = async (id) => {
    await fetch(`http://localhost:5000/cart/${id}`, {
      method: "DELETE",
    });
    loadCart();
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <>
      <div id="breadcrumbs">
        <div className="container">
          <ul>
            <li><Link to="/">Home</Link></li>
            <li>Cart</li>
          </ul>
        </div>
      </div>
      <div className="cart-container">

        <h1 className="cart-title"> Your Shopping Cart</h1>

        <div className="cart-wrapper">

          {/* LEFT SIDE – ITEMS */}
          <div className="cart-items">
            {cartItems.length === 0 ? (
              <p className="empty-cart">Your cart is empty.</p>
            ) : (
              cartItems.map((item) => (
                <div key={item.id} className="cart-card">

                  <img src={item.image_url} alt="" className="cart-img" />

                  <div className="cart-info">
                    <h3>{item.prod_name}</h3>
                    {/* <p className="desc">{item.details}</p> */}
                    <p className="price">₹{item.price}</p>

                    <div className="actions">
                      <select
                        value={item.quantity}
                        onChange={(e) =>
                          updateQuantity(item.id, Number(e.target.value))
                        }
                      >
                        {[1, 2, 3, 4, 5].map((q) => (
                          <option key={q} value={q}>{q}</option>
                        ))}
                      </select>

                      <button
                        className="delete-btn"
                        onClick={() => deleteItem(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>

                  {/* <div className="item-total">
                    ₹{item.price * item.quantity}
                  </div> */}

                </div>
              ))
            )}
          </div>

          {/* RIGHT SIDE – SUMMARY */}
          <div className="cart-summary">
            <h2>Order Summary</h2>

            <div className="summary-row">
              <span>Subtotal</span>
              <strong>₹{subtotal}</strong>
            </div>

            <div className="summary-row">
              <span>Shipping</span>
              <strong>₹100</strong>
            </div>

            <hr />

            <div className="summary-row total">
              <span>Total</span>
              <strong>₹{subtotal + 100}</strong>
            </div>

            <button className="checkout-btn">
              Proceed to Checkout
            </button>
          </div>

        </div>
      </div>
    </>
  );
};

export default Cart;
// import React from "react";
// // import "./App.css";
// import { Link } from "react-router-dom";
// // import Products from "./Products";
// // import { Link } from "react-router-dom";

// const Cart = () => {
//   return (
//     <>
//       <header id="header">
//         <div className="container">
//           <span id="logo" title="Joyeria">
//             <img src="/logo-joyeria.png" alt="logo"/>Joyeria
//           </span>
//           <div className="right-links">
//             <ul>
//               <li>
//                 <Link to="/cart">
//                   <span className="ico-products"></span>3 products, $4 500.00
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/">
//                   <span className="ico-account"></span>Account
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/">
//                   <span className="ico-signout"></span>Sign out
//                 </Link>
//               </li>
//             </ul>
//           </div>
//         </div>
//       </header>

//       <nav id="menu">
//         <div className="container">
//           <div className="trigger"></div>
//           <ul>
//             <li>
//               <Link to="/products">New collection</Link>
//             </li>
//             <li>
//               <Link to="/Necklaces">Necklaces</Link>
//             </li>
//             <li>
//               <Link to="/Earrings">Earrings</Link>
//             </li>
//             <li>
//               <Link to="/Rings">Rings</Link>
//             </li>
//             <li>
//               <Link to="/products">Gift cards</Link>
//             </li>
//           </ul>
//         </div>
//       </nav>

//       <div id="breadcrumbs">
//         <div className="container">
//           <ul>
//             <li>
//               <Link to="/">Home</Link>
//             </li>
//             <li>Cart</li>
//           </ul>
//         </div>
//       </div>

//       <div id="body">
//         <div className="container">
//           <div id="content" className="full">
//             <div className="cart-table">
//               <table>
//                 <thead>
//                   <tr>
//                     <th className="items">Items</th>
//                     <th className="price">Price</th>
//                     <th className="qnt">Quantity</th>
//                     <th className="total">Total</th>
//                     <th className="delete"></th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   <tr>
//                     <td className="items">
//                       <div className="image">
//                         <img src="/images/6.jpg" alt="Item 1" />
//                       </div>
//                       <h3>
//                         <Link to="/">Lorem ipsum dolor</Link>
//                       </h3>
//                       <p>
//                         Dignissimos ducimus qui blanditiis praesentium voluptatum
//                         deleniti atque corrupti quos dolores et quas molestias
//                         excepturi sint occaecati cupiditate non provident,
//                         similique sunt in culpa qui officia deserunt mollitia animi.
//                       </p>
//                     </td>
//                     <td className="price">$1 350.00</td>
//                     <td className="qnt">
//                       <select>
//                         <option>1</option>
//                         <option>2</option>
//                       </select>
//                     </td>
//                     <td className="total">$1 350.00</td>
//                     <td className="delete">
//                       <Link className="ico-del"></Link>
//                     </td>
//                   </tr>

//                   <tr>
//                     <td className="items">
//                       <div className="image">
//                         <img src="/images/61.jpg" alt="Item 2" />
//                       </div>
//                       <h3>
//                         <Link to="/">illum qui dolorem eum fugiat</Link>
//                       </h3>
//                       <p>
//                         Quasi architecto beatae vitae dicta sunt explicabo. Nemo
//                         enim ipsam voluptatem quia voluptas sit aspernatur aut odit
//                         aut fugit, sed quia consequuntur magni dolores eos qui
//                         ratione voluptatem sequi nesciunt.
//                       </p>
//                     </td>
//                     <td className="price">$2 100.00</td>
//                     <td className="qnt">
//                       <select>
//                         <option>1</option>
//                         <option>2</option>
//                       </select>
//                     </td>
//                     <td className="total">$2 100.00</td>
//                     <td className="delete">
//                       <Link className="ico-del"></Link>
//                     </td>
//                   </tr>

//                   <tr>
//                     <td className="items">
//                       <div className="image">
//                         <img src="/images/62.jpg" alt="Item 3" />
//                       </div>
//                       <h3>
//                         <Link to="/">accusantium doloremque laudantium</Link>
//                       </h3>
//                       <p>
//                         Quasi architecto beatae vitae dicta sunt explicabo. Nemo
//                         enim ipsam voluptatem quia voluptas sit aspernatur aut odit
//                         aut fugit, sed quia consequuntur magni dolores eos qui
//                         ratione voluptatem sequi nesciunt.
//                       </p>
//                     </td>
//                     <td className="price">$1 050.00</td>
//                     <td className="qnt">
//                       <select>
//                         <option>1</option>
//                         <option>2</option>
//                       </select>
//                     </td>
//                     <td className="total">$1 050.00</td>
//                     <td className="delete">
//                       <Link className="ico-del"></Link>
//                     </td>
//                   </tr>
//                 </tbody>
//               </table>
//             </div>

//             <div className="total-count">
//               <h4>Subtotal: $4 500.00</h4>
//               <p>+shipment: $30.00</p>
//               <h3>
//                 Total to pay: <strong>$4 530.00</strong>
//               </h3>
//               <Link className="btn-grey">
//                 Finalize and pay
//               </Link>
//             </div>
//           </div>
//         </div>
//       </div>

//       <footer id="footer">
//         <div className="container">
//           <div className="cols">
//             <div className="col">
//               <h3>Frequently Asked Questions</h3>
//               <ul>
//                 <li>
//                   <Link to="/">Fusce eget dolor adipiscing</Link>
//                 </li>
//                 <li>
//                   <Link to="/">Posuere nisl eu venenatis gravida</Link>
//                 </li>
//                 <li>
//                   <Link to="/">Morbi dictum ligula mattis</Link>
//                 </li>
//                 <li>
//                   <Link to="/">Etiam diam vel dolor luctus dapibus</Link>
//                 </li>
//                 <li>
//                   <Link to="/">Vestibulum ultrices magna</Link>
//                 </li>
//               </ul>
//             </div>

//             <div className="col media">
//               <h3>Social media</h3>
//               <ul className="social">
//                 <li>
//                   <Link to="/">
//                     <span className="ico ico-fb"></span>Facebook
//                   </Link>
//                 </li>
//                 <li>
//                   <Link to="/">
//                     <span className="ico ico-tw"></span>Twitter
//                   </Link>
//                 </li>
//                 <li>
//                   <Link to="/">
//                     <span className="ico ico-gp"></span>Google+
//                   </Link>
//                 </li>
//                 <li>
//                   <Link to="/">
//                     <span className="ico ico-pi"></span>Pinterest
//                   </Link>
//                 </li>
//               </ul>
//             </div>

//             <div className="col contact">
//               <h3>Contact us</h3>
//               <p>
//                 Diana’s Jewelry INC.
//                 <br />
//                 54233 Avenue Street
//                 <br />
//                 New York
//               </p>
//               <p>
//                 <span className="ico ico-em"></span>
//                 <Link to="mailto:contact@dianasjewelry.com">
//                   contact@dianasjewelry.com
//                 </Link>
//               </p>
//               <p>
//                 <span className="ico ico-ph"></span>(590) 423 446 924
//               </p>
//             </div>

//             <div className="col newsletter">
//               <h3>Join our newsletter</h3>
//               <p>
//                 Sed ut perspiciatis unde omnis iste natus sit voluptatem
//                 accusantium doloremque laudantium.
//               </p>
//               <form>
//                 <input type="text" placeholder="Your email address..." />
//                 <button type="submit"></button>
//               </form>
//             </div>
//           </div>

//           <p className="copy">
//             Copyright 2013 Jewelry. All rights reserved.
//           </p>
//         </div>
//       </footer>
//     </>
//   );
// };

// export default Cart;

// import React, { useEffect, useState } from "react";
// import { Link } from "react-router-dom";

// const Cart = () => {
//   const [cartItems, setCartItems] = useState([]);

//   // Load cart items from backend
//   const loadCart = async () => {
//     const res = await fetch("http://localhost:5000/cart");
//     const data = await res.json();
//     setCartItems(data);
//   };

//   useEffect(() => {
//     loadCart();
//   }, []);

//   // Update quantity
//   const updateQuantity = async (id, quantity) => {
//     await fetch(`http://localhost:5000/cart/${id}`, {
//       method: "PUT",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ quantity }),
//     });
//     loadCart();
//   };

//   // Delete item
//   const deleteItem = async (id) => {
//     await fetch(`http://localhost:5000/cart/${id}`, {
//       method: "DELETE",
//     });
//     loadCart();
//   };

//   // Calculate totals
//   const subtotal = cartItems.reduce(
//     (sum, item) => sum + item.price * item.quantity,
//     0
//   );

//   return (
//     <>
//       <div id="breadcrumbs">
//         <div className="container">
//           <ul>
//             <li><Link to="/">Home</Link></li>
//             <li>Cart</li>
//           </ul>
//         </div>
//       </div>

//       <div id="body">
//         <div className="container">
//           <div id="content" className="full">
//             <div className="cart-table">
//               <table className="cart-grid">
//                 <thead>
//                   <tr>
//                     <th>Items</th>
//                     <th>Price</th>
//                     <th>Quantity</th>
//                     <th>Total</th>
//                     <th></th>
//                   </tr>
//                 </thead>

//                 <tbody>
//                   {cartItems.map((item) => (
//                     <tr key={item.cart_id}>
//                       {/* ITEMS COLUMN */}
//                       <td className="item-column">
//                         <img src={item.image_url} alt={item.prod_name} className="cart-img" />
//                         <div className="details">
//                           <h3>{item.prod_name}</h3>
//                           <p>{item.details}</p>
//                         </div>
//                       </td>

//                       {/* PRICE */}
//                       <td className="price">₹{item.price}</td>

//                       {/* QUANTITY */}
//                       <td className="quantity">
//                         <select
//                           value={item.quantity}
//                           onChange={(e) =>
//                             updateQuantity(item.cart_id, Number(e.target.value))
//                           }
//                         >
//                           {[1, 2, 3, 4, 5].map((val) => (
//                             <option key={val} value={val}>{val}</option>
//                           ))}
//                         </select>
//                       </td>

//                       {/* TOTAL */}
//                       <td className="total">₹{item.price * item.quantity}</td>

//                       {/* DELETE */}
//                       <td className="delete">
//                         <span
//                           className="ico-del"
//                           onClick={() => deleteItem(item.cart_id)}
//                         ></span>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>


//             <div className="total-count">
//               <h4>Subtotal: ₹{subtotal}</h4>
//               <p>+ shipment: ₹100</p>
//               <h3>
//                 Total to pay: <strong>₹{subtotal + 100}</strong>
//               </h3>

//               <Link className="btn-grey">Finalize and Pay</Link>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Cart;

