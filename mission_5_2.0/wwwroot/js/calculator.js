// Wait for the document to be ready (Standard jQuery)
$(document).ready(function () {

    // Listen for the click event on the calculate button
    $("#btnCalculate").click(function () {

        // Get the number of hours
        var hours = $("#hours").val();

        // Get the hourly rate (val() returns a string, so we can parse it, though JS is usually smart enough)
        var rate = $("#rate").val();

        // VALIDATION: Check if hours is positive (Rubric Requirement)
        if (hours <= 0) {
            alert("Please enter a valid, positive number of hours.");
            return; // Stop the function here
        }

        // Calculate total
        var total = hours * rate;

        // Output the result to the total box
        // .toFixed(2) ensures it looks like money (e.g., 50.00)
        $("#total").val("$" + total.toFixed(2));
    });
});