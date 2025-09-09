document.addEventListener("DOMContentLoaded", () => {
    const resetBtn = document.getElementById("reset");
    const newPasswordInput = document.getElementById("newPassword");
    const confirmPasswordInput = document.getElementById("confirmPassword");
    const tokenInput = document.getElementById("token");
    const messageBox = document.getElementById("message");

    resetBtn.addEventListener("click", async (e) => {
        e.preventDefault();

        const newPassword = newPasswordInput.value.trim();
        const confirmPassword = confirmPasswordInput.value.trim();
        const token = tokenInput.value;

        if (!newPassword || !confirmPassword) {
            messageBox.textContent = "Please fill all fields";
            messageBox.style.color = "red";
            return;
        }

        if (newPassword !== confirmPassword) {
            messageBox.textContent = "Passwords do not match";
            messageBox.style.color = "red";
            return;
        }

        try {
            const res = await fetch("/reset-password", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ Token: token, NewPassword: newPassword })
            });

            const data = await res.json();
            messageBox.textContent = data.message;
            messageBox.style.color = res.ok ? "green" : "red";

            if (res.ok) {
                newPasswordInput.value = "";
                confirmPasswordInput.value = "";
            }
        } catch (err) {
            messageBox.textContent = "Something went wrong";
            messageBox.style.color = "red";
        }
    });
});
