
// Get HTML elements
const addSubjectBtn = document.getElementById("addSubject");
const subjectTable = document.getElementById("subjectTable");

// Add new subject
addSubjectBtn.addEventListener("click", function() {

    const newRow = document.createElement("tr");

    newRow.innerHTML = `
        <td>
            <input type="text" placeholder="Subject Name">
        </td>

        <td>
            <input type="number" class="credit" placeholder="Credits">
        </td>

        <td>
            <input type="number" class="grade" placeholder="Grade Point">
        </td>
    `;

    subjectTable.appendChild(newRow);

});

// Convert marks into grades
function getGrade(marks) {

    if (marks >= 90 && marks <= 100) {
        return "O";
    }
    else if (marks >= 80) {
        return "E";
    }
    else if (marks >= 70) {
        return "A";
    }
    else if (marks >= 60) {
        return "B";
    }
    else if (marks >= 50) {
        return "C";
    }
    else if (marks >= 40) {
        return "D";
    }
    else {
        return "F";
    }

}

// Display converted grade when marks change
subjectTable.addEventListener("input", function(event) {

    if (event.target.classList.contains("marksInput")) {

        const marks = Number(event.target.value);

        if (event.target.value === "" ||
            marks < 0 || marks > 100) {
            return;
        }

        const grade = getGrade(marks);

        console.log("Grade:", grade);
    }

});

// Grade point mapping
const gradePoints = {
    O: 10,
    E: 9,
    A: 8,
    B: 7,
    C: 6,
    D: 5,
    F: 0
};

const calculateBtn = document.getElementById("calculate");
const resultDiv = document.getElementById("result");

calculateBtn.addEventListener("click", function() {

    const rows = subjectTable.querySelectorAll("tr");

    let totalCredits = 0;
    let totalPoints = 0;

    for (let row of rows) {

        const credit = Number(
            row.querySelector(".credit").value
        );

        const method = row.querySelector(".inputMethod").value;

        let grade;

        if (method === "marks") {

            const marksInput = row.querySelector(".marksInput");
            const marks = Number(marksInput.value);

            if (marksInput.value === "" ||
                marks < 0 || marks > 100) {
                alert("Please enter valid marks!");
                return;
            }

            grade = getGrade(marks);

        } else {

            grade = row.querySelector(".gradeInput").value;

            if (grade === "") {
                alert("Please select a grade!");
                return;
            }
        }

        if (!Number.isFinite(credit) || credit <= 0 ||
            row.querySelector(".credit").value === "") {
            alert("Please enter valid credits!");
            return;
        }

        const point = gradePoints[grade];

        totalCredits += credit;
        totalPoints += credit * point;
    }

    const sgpa = totalPoints / totalCredits;

    resultDiv.innerHTML = `
        <h2>Calculation Result</h2>
        <p>Total Credits: ${totalCredits}</p>
        <p>SGPA: ${sgpa.toFixed(2)}</p>
    `;

});
