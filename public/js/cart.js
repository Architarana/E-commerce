document.querySelectorAll(".remove").forEach(btn=>{
    btn.addEventListener("click", async()=>{
        const productId= btn.getAttribute("data-id");

        try{
            const res = await fetch(`/cart-delete/${productId}`,{
                method: "DELETE",
                headers: {"Content-Type" : "application/json" },
                credentials:"include",
            });
            const data= await  res.json();

            if(data.success){
                btn.closest(".cart-item").remove();
                calculateTotal();

                const cartCountElem= document.getElementById("cart-count");
                if(cartCountElem){
                    cartCountElem.innerText= data.cartCount;
                }
            }

            else{
                alert("Error");
            }
        }
        catch(err){
            console.error(err);
        }
    });
});

document.querySelectorAll(".increase").forEach(btn=>{
    btn.addEventListener("click", async()=>{
        const cartItem= btn.closest(".cart-item");
        const productId= cartItem.querySelector(".remove").dataset.id;
        let qtySpan= cartItem.querySelector(".quantity span");
        let newQty= parseInt(qtySpan.textContent) + 1;

        qtySpan.textContent = newQty;

    let price = parseFloat(cartItem.querySelector(".item-total").dataset.price);

        await fetch(`/cart-update/${productId}`, {
            method: "PUT",
            headers: {"Content-Type" : "application/json"},
            body: JSON.stringify({qty : newQty})

        });
        calculateTotal();
    });
});

document.querySelectorAll(".decrease").forEach(btn=>{
    btn.addEventListener("click", async()=>{
        const cartItem= btn.closest(".cart-item");
        const productId= cartItem.querySelector(".remove").dataset.id;
         let qtySpan= cartItem.querySelector(".quantity span");
        let newQty= parseInt(qtySpan.textContent) - 1;

        let price = parseFloat(cartItem.querySelector(".item-total").dataset.price);


        if(newQty <= 0){
            cartItem.remove();
            await fetch(`/cart-delete/${productId}`,{
                method: "DELETE"
        });
        }
        else{
            qtySpan.textContent= newQty;
            await fetch(`/cart-update/${productId}`,{
             method: "PUT",
            headers: {"Content-Type" : "application/json"},
            body: JSON.stringify({qty : newQty})
            });
        }
            calculateTotal();
    });
});

function calculateTotal(){
    let grandTotal= 0;
    document.querySelectorAll(".cart-item").forEach(item=>{
        let qty= parseInt(item.querySelector(".quantity span").textContent);
        let price = parseInt(item.querySelector(".item-total").dataset.price);

        
        let subtotal= qty * price;
        item.querySelector(".item-total").textContent= subtotal;

        grandTotal += subtotal;
    });
    document.getElementById("cart-total").textContent= grandTotal;
}



const payBtn = document.querySelector(".pay-btn");

  if (payBtn) {
    payBtn.addEventListener("click", () => {
      const cartItems= document.querySelectorAll(".cart-item");
      if(cartItems.length===0){
        alert("Your cart is empty, Add items before proceeding to pay");
      }
      else{
      window.location.href = "/orders";
      }
    });

  }
  calculateTotal();