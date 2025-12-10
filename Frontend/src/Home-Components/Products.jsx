import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../App.css"; // your original css
import "../images/11.jpg"; // ensures Webpack includes images

function Products() {
  const [ring, setringprod] = useState([]);
  const [count, setcount] = useState(0);
  useEffect(() => {
    alert(count);
  }, [count]);

  useEffect(() => {
    fetch("http://localhost:5000/rings")
      .then((res) => res.json())
      .then((ring) => setringprod(ring))
  }, []);

  return (
    <>
      <div id="breadcrumbs">
        <div className="container">
          <ul>
            <li><Link to="/">Home</Link></li>
            <li>Product results</li>
          </ul>
        </div>
      </div>

      {/* <div id="body">
        <div className="container">
          <div className="pagination">
            <ul>
              <li><Link to="#"><span className="ico-prev"></span></Link></li>
              <li><Link to="#">1</Link></li>
              <li className="active"><Link to="#">2</Link></li>
              <li><Link to="#">3</Link></li>
              <li><Link to="#">4</Link></li>
              <li><Link to="#">5</Link></li>
              <li><Link to="#"><span className="ico-next"></span></Link></li>
            </ul>
          </div>

          <div className="products-wrap">
            <aside id="sidebar">
              <div className="widget">
                <h3>Products per page:</h3>
                <fieldset>
                  <input defaultChecked type="checkbox" />
                  <label>8</label>
                  <input type="checkbox" />
                  <label>16</label>
                  <input type="checkbox" />
                  <label>32</label>
                </fieldset>
              </div>
              <div className="widget">
                <h3>Sort by:</h3>
                <fieldset>
                  <input defaultChecked type="checkbox" />
                  <label>Popularity</label>
                  <input type="checkbox" />
                  <label>Date</label>
                  <input type="checkbox" />
                  <label>Price</label>
                </fieldset>
              </div>
              <div className="widget">
                <h3>Condition:</h3>
                <fieldset>
                  <input defaultChecked type="checkbox" />
                  <label>New</label>
                  <input type="checkbox" />
                  <label>Used</label>
                </fieldset>
              </div>
              <div className="widget">
                <h3>Price range:</h3>
                <fieldset>
                  <div id="price-range"></div>
                </fieldset>
              </div>
            </aside> */}

      <div id="content">
        <section className="products">
          {ring.map((item) => (
            <li>
              <div class="card">
                <div class="badge">HOT SALE</div>
                <div class="tilt">
                  <div class="img"><img src={item.image_url} alt="Premium Laptop" /></div>
                </div>
                <div class="info">
                  {/* <div class="cat">High-Performance Laptop</div> */}
                  <h2 class="title">{item.prod_name} </h2>
                  <p class="desc">{item.details}</p>
                  <div class="bottom">
                    <div class="price">
                      <span class="new">Rs. {item.price}</span>
                    </div>
                    <button class="btn" onClick={() => {
                      setcount(count + 1);
                    }}>
                      <span>Add to Cart</span>
                      <svg class="icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4" />
                        <line x1="3" y1="6" x2="21" y2="6" />
                        <path d="M16 10a4 4 0 01-8 0" />
                        {/* console.log(count); */}
                      </svg>
                    </button>
                  </div>
                  <div class="meta">
                    <div class="rating">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="rgba(255, 215, 0, 1)" stroke="#FFD700" stroke-width="0.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFD700" stroke="#FFD700" stroke-width="0.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFD700" stroke="#FFD700" stroke-width="0.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFD700" stroke="#FFD700" stroke-width="0.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="#FFD700" stroke="#FFD700" stroke-width="0.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" /></svg>
                      <span class="rcount">245 Reviews</span>
                    </div>
                    <div class="stock">In Stock</div>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </section>
      </div>
      {/* </div> */}
      {/* // </div> */}
      {/* // </div> */}
    </>
  );
}

export default Products;
