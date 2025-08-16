// document.getElementById("contactForm").addEventListener("submit", function(e) {
//     e.preventDefault(); // prevent page reload

//     let name = document.getElementById("fullName").value.trim();
//     let email = document.getElementById("email").value.trim();
//     let message = document.getElementById("message").value.trim();

//     if (name === "" || email === "" || message === "") {
//       alert("⚠️ Please fill in all fields before sending.");
//       return;
//     }
//     let contactData = {
//       name:name,
//       email:email,
//       message:message
//     };
//     localStorage.setItem("contactData", JSON.stringify(contactData));

//     alert("✅ Thanks " + name + "! Your message has been received.");
    
//     // reset form
//     this.reset();
//   });
//   <script>
  document.querySelector("form").addEventListener("submit", function(e) {
    e.preventDefault(); // prevent page reload

    let name = document.querySelector("input[placeholder='Full Name']").value.trim();
    let email = document.querySelector("input[placeholder='Email']").value.trim();
    let message = document.getElementById("Message").value.trim();

    if (name === "" || email === "" || message === "") {
      alert("⚠️ Please fill in all fields before sending.");
      return;
    }

    // Save data to local storage
    let contactData = {
      name: name,
      email: email,
      message: message
    };
    localStorage.setItem("contactData", JSON.stringify(contactData));

    alert("✅ Thanks " + name + "! Your message has been saved.");

    // Reset form
    this.reset();
  });