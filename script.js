function sendMail() {
  const nameInput = document.getElementById("name").value.trim();
  const emailInput = document.getElementById("email").value.trim();
  const messageInput = document.getElementById("message").value.trim();
  const msgBox = document.getElementById("status-message");

  // 1. Check if any of the fields are empty
  if (!nameInput || !emailInput || !messageInput) {
    msgBox.innerHTML = "Please fill in all fields.";
    msgBox.style.color = "red";
    return; // 2. Stop the function here so the email doesn't send
  }

  // 3. If fields are filled, proceed with sending
  let parms = {
    name: nameInput,
    email: emailInput,
    message: messageInput,
  };

  emailjs.send("service_ss8zm0r", "template_1qbb4hp", parms).then(
    function (res) {
      msgBox.innerHTML = "Message sent successfully!";
      msgBox.style.color = "green";
      
      // Optional: Clear the input fields after a successful send
      document.getElementById("name").value = "";
      document.getElementById("email").value = "";
      document.getElementById("message").value = "";
    },
    function (error) {
      msgBox.innerHTML = "Failed to send message. Please try again.";
      msgBox.style.color = "red";
    }
  );
}



 document.addEventListener("DOMContentLoaded", function() {
        const menuBtn = document.getElementById('menuBtn');
        const navLinks = document.getElementById('navLinks');

        if (menuBtn && navLinks) {
            menuBtn.addEventListener('click', function(e) {
                e.preventDefault(); 
                
                // Toggles the menu sliding in
                navLinks.classList.toggle('active');
                
                // Toggles the hamburger turning into an 'X'
                menuBtn.classList.toggle('open'); 
            });

            // Closes the menu AND resets the 'X' back to a hamburger when a link is clicked
            const links = document.querySelectorAll('.nav-links li a');
            links.forEach(link => {
                link.addEventListener('click', () => {
                    navLinks.classList.remove('active');
                    menuBtn.classList.remove('open'); 
                });
            });
        }
    });