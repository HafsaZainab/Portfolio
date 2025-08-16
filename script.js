
  

    document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault(); // prevent page reload

    let name = document.getElementById("fullName").value.trim();
    let email = document.getElementById("email").value.trim();
    let message = document.getElementById("message").value.trim();

    if (name === "" || email === "" || message === "") {
      alert("⚠️ Please fill in all fields before sending.");
      return;
    }

    alert("✅ Thanks " + name + "! Your message has been received.");
    
    // reset form
    this.reset();
  });