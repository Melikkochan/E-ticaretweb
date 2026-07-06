function validateForm() {
    var name = document.forms["contactForm"]["name"].value;
    var surname = document.forms["contactForm"]["surname"].value;
    var comment = document.forms["contactForm"]["comment"].value;

    if (name === "") {
        alert("Name cannot be left blank.");
        return false;
    }

    if (surname === "") {
        alert("Surname cannot be left blank.");
        return false;
    }

    if (comment === "") {
        alert("Comment cannot be left blank.");
        return false;
    }

    return true;
}
