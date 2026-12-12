
// ==========================================
// 1. SUBJECT DATABASE
// ==========================================

const subjects = [
    { code: "CUCS1001", name: "Programming in C", credits: 4 },
    { code: "CUCS1002", name: "Data Structures with Competitive Coding", credits: 4 },
    { code: "CUCS1003", name: "Design and Analysis of Algorithms", credits: 4 },
    { code: "CUCS1004", name: "Java Programming", credits: 4 },
    { code: "CUCS1005", name: "Relational and Distributed Databases", credits: 4 },
    { code: "CUCS1006", name: "Network and Protocols for IoT", credits: 4 },
    { code: "CUCS1007", name: "Information Security (CISCO)", credits: 4 },
    { code: "CUCS1008", name: "Theory of Computation and Compiler Design", credits: 4 },
    { code: "CUCS1009", name: "System Administrator (RedHat)", credits: 4 },
    { code: "CUCS1010", name: "Cloud Practitioner (AWS)", credits: 4 },
    { code: "CUCS1011", name: "Software Engineering and Testing", credits: 4 },
    { code: "CUCS1012", name: "Customer Experience Design and Programming", credits: 4 },
    { code: "CUCS1013", name: "Android Development with Kotlin", credits: 4 },
    { code: "CUCS1014", name: "Prompt Engineering using ChatGPT", credits: 4 },
    { code: "CUTM1005", name: "Probability & Statistics", credits: 3 },
    { code: "CUTM1019", name: "Machine Learning Using Python", credits: 4 },
    { code: "CUTM3070", name: "Swimming", credits: 4 }
];


// ==========================================
// 2. OFFICIAL UNIVERSITY GRADE POINTS
// ==========================================

const gradePoints = {
    O: 10,
    E: 9,
    A: 8,
    B: 7,
    C: 6,
    D: 5,
    F: 2,
    M: 0,
    S: 0
};


// ==========================================
// 3. GRADE DROPDOWN OPTIONS
// ==========================================

const gradeOptions = `
    <option value="">Select Grade</option>
    <option value="O">O</option>
    <option value="E">E</option>
    <option value="A">A</option>
    <option value="B">B</option>
    <option value="C">C</option>
    <option value="D">D</option>
    <option value="F">F</option>
    <option value="M">M</option>
    <option value="S">S</option>
`;


// ==========================================
// 4. CREATE SUBJECT SEARCH OPTIONS
// ==========================================

const datalist = document.createElement("datalist");

datalist.id = "subjectOptions";

subjects.forEach(subject => {

    const option = document.createElement("option");

    option.value = subject.name;

    datalist.appendChild(option);

});

document.body.appendChild(datalist);


// ==========================================
// 5. UPDATE TOTAL CREDITS
// ==========================================

function updateTotalCredits() {

    const rows = document.querySelectorAll("#subjectTable tr");

    let total = 0;

    rows.forEach(row => {

        total += Number(row.querySelector(".credit").value) || 0;

    });

    document.getElementById("totalCredits").textContent = total;

}


// ==========================================
// 6. CLEAR OLD RESULT
// ==========================================

function clearResult() {

    document.getElementById("cgpaResult").innerHTML = "";

}


// ==========================================
// 7. ADD SUBJECT ROW
// ==========================================

