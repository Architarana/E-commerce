document.addEventListener("DOMContentLoaded", () => {
  const Explorebtn = document.getElementById("Explore-btn");
  if(Explorebtn){
  Explorebtn.addEventListener("click", () => {
    window.location.href = "/products"; 
  });
}

const modal= document.getElementById("productModal");
const modalName= document.getElementById("modalName");
const modalPrice= document.getElementById("modalPrice");
const modalImage=document.getElementById("modalImage");
const modalWeight= document.getElementById("modalWeight");
const closeModal= document.getElementById("closeModal");
const addToCartBtn= document.getElementById("addToCartBtn");

document.querySelectorAll(".product-card").forEach(card =>{
  card.addEventListener("click", ()=>{
    
    const name= card.dataset.name;
    const price= card.dataset.price;
    const weight= card.dataset.weight;
    const image= card.dataset.image;

    modalName.textContent= name;
    modalPrice.textContent= price;
    modalWeight.textContent= weight;
    modalImage.src= image;
   
    modal.style.display="block";

    addToCartBtn.dataset.name= name;
    addToCartBtn.dataset.price= price;
    addToCartBtn.dataset.weight= weight;
    addToCartBtn.dataset.image= image;

  });
});
  closeModal.addEventListener("click", ()=>{
    modal.style.display="none";
  });

  window.addEventListener("click", (e)=>{
   if(e.target=== modal){
    modal.style.display ="none";
   }
  });
   
  addToCartBtn.addEventListener("click",()=>{
   window.location.href="/login";
  })
});
