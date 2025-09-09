document.addEventListener("DOMContentLoaded", async() => {
     const filterBtns= document.querySelectorAll(".filter-btn");
     const productCards= document.querySelectorAll(".product-card");
     const addbtns = document.querySelectorAll(".add");
    const cartCountElem = document.getElementById("cart-count");
 const popup = document.createElement("div");
    popup.id = "cart-popup";
    popup.style.position = "fixed";
    popup.style.top = "50%";
    popup.style.left = "50%";
    popup.style.transform = "translate(-50%, -50%)";
    popup.style.padding = "20px 40px";
    popup.style.background = "#4CAF50";
    popup.style.color = "white";
    popup.style.fontSize = "20px";
    popup.style.fontWeight = "bold";
    popup.style.borderRadius = "12px";
    popup.style.boxShadow = "0px 6px 15px rgba(0,0,0,0.3)";
    popup.style.display = "none";
    popup.style.zIndex = "1000";
    popup.style.textAlign = "center";
    popup.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    document.body.appendChild(popup);



     function showPopup(message) {
        popup.innerText = message;
        popup.style.display = "block";

        setTimeout(() => {
            popup.style.opacity = "0";
        }, 3000);

        setTimeout(() => {
            popup.style.display = "none";
            popup.style.opacity = "1";
        }, 2000);
    }


    filterBtns.forEach(btn =>{
      btn.addEventListener("click", ()=>{
     const selectedCategory = btn.dataset.category.toLowerCase().trim();

        productCards.forEach(card=>{
            const cardCategory= card.dataset.category.toLowerCase().trim();

            if(selectedCategory === "all" || cardCategory === selectedCategory){
                card.style.display= "block";
            }
            else{
                card.style.display="none";
            }
        });
      });
    });

    try{
        const res= await fetch("/cart-count",{
            credentials: "include"
        });
        const data= await res.json();
        cartCountElem.innerText= data.cartCount;
    }
    catch(err){
        console.error("error fetching cart count", err);
    }


    addbtns.forEach(btn => {
        btn.addEventListener("click", async (e) => {
            try {
                const res = await fetch("/check-auth", {
                    credentials: "include"
                });
                const data = await res.json();

                if (!data.authenticated) {
                    window.location.href = "/login";
                } else {
                    const productCard = e.target.closest(".product-card");

                    const id= productCard.dataset.id;
                    const name = productCard.querySelector("h3").innerText;
                    const price = parseInt(productCard.querySelector("p").innerText.replace("₹", ""));
                    const image = productCard.querySelector("img").src;

                    const addRes = await fetch("/cart-add", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({id, name, price, image }),
                         credentials: "include"
                    });

                    const result = await addRes.json();
                    if (result.success) {
                        cartCountElem.innerText = result.cartCount;
                       showPopup(`${name} added to cart`);
                    }
                }
            } catch (err) {
                console.error("Error in adding to cart", err);
            }
        });
    });
});
