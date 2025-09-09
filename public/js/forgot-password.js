document.addEventListener("DOMContentLoaded",()=>{
    console.log('doom');
    // e.preventDefault();
    const form= document.querySelector("form");
    // const emailInput = form.querySelector("input[name='forgotEmail']");
    const send= document.getElementById("send");

    let messageBox= document.createElement("p");
    messageBox.style.marginTop="10px";
    // form.appendChild(messageBox);
      send.parentElement.appendChild(messageBox); // form ke andar append


    send.addEventListener("click", async()=>{
        // e.preventDefault();
        console.log('send send');
        const email=document.getElementById("forgot-email").value.trim().toLowerCase();
        console.log(email);
        
        if(!email){
            messageBox.textContent="Please enter your email";
            messageBox.style.color="red";
            return;
        }
        console.log(email);
        
        try{
            const res= await fetch("/forgot-password",{
                method:"POST",
                headers:
                {
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({forgotEmail: email})
            });

            const text= await res.json();
            messageBox.textContent= text.message;
            messageBox.style.color= res.ok ? "green": "red";
            
            

        }
        catch(err){
            messageBox.textContent="something went wrong";
            messageBox.style.color="red";
        }
    });
});