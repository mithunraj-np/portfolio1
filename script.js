
$(document).ready(function () {

    // Set maximum date as today
    let today = new Date().toISOString().split("T")[0];
    $("#dob").attr("max", today);

    // Address character counter
    $("#address").on("input", function () {
        let count = $(this).val().length;
        $("#charCount").text(count + " / 100 characters");
    });

    // Phone number validation
    $("#phone").on("input", function () {
        this.value = this.value.replace(/[^0-9]/g, "").slice(0, 10);
    });

    // Form validation
    $("#registrationForm").on("submit", function (event) {

        let name = $("#name").val().trim();
        let dob = $("#dob").val();
        let email = $("#email").val().trim();
        let phone = $("#phone").val();
        let address = $("#address").val().trim();

        if (name.length < 3) {
            alert("Please enter a valid name (at least 3 characters).");
            event.preventDefault();
            return;
        }

        if (!dob || dob > today) {
            alert("Please select a valid date of birth.");
            event.preventDefault();
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            alert("Please enter a valid email address.");
            event.preventDefault();
            return;
        }

        if (!/^[0-9]{10}$/.test(phone)) {
            alert("Phone number must contain exactly 10 digits.");
            event.preventDefault();
            return;
        }

        if (address.length > 100 || address.length === 0) {
            alert("Address must contain 1 to 100 characters.");
            event.preventDefault();
            return;
        }

        // Allow PHP to process the form
    });

    // Reset character counter
    $("#registrationForm").on("reset", function () {
        setTimeout(function () {
            $("#charCount").text("0 / 100 characters");
        }, 0);
    });

});