function addSubjectRow() {

    const table = document.getElementById("subjectTable");

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>
            <input
                type="text"
                class="subjectSearch"
                list="subjectOptions"
                placeholder="Search subject..."
                autocomplete="off"
            >
        </td>

        <td>
            <input
                type="number"
                class="credit"
                placeholder="Auto"
                readonly
            >
        </td>

        <td>
            <select class="gradeInput">
                ${gradeOptions}
            </select>
        </td>

        <td>
            <button type="button" class="removeSubject">
                Remove
            </button>
        </td>
    `;

    table.appendChild(row);

    updateTotalCredits();

}


// ==========================================
// 8. AUTOMATIC CREDIT FILLING
// ==========================================

document.getElementById("subjectTable").addEventListener("input", function(event) {

    if (event.target.classList.contains("subjectSearch")) {

        const row = event.target.closest("tr");

        const enteredName = event.target.value.trim().toLowerCase();

        const selectedSubject = subjects.find(subject =>
            subject.name.toLowerCase() === enteredName
        );

        const creditInput = row.querySelector(".credit");

        if (selectedSubject) {

            creditInput.value = selectedSubject.credits;

            row.dataset.subjectCode = selectedSubject.code;

        } else {

            creditInput.value = "";

            delete row.dataset.subjectCode;

        }

        updateTotalCredits();

        clearResult();

    }

});


// ==========================================
// 9. ADD SUBJECT BUTTON
// ==========================================

document.getElementById("addSubject").addEventListener("click", function() {

    addSubjectRow();

    clearResult();

});


// ==========================================
// 10. REMOVE SUBJECT
// ==========================================

document.getElementById("subjectTable").addEventListener("click", function(event) {

    if (event.target.classList.contains("removeSubject")) {

        event.target.closest("tr").remove();

        updateTotalCredits();

        clearResult();

    }

});


// ==========================================
// 11. CLEAR RESULT WHEN GRADE CHANGES
// ==========================================

document.getElementById("subjectTable").addEventListener("change", function(event) {

    if (event.target.classList.contains("gradeInput")) {

        clearResult();

    }

});


// ==========================================
// 12. ADD SEMESTER ROW
// ==========================================

function addSemesterRow() {

    const table = document.getElementById("semesterTable");

    const row = document.createElement("tr");

    row.innerHTML = `
        <td></td>

        <td>
            <input
                type="number"
                class="semesterSGPA"
                placeholder="Enter SGPA"
                min="0"
                max="10"
                step="0.01"
            >
        </td>

        <td>
            <input
                type="number"
                class="semesterCredits"
                placeholder="Credits"
                min="1"
            >
        </td>

        <td>
            <button type="button" class="removeSemester">
                Remove
            </button>
        </td>
    `;

    table.appendChild(row);

    updateSemesterNames();

}


// ==========================================
// 13. UPDATE SEMESTER NAMES
// ==========================================

function updateSemesterNames() {

    const rows = document.querySelectorAll("#semesterTable tr");

    rows.forEach((row, index) => {

        row.cells[0].textContent = `Semester ${index + 1}`;

    });

}


// ==========================================
// 14. ADD SEMESTER BUTTON
// ==========================================

document.getElementById("addSemester").addEventListener("click", function() {

    addSemesterRow();

    clearResult();

});


// ==========================================
// 15. REMOVE SEMESTER
// ==========================================

document.getElementById("semesterTable").addEventListener("click", function(event) {

    if (event.target.classList.contains("removeSemester")) {

        event.target.closest("tr").remove();

        updateSemesterNames();

        clearResult();

    }

});


// ==========================================
// 16. CLEAR RESULT WHEN SEMESTER DETAILS CHANGE
// ==========================================

document.getElementById("semesterTable").addEventListener("input", function() {

    clearResult();

});


// ==========================================
// 17. CALCULATE SGPA AND CGPA TOGETHER
// ==========================================

document.getElementById("calculateBoth").addEventListener("click", function() {

    // Calculate SGPA

    const subjectRows = document.querySelectorAll("#subjectTable tr");

    let currentCredits = 0;

    let currentPoints = 0;

    const selectedCodes = new Set();

    if (subjectRows.length === 0) {

        alert("Please add at least one subject.");

        return;

    }

    for (const row of subjectRows) {

        const subjectName = row.querySelector(".subjectSearch").value.trim();

        const creditValue = row.querySelector(".credit").value;

        const credit = Number(creditValue);

        const grade = row.querySelector(".gradeInput").value;

        const subject = subjects.find(item =>
            item.name.toLowerCase() === subjectName.toLowerCase()
        );

        if (!subject || !creditValue || !grade) {

            alert("Please select a valid subject and grade for every row.");

            return;

        }

        if (!Number.isFinite(credit) || credit <= 0) {

            alert("Please enter valid subject credits.");

            return;

        }

        if (selectedCodes.has(subject.code)) {

            alert("Duplicate subjects are not allowed.");

            return;

        }

        selectedCodes.add(subject.code);

        currentCredits += credit;

        currentPoints += credit * gradePoints[grade];

    }

    if (currentCredits <= 0) {

        alert("Total credits must be greater than zero.");

        return;

    }

    const sgpa = currentPoints / currentCredits;


    // Calculate CGPA using previous semesters

    const semesterRows = document.querySelectorAll("#semesterTable tr");

    let totalCredits = currentCredits;

    let totalGradePoints = currentPoints;

    for (const row of semesterRows) {

        const sgpaInput = row.querySelector(".semesterSGPA");

        const creditsInput = row.querySelector(".semesterCredits");

        const sgpaValue = sgpaInput.value.trim();

        const creditsValue = creditsInput.value.trim();

        // Ignore completely empty semester rows

        if (sgpaValue === "" && creditsValue === "") {

            continue;

        }

        const previousSGPA = Number(sgpaValue);

        const previousCredits = Number(creditsValue);

        // Validate partially filled or incorrect rows

        if (
            sgpaValue === "" ||
            creditsValue === "" ||
            !Number.isFinite(previousSGPA) ||
            !Number.isFinite(previousCredits) ||
            previousSGPA < 0 ||
            previousSGPA > 10 ||
            previousCredits <= 0
        ) {

            alert("Please enter valid SGPA and credits for every filled semester.");

            return;

        }

        totalCredits += previousCredits;

        totalGradePoints += previousSGPA * previousCredits;

    }


    // Calculate final CGPA

    const cgpa = totalGradePoints / totalCredits;


    // Display both results in ONE result box

    document.getElementById("cgpaResult").innerHTML = `

        <h2>Overall Academic Result</h2>

        <h3>SGPA: ${sgpa.toFixed(2)}</h3>

        <h3>CGPA: ${cgpa.toFixed(2)}</h3>

        <p>
            <strong>Total Credits Completed:</strong>
            ${totalCredits}
        </p>

    `;

});


// ==========================================
// 18. INITIALIZE CALCULATOR
// ==========================================

addSubjectRow();

updateTotalCredits();

updateSemesterNames();
