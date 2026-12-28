// This code runs after the page has loaded.
$(document).ready(function () {
    // Show or hide the navigation links on small screens.
    $("#menuButton").click(function () {
        $("#navLinks").toggleClass("show");
    });

    // Display the current year in the footer.
    $("#year").text(new Date().getFullYear());

    // Display a message when the welcome button is clicked.
    $("#welcomeButton").click(function () {
        $("#welcomeMessage").text("Thank you for visiting my portfolio!");
    });
});
