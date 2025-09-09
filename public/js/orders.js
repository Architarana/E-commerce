document.addEventListener("DOMContentLoaded",()=>{
    const sidebarItems= document.querySelectorAll(".sidebar ul li");
    const sections = document.querySelectorAll(".section");

    function showPopup(message, type = "success") {
  let popup = document.getElementById("custom-popup");
  let popupMsg;

  if (!popup) {
    popup = document.createElement("div");
    popup.id = "custom-popup";
    popup.style.position = "fixed";
    popup.style.top = "50%";
    popup.style.left = "50%";
    popup.style.transform = "translate(-50%, -50%)";
    popup.style.padding = "20px 40px";
    popup.style.borderRadius = "12px";
    popup.style.fontSize = "18px";
    popup.style.fontWeight = "bold";
    popup.style.zIndex = "1000";
    popup.style.boxShadow = "0px 6px 15px rgba(0,0,0,0.3)";
    popup.style.display = "none";
    popup.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    popup.style.textAlign = "center";

    popupMsg = document.createElement("p");
    popupMsg.id = "popup-message";
    popup.appendChild(popupMsg);

    document.body.appendChild(popup);
  } else {
    popupMsg = document.getElementById("popup-message");
  }

  if (type === "success") {
    popup.style.background = "#4CAF50";
    popup.style.color = "white";
  } else {
    popup.style.background = "#f44336";
    popup.style.color = "white";
  }

  popupMsg.textContent = message;
  popup.style.display = "block";
  popup.style.opacity = "1";

  setTimeout(() => {
    popup.style.opacity = "0";
    setTimeout(() => {
      popup.style.display = "none";
    }, 500);
  }, 2000);
}


    sidebarItems.forEach(item =>{
        item.addEventListener("click", ()=>{
            sidebarItems.forEach(i => i.classList.remove("active"));
            sections.forEach(sec => sec.classList.remove("active"));

            item.classList.add("active");
            const target= item.getAttribute("data-section");
            document.getElementById(target).classList.add("active");
        });
    });
    const upiRadio= document.getElementById("upi");
    const codRadio= document.getElementById("cod");
    const upiBox= document.getElementById("upiBox");

    if(upiRadio && codRadio && upiBox){
        upiRadio.addEventListener("change", ()=>{
            upiBox.style.display="block";
        });
        codRadio.addEventListener("change", ()=>{
            upiBox.style.display="none";
        });
    }

    const addressForm= document.querySelector(".address-form");
    if(addressForm){
        addressForm.addEventListener("submit", async (e)=>{
            e.preventDefault();

            const pincode= document.getElementById("pincode").value.trim();

            if(!/^\d{6}$/.test(pincode)){
                 showPopup("Pincode must be exactly 6 digits","error");
                return;
            }

            const addressData={
                houseNo: document.getElementById("houseNo").value,
                area: document.getElementById("area").value,
                location: document.getElementById("location").value,
                city: document.getElementById("city").value,
                pincode,
            };
            try{
                const res= await fetch("/address",{
                    method: "POST",
                    headers: {"Content-Type" : "application/json",
                    },
                    body: JSON.stringify(addressData),
                    credentials: "include"
                });
                const data= await res.json();
                if(data.success){
                    alert("Data Saved Successfully");
                    addressForm.reset();
                }
                else{
                    alert("Failed to save Address");
                }
            }
           catch(err){
            console.error(err);
            alert("Something went wrong");
           }
        });
    }

    const personalform= document.querySelector(".personal-form");
    if(personalform){
        personalform.addEventListener("submit", async(e)=>{
         e.preventDefault();

         const email= document.getElementById("email").value.trim();
         const phone= document.getElementById("phone").value.trim();

         if(!/^\d{10}$/.test(phone)){
           showPopup("Phone number must be 10 digits","error");
           return ;
         }
      if(!email.includes("@") || !email.includes(".com")){
      showPopup("Enter a valid email ending with .com","error");
      return;
      }

         const personalData={
            firstName: document.getElementById("firstName").value,
            lastName: document.getElementById("lastName").value,
            email,
            phone,
            gender: document.getElementById("gender").value,
         };
         try{
            const res= await fetch("/personal-details",{
                method: "POST",
                headers: {"Content-Type": "application/json",
                },
                body: JSON.stringify(personalData),
                credentials:"include"
            });
            const data= await res.json();
            if(data.success){
            showPopup("Personal details saved successfully");
                personalform.reset();
            }
            else{
               showPopup("Failed to save personal details","error");
            }
         }
         catch(err){
            console.error(err);
          showPopup("Something went wrong","error");
         }
        })
    }


    const paymentForm = document.querySelector("#payment-form");

    if(paymentForm){
        paymentForm.addEventListener("submit", async(e)=>{
            e.preventDefault();

           try{
            const personalRes= await fetch("/check-personal-details",{
                method: "GET",
                credentials: "include",
            });
            const personalData= await personalRes.json();
            if(!personalData.saved){
              showPopup("Please save your personal details before proceeding","error");
                return;
            }

            const addressRes = await fetch("/check-address",{
                method:"GET",
                credentials:"include",
            });
            const addressData= await addressRes.json();
            if(!addressData.saved){
                alert("please save your address details before proceeding");
                return;
            }
            const selectedMethod=  document.querySelector("input[name='paymentMethod']:checked")?.value;
            const upiId= document.getElementById("upiId").value;


            if(!selectedMethod){
                showPopup("Please select a payment method","error");
                return;
            }

            const  paymentData= {
                paymentMethod: selectedMethod,
                upiId: selectedMethod === "UPI" ? upiId : null,
            };
                const res= await fetch("/create-order",{
                    method: "POST",
                   headers: {"Content-Type": "application/json",
                   },
                   body: JSON.stringify(paymentData),
                   credentials: "include",
                });
            const data= await res.json();
            if(data.success){
                showPopup("Order placed successfully");
                window.location.reload();
            }
            else{
                showPopup("Failed to place order","error");
            }
            }
            catch(err){
                console.error(err);
                showPopup("Something went wrong","error");
            }
        });
    }

    const logoutBtn= document.querySelector("#logout .btn-update");

    if(logoutBtn){
        logoutBtn.addEventListener("click", async()=>{
            try{
                const res = await fetch("/logout",{
                    method: "POST",
                    credentials: "include"
                });
                const data= await res.json();
                if(data.success){
                    window.location.href= "/firstpage";
                }
                else{
                    alert("Logout Failed");
                }
            }
            catch(err){
                console.error(err);
               showPopup("Something went wrong","error");
            }
        })
    }
});
