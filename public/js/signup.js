let signupbtn = document.getElementById("signup-button");

signupbtn.addEventListener("click", async (e) => {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let pass = document.getElementById("password").value;
  let role = document.getElementById("role").value;

  if (!name || !email || !pass || !role) {
    showPopup("All fields are required!", "error");
    return;
  }

  try {
    const res = await fetch("/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        Username: name,
        Email: email,
        Password: pass,
        Role: role,
      }),
    });

    const result = await res.json();

    if (!res.ok) {
      showPopup(result.message || "Signup failed!", "error");
    } else {
      showPopup("Signup Successful! Redirecting...", "success");

      document.getElementById("name").value = "";
      document.getElementById("email").value = "";
      document.getElementById("password").value = "";

      setTimeout(() => {
        window.location.href = "/login";
      }, 2000);
    }
  } catch (err) {
    console.error("Error during signup", err);
    showPopup("Something went wrong!", "error");
  }
});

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

function togglePassword(){
  const passField= document.getElementById("password");
  const toggleIcon= document.getElementById("toggle-password");
  if(passField.type == "password"){
    passField.type="text";
    toggleIcon.textContent="🙈";
  }
  else{
    passField.type="password";
    toggleIcon.textContent="👁";
  }
}

