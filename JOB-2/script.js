document.getElementById('copyright').innerHTML = `Copyright © ${new Date().getFullYear()} - All rights reserved`;
/*function showAlert() {
            alert("Hello! This is an alert message.");
        }
*/

//validation function form
function validateForm() {
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;

            if (!email || !message) {
                alert("Both fields are required!");
                return false; // Prevent form submission
            }

            // If both fields are filled
            alert("Thank you for your feedback!");
            return true; // Allow form submission
        }
//crop botton function
function showAlert() {
            alert("Button was clicked!");
        }