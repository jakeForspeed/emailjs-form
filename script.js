  // 🔑 Replace with your Public Key
  emailjs.init("JaSg2WXMtMi9vNSlz");

  function sendEmail() {
    const btn = document.getElementById("submitBtn");

    const params = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      age: document.getElementById("age").value,
      address: document.getElementById("address").value,
      gender: document.getElementById("gender").value,
      message: document.getElementById("message").value,
      date: new Date().toLocaleString()
    };

    // ✅ Basic validation
    if (!params.name || !params.email || !params.age || !params.address || !params.gender || !params.message) {
      alert("Please fill all fields");
      return;
    }

    btn.innerText = "Sending...";
    btn.disabled = true;

    emailjs.send("service_bf9z7gg", "template_n9d2s6b", params)
      .then(function() {
        document.getElementById("form-container").innerHTML =
          "<h2 class='success'>✅ Data submitted successfully!</h2>";
      })
      .catch(function(error) {
        alert("❌ Failed to send.");
        console.error(error);
        btn.innerText = "Submit";
        btn.disabled = false;
      });
  }