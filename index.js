class User {
    constructor(firstName, lastName, email, password) {
        this.firstName = firstName,
            this.lastName = lastName,
            this.fullName = firstName + " " + lastName,
            this.email = email,
            this.password = password
    }

}
let users = JSON.parse(localStorage.getItem("users")) || []

function userSignUp(event) {
    event.preventDefault();
    let firstName = document.getElementById("firstName")
    let lastName = document.getElementById("lastName")
    let email = document.getElementById("email")
    let password = document.getElementById("password")

    const savedData = JSON.parse(localStorage.getItem("users")) || []
    let result = savedData.find((element) => element.email == email.value)
     
    if (result?.email) {
          Swal.fire({
            icon: 'error',
            title: 'User already exsist',
            text: 'User already exsist. Please login!',
            confirmButtonText: 'Retry'
        });
    } else {
        Swal.fire({
            icon: 'success',
            title: 'signup Successful!',
            text: 'signup successful, ' + users.firstName,
            confirmButtonText: 'Continue'
            }).then(() => {
            localStorage.setItem("users", JSON.stringify(users));
            window.location.href = "mainpage.html";
        })
        console.log(firstName.value, lastName.value, email.value, password.value)
        let user = new User(firstName.value, lastName.value, email.value, password.value)
        users.push(user)
        localStorage.setItem("users", JSON.stringify(users))
    }
    firstName.value = ""
    lastName.value = ""
    email.value = ""
    password.value = ""
}
function showLogin() {
    document.getElementById("signupForm").style.display = "none";
    document.getElementById("loginForm").style.display = "block";
}

function showSignup() {
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("signupForm").style.display = "block";
}






function login(event) {
    event.preventDefault()
    let userEmail = document.getElementById("eml")
    let userPassword = document.getElementById("paswrd")
    let loggedInUser = users.find((element) => element.email == userEmail.value && element.password == userPassword.value)
  

 
    if (loggedInUser) {
        Swal.fire({
            icon: 'success',
            title: 'Login Successful!',
            text: 'Welcome back, ' + loggedInUser.firstName,
            confirmButtonText: 'Continue'
     
        }).then(() => {
            localStorage.setItem("loggedInUser", JSON.stringify(loggedInUser));
            window.location.href = "mainpage.html";
        })
    } else {
        Swal.fire({
            icon: 'error',
            title: 'Invalid Login',
            text: 'Email or Password is incorrect. Please try again!',
            confirmButtonText: 'Retry'
        });
    }

    userEmail.value = "";
    userPassword.value = "";
    function signup(e) {
    e.preventDefault();

    let user = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        password: document.getElementById("password").value
    };

    localStorage.setItem("userData", JSON.stringify(user));

    
    window.location.href = "mainpage.html";
    
}
}

