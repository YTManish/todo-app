function login() {
  let user = document.getElementById("username").value;

  let email = document.getElementById("email").value;

  let pass = document.getElementById("password").value;

  if (user == "" || email == "" || pass == "") {
    alert("Fill all fields");
    return;
  }

  localStorage.setItem("loggedIn", true);

  window.location = "index.html";
}
