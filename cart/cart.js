document.addEventListener("DOMContentLoaded",()=>{
    displayCart();
});

function displayCart(){
    let cart=JSON.parse(localStorage.getItem("cart")) || [];
    let cartContent=document.getElementById("cartContent")
    let totalPrice=document.getElementById("totalPrice");
    // console.log(cart,totalPrice,cartContent);
    let totalBill=0;
    cartContent.innerHTML="";

    if(cart.length==0){
        cartContent.innerHTML=`<p>Your cart is empty.<a href = "../home/home.html">Start Shopping....</a></p>`
        totalPrice.innerHTML="";
    }else{
        cart.map((val, index)=>{
            console.log(val);
            totalBill+=val.price*90*(val.qty || 1);
            let newElement=document.createElement("div")
            newElement.setAttribute("class","prod-info");
            newElement.innerHTML=`
             <div class="top">
             <div class="image">
             <img src="${val.thumbnail}"/>
             </div>
             <div class="text">
              <h4>${val.title}</h4>
              <h3>Availability:${val.availabilityStatus}</h3>
              <h3>category:${val.category}</h3>
              <h3>Return Policy:${val.returnPolicy}</h3>
              <h3>Shipping Information:${val.shippingInformation}</h3>
              <h3>stock:${val.stock}</h3>
              <h3>Warranty Information:${val.warrantyInformation}</h3>
              <h3>price:${Math.round(val.price*90)}</h3>
              </div>
              <div>
              <button onclick="removeFromCart(${index})">Remove</button>
              </div>
              </div>
            `;
            cartContent.append(newElement);
            totalPrice.innerHTML=`<h2>your Bill is ${totalBill}</h2>`
        });
    }
    
}

function removeFromCart(index){
    let cart=JSON.parse(localStorage.getItem("cart"))
    cart.splice(index,1);
    localStorage.setItem("cart",JSON.stringify(cart));
    displayCart()
}

function checkout(){
    if(confirm("order placed successfully !!!")){
        localStorage.removeItem("cart");
        displayCart();
    }
}