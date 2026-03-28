document.getElementById("contactForm").addEventListener("submit", async function(e) {
  e.preventDefault();

  console.log("🔥 Form submitted");

  const formData = {
    name: this.name.value,
    email: this.email.value,
    message: this.message.value
  };

  try {
    const res = await fetch("http://localhost:3000/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(formData)
    });

    const data = await res.text();
    console.log("✅ Response:", data);
    alert(data);

  } catch (error) {
    console.log("❌ FETCH ERROR:", error);
  }
});