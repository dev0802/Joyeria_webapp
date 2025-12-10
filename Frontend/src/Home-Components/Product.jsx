import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const ProductPage = () => {
  const { category, id } = useParams();
  const [item, setItem] = useState(null);

  useEffect(() => {
    // fetch whole category list
    fetch(`http://localhost:5000/${category}`)
      .then(res => res.json())
      .then(data => {
        const productId = Number(id);   // convert
        const product = data.find(p => p.item_num === productId);
        setItem(product);
      });
  }, [category, id]);

  if (!item) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;

  return (
    <>
      <div id="breadcrumbs">
        <div className="container">
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to = "/rings">{category.charAt(0).toUpperCase() + category.slice(1)}</Link></li>
            <li> {item.prod_name}</li>
          </ul>
        </div>
      </div>

      <div id="body">
        <div className="container">
          <div className="product">
            <div className="image">
              <img src={item.image_url} alt={item.prod_name} />
            </div>

            <div className="details">
              <h1>{item.prod_name}</h1>
              <h3>Rs. {item.price}</h3>
              <p>{item.details}</p>

              <div className="actions">
                <label>Quantity:</label>
                <select><option>1</option></select>
                <button className="btn-grey">Add to cart</button>
              </div>

            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ProductPage;