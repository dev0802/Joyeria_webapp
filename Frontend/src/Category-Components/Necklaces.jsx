import React from "react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
const Necklaces = () => {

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

    const [necklace, setnecklacesprod] = useState([]);
    const [ratings, setRatings] = useState({});
    useEffect(() => {
        fetch("http://localhost:5000/necklaces")
            .then((res) => res.json())
            .then((necklace) => setnecklacesprod(necklace))
    }, []);

    const handleRating = (productId, value) => {
        setRatings((prev) => ({ ...prev, [productId]: value }));
    };

    return (
        <>
            <div id="breadcrumbs">
                <div className="container">
                    <ul>
                        <li><Link to="/">Home</Link></li>
                        <li>Necklaces</li>
                    </ul>
                </div>
            </div>

            <div id="content">
                <section className="products">
                    {necklace.map((necklace) => (
                        <li key={necklace.item_num}>

                            {/* ⭐ Entire card clickable except Add to Cart */}
                                <div className="card">
                            <Link
                                to={`/product/necklaces/${necklace.item_num}`}
                                style={{ textDecoration: "none", color: "inherit" }}
                            >
                                    <div className="badge">HOT SALE</div>

                                    <div className="tilt">
                                        <div className="img">
                                            <img src={necklace.image_url} alt="Ring" />
                                        </div>
                                    </div>

                            </Link>
                                    <div className="info">
                                        <h2 className="title">{necklace.prod_name}</h2>
                                        <p className="desc">{necklace.details}</p>

                                        <div className="bottom">
                                            <div className="price">
                                                <span className="new">Rs. {necklace.price}</span>
                                            </div>
                                            <button className="btn" style={{ marginTop: "10px" }} onClick={() => {addToCart(necklace)}}>
                                                <span>Add to Cart</span>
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
                                                            handleRating(necklace.id, value);
                                                        }}
                                                        width="18"
                                                        height="18"
                                                        viewBox="0 0 24 24"
                                                        fill={value <= (ratings[necklace.id] || 0) ? "#FFD700" : "none"}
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
}

export default Necklaces;