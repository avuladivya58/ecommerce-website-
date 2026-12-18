document.addEventListener("DOMContentLoaded",()=>{
    let productAvailable=JSON.parse(localStorage.getItem("allproducts"))
    let productId=localStorage.getItem("productId")
    let productDetails=document.getElementById("productDetails")

    // console.log(productDetails,productAvailable,productId);
    if(productAvailable && productId){
    let selectedProduct=productAvailable.find((v)=>{
        return v.id==productId
    });
    console.log(selectedProduct);
    if(selectedProduct){
        let price=Math.round(selectedProduct.price *90);
        productDetails.innerHTML=`
        <main>
        <div id="tophalf">
        <div id="pimg">
        <img src="${selectedProduct.images[0]}"/>
        </div>
        <div id="pdetail">
        <h2 id="title">${selectedProduct.title}</h2>
        <p id="brand"><strong>Brand:</strong>${selectedProduct.brand}</p>
        <p id="category"><strong>Category:</strong>${selectedProduct.category}</p>
        <p id="descrip"><strong>Description:</strong>${selectedProduct.description}</p>
        <p id="price"><strong>Price:</strong><i class="fa-solid fa-indian-rupee-sign"></i>
        <strong id="priceR">${price}</strong></p>
        <div id="butn">
        <button id="addToCart">Add to Cart</button>
        <button id="backToHome">Back to Home</button>
        </div>
        </div>
        </div>
        <div id="review">
        <h1>Customer reviews</h1>
        <hr>
        ${selectedProduct.reviews.map((review)=>`
        <div id="ratings">${"⭐".repeat(review.rating)}${"🖤".repeat(5-review.rating)}</div>
        <p id="comment">${review.comment}</p>
        <p id="nam">By <strong>${review.reviewerName}</strong> On ${new Date (review.date)}</p>
        <hr>
        `).join("")}
        </div>
        </main>
        `;
document.getElementById("backToHome").addEventListener("click",()=>{
    window.location.href="../home/home.html"
})
document.getElementById("addToCart").addEventListener("click",()=>{
    cartproducts(selectedProduct)
})
    }else{
        productDetails.innerHTML=`<p>Product is not available</p>`;
    }
}else {
    productDetails.innerHTML=`<p>Product not found</p>`;
}
});

function cartproducts(product){
    let cart=JSON.parse(localStorage.getItem("cart")) || [];
    let already = cart.find(item => item.id == product.id);
    if(already){
        alert("Already in Cart!");
        return;
    }
    product.qty = 1;
    cart.push(product);
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Product added to cart!!!");
}

