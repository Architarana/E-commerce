  const sidebarItems = document.querySelectorAll('.sidebar ul li');
    const sections = document.querySelectorAll('.section');

    sidebarItems.forEach(item => {
      item.addEventListener('click', () => {
        sidebarItems.forEach(i => i.classList.remove('active'));
        sections.forEach(sec => sec.classList.remove('active'));

        item.classList.add('active');
        document.getElementById(item.dataset.section).classList.add('active');
      });
    });

    document.addEventListener("DOMContentLoaded",()=>{
    const deletebtn= document.querySelectorAll(".btn-delete");

    deletebtn.forEach((btn)=>{
      btn.addEventListener("click", async()=>{
        const productId= btn.dataset.id;
        if(confirm("Are you sure you want to delte this item?")){
          try{
            const res= await fetch(`/api/products/${productId}`,{
              method: "DELETE",
            });
            const data= await res.json();
            if(data.success){
              alert(data.message);
              btn.closest("tr").remove();
            }
          }
          catch(err){
            console.error("Error deleting products", err);
          }
        }
      });
    });
    const editbtn= document.querySelectorAll(".btn-edit");
    editbtn.forEach((btn)=>{
      btn.addEventListener("click", async()=>{
        const productId= btn.dataset.id;
        const row = btn.closest("tr");

        const name= row.querySelector("td:nth-child(3)").innerText;
        const description=row.querySelector("td:nth-child(4)").innerText;
        const category = row.querySelector("td:nth-child(5)").innerText;
        const price= row.querySelector("td:nth-child(6)").innerText.replace("₹", "");
        const stock=row.querySelector("td:nth-child(7)").innerText;


        const newName=prompt("Enter new name", name);
        const newdescription=prompt("Enter new description", description);
        const newCategory = prompt("Enter new category", category);
        const newPrice= prompt("Enter new price", price);
        const newstock= prompt("Enter new stock", stock);
        
        if(newName && newdescription && newCategory && newPrice && newstock){
          try{
            const res= await fetch(`/api/products/${productId}`,{
              method:"PUT",
              headers: {"Content-Type": "application/json",
              },
              body:JSON.stringify({
                name: newName,
                description: newdescription, 
                  category: newCategory,
                price: Number(newPrice),
                stock: Number(newstock),
              })
            });
            const data= await res.json();
            if(data.success){
              alert(data.message);
              window.location.reload();

            row.querySelector("td:nth-child(3)").innerText = data.product.name;
            row.querySelector("td:nth-child(4)").innerText = data.product.description;
             row.querySelector("td:nth-child(5)").innerText = data.product.category;
            row.querySelector("td:nth-child(4)").innerText = "₹" + data.product.price;
            row.querySelector("td:nth-child(7)").innerText = data.product.stock;            }
          }
          catch(err){
            console.error("Error updating product", err);
          }
        }
      });
    });
    });