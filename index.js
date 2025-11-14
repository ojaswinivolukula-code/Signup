function signup(userName) {
    let usernames = ["ram", "sita", "john"];  // some usernames already in array

    if (usernames.includes(userName)) {
        return "User Already Registered, Please Login";
    } else {
        usernames.push(userName);
        return "Signup Successful, Please Login";
    }
}


function login(userName, password) {
    let usernames = ["ram", "sita", "john"]; // already existing usernames

    if (!usernames.includes(userName)) {
        return "User Not Found, Please Signup";
    }

    if (password === "Emp@123") {
        return "Login Successful...";
    } else {
        return "Wrong Password....";
    }
}
