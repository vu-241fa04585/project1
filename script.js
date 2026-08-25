// Get the form

let form =
    document.getElementById("examForm");

let result =
    document.getElementById("result");


// Submit exam

form.addEventListener(
    "submit",
    function(event) {

        event.preventDefault();


        // Get student details

        let name =
            document.getElementById("name")
                .value.trim();

        let roll =
            document.getElementById("roll")
                .value.trim();

        let branch =
            document.getElementById("branch")
                .value;


        // Check student details

        if (name === "" ||
            roll === "" ||
            branch === "") {

            showError(
                "Please enter all student details."
            );

            return;
        }


        // Get answers

        let q1 =
            document.querySelector(
                'input[name="q1"]:checked'
            );

        let q2 =
            document.querySelectorAll(
                'input[name="q2"]:checked'
            );

        let q3 =
            document.querySelector(
                'input[name="q3"]:checked'
            );

        let q4 =
            document.querySelector(
                'input[name="q4"]:checked'
            );

        let q5 =
            document.getElementById("q5")
                .value.trim();


        // Check questions

        if (!q1 ||
            q2.length === 0 ||
            !q3 ||
            !q4 ||
            q5 === "") {

            showError(
                "Please answer all questions."
            );

            return;
        }


        // Calculate marks

        let marks = 0;


        // Question 1

        if (q1.value === "HTML") {
            marks++;
        }


        // Question 2

        let correctQ2 = 0;

        q2.forEach(function(answer) {

            if (answer.value === "Java" ||
                answer.value === "Python") {

                correctQ2++;

            }

        });

        if (correctQ2 === 2 &&
            q2.length === 2) {

            marks++;

        }


        // Question 3

        if (q3.value === "a") {
            marks++;
        }


        // Question 4

        if (q4.value === "CSS") {
            marks++;
        }


        // Question 5

        if (q5.length >= 5) {
            marks++;
        }


        // Display result

        result.style.display = "block";

        result.style.backgroundColor =
            "#d4edda";

        result.style.color =
            "#155724";

        result.innerHTML =
            "Exam Submitted Successfully!<br><br>" +

            "Student: " + name + "<br>" +

            "Roll Number: " + roll + "<br>" +

            "Branch: " + branch + "<br>" +

            "Score: " + marks + " / 5";


        // Alert

        alert(
            "Exam Submitted!\n\n" +
            "Student: " + name + "\n" +
            "Score: " + marks + " / 5"
        );

    }
);


// Error function

function showError(text) {

    result.style.display = "block";

    result.style.backgroundColor =
        "#f8d7da";

    result.style.color =
        "#721c24";

    result.innerHTML =
        "Error: " + text;
}


// Reset form

form.addEventListener(
    "reset",
    function() {

        setTimeout(function() {

            result.style.display =
                "none";

            result.innerHTML = "";

        }, 10);

    }
);