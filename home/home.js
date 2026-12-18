let productAvailable=[];
function fetechingData(){
    fetch("https://dummyjson.com/products")
    .then((result)=>{
        return result.json();
    })
    .then((val)=>{
        // console.log(val.products);
       productAvailable=val.products;
       localStorage.setItem("allproducts",JSON.stringify(productAvailable));
       
       displayProduct(productAvailable)
    });
}
fetechingData();

function displayProduct(prod){
    // console.log(prod);
    let output="";
    prod.map((val,index)=>{
    output+=`
       <main>
            <img src="${val.thumbnail}"/>
            <h2>${val.title}</h2>
            <h4>${val.category}</h4>
            <div class="top">
            <button class="rating">rating:${val.rating}</button>
            <h5>price:${Math.round(val.price*90)}</h5>
            </div>
            <div class="bottom">
            <h5>instock:${val.stock}</h5>
            <button class="detail" onclick="details(${val.id})">Details</button>
            </div>
             </main>
             
       `;
    });
     console.log(output);
        document.getElementById("productContainer").innerHTML=output; 
}
    document.getElementById("searchProduct").addEventListener("input",(e)=>{
        let searchTerm=e.target.value.toLowerCase();
        // console.log(searchTerm);

        let filteredproduct=productAvailable.filter((val)=>{
            return val.title.toLowerCase().includes(searchTerm) || val.category.toLowerCase().includes(searchTerm);

        })
        displayProduct(filteredproduct);
    })

function details(productId){
    // console.log(productId);

    localStorage.setItem("productId",productId);
    window.location.href="../details/details.html";
    
}

function logout(){
    localStorage.removeItem("userInfo");
    window.location.href="../Registration&Login/login.html";
}