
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
// 3. CURRENT SEMESTER RESULT
// ==========================================

let currentSemesterSGPA = null;
let currentSemesterCredits = 0;


// ==========================================
// 4. GRADE DROPDOWN OPTIONS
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
// 5. CREATE SUBJECT SEARCH OPTIONS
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
// 6. UPDATE TOTAL CREDITS
// ==========================================

function updateTotalCredits() {

    const rows = document.querySelectorAll("#subjectTable tr");

    let total = 0;

    rows.forEach(row => {

        total += Number(row.querySelector(".credit").value) || 0;

    });

    const totalCreditsElement = document.getElementById("totalCredits");

    if (totalCreditsElement) {
        totalCreditsElement.textContent = total;
    }

}


// ==========================================
// 7. CLEAR OLD RESULTS WHEN SUBJECTS CHANGE
// ==========================================

function invalidateCurrentSemester() {

    currentSemesterSGPA = null;
    currentSemesterCredits = 0;

    document.getElementById("result").innerHTML = "";

    document.getElementById("cgpaResult").innerHTML = "";

}


// ==========================================
// 8. ADD SUBJECT ROW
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
// 9. AUTOMATIC CREDIT FILLING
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

        invalidateCurrentSemester();

    }

});


// ==========================================
// 10. ADD SUBJECT BUTTON
// ==========================================

document.getElementById("addSubject").addEventListener("click", function() {

    addSubjectRow();

    invalidateCurrentSemester();

});


// ==========================================
// 11. REMOVE SUBJECT
// ==========================================

document.getElementById("subjectTable").addEventListener("click", function(event) {

    if (event.target.classList.contains("removeSubject")) {

        event.target.closest("tr").remove();

        updateTotalCredits();

        invalidateCurrentSemester();

    }

});


// Clear result when a grade changes
document.getElementById("subjectTable").addEventListener("change", function(event) {

    if (event.target.classList.contains("gradeInput")) {

        invalidateCurrentSemester();

    }

});


// ==========================================
// 12. CALCULATE SGPA
// ==========================================

document.getElementById("calculate").addEventListener("click", function() {

    const rows = document.querySelectorAll("#subjectTable tr");

    let totalCredits = 0;
    let totalPoints = 0;

    const selectedCodes = new Set();

    if (rows.length === 0) {

        alert("Please add at least one subject.");

        return;

    }

    for (const row of rows) {

        const subjectInput = row.querySelector(".subjectSearch");

        const subjectName = subjectInput.value.trim();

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

        if (selectedCodes.has(subject.code)) {

            alert("Duplicate subjects are not allowed.");

            return;

        }

        selectedCodes.add(subject.code);

        totalCredits += credit;

        totalPoints += credit * gradePoints[grade];

    }

    if (totalCredits <= 0) {

        alert("Total credits must be greater than zero.");

        return;

    }

    const sgpa = totalPoints / totalCredits;

    // Save Semester III result for CGPA

    currentSemesterSGPA = sgpa;

    currentSemesterCredits = totalCredits;

    document.getElementById("result").innerHTML = `
        <h2>Semester III Result</h2>

        <p><strong>Total Subjects:</strong> ${rows.length}</p>

        <p><strong>Total Credits:</strong> ${totalCredits}</p>

        <p><strong>Total Grade Points:</strong> ${totalPoints.toFixed(2)}</p>

        <h2>SGPA: ${sgpa.toFixed(2)}</h2>
    `;

});


// ==========================================
// 13. ADD SEMESTER FOR CGPA
// ==========================================

function addSemesterRow() {

    const table = document.getElementById("semesterTable");

    const row = document.createElement("tr");

    row.innerHTML = `
        <td class="semesterName"></td>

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
// 14. UPDATE SEMESTER NAMES
// ==========================================

function updateSemesterNames() {

    const rows = document.querySelectorAll("#semesterTable tr");

    rows.forEach((row, index) => {

        row.querySelector(".semesterName").textContent =
            `Semester ${index + 1}`;

    });

}


// ==========================================
// 15. ADD SEMESTER BUTTON
// ==========================================

document.getElementById("addSemester").addEventListener("click", function() {

    addSemesterRow();

});


// ==========================================
// 16. REMOVE SEMESTER
// ==========================================

document.getElementById("semesterTable").addEventListener("click", function(event) {

    if (event.target.classList.contains("removeSemester")) {

        event.target.closest("tr").remove();

        updateSemesterNames();

        document.getElementById("cgpaResult").innerHTML = "";

    }

});


// Clear CGPA result when previous semester details change

document.getElementById("semesterTable").addEventListener("input", function() {

    document.getElementById("cgpaResult").innerHTML = "";

});


// ==========================================
// 17. CALCULATE CGPA
// ==========================================

document.getElementById("calculateCGPA").addEventListener("click", function() {

    // Check whether Semester III SGPA is calculated

    if (currentSemesterSGPA === null) {

        alert("Please calculate your Semester III SGPA first.");

        return;

    }

    const rows = document.querySelectorAll("#semesterTable tr");

    let totalCredits = 0;

    let totalGradePoints = 0;

    // Calculate previous semester results

    for (const row of rows) {

        const sgpaInput = row.querySelector(".semesterSGPA");

        const creditsInput = row.querySelector(".semesterCredits");

        const sgpa = Number(sgpaInput.value);

        const credits = Number(creditsInput.value);

        if (
            sgpaInput.value === "" ||
            creditsInput.value === "" ||
            !Number.isFinite(sgpa) ||
            !Number.isFinite(credits) ||
            sgpa < 0 ||
            sgpa > 10 ||
            credits <= 0
        ) {

            alert("Please enter valid SGPA and credits for every previous semester.");

            return;

        }

        totalCredits += credits;

        totalGradePoints += sgpa * credits;

    }

    // Include current Semester III result

    totalCredits += currentSemesterCredits;

    totalGradePoints += currentSemesterSGPA * currentSemesterCredits;

    // Calculate final CGPA

    const cgpa = totalGradePoints / totalCredits;

    document.getElementById("cgpaResult").innerHTML = `
        <h2>Overall Academic Result</h2>

        <p><strong>Total Semesters:</strong> ${rows.length + 1}</p>

        <p><strong>Total Credits:</strong> ${totalCredits}</p>

        <p><strong>Weighted Grade Points:</strong> ${totalGradePoints.toFixed(2)}</p>

        <h2>CGPA: ${cgpa.toFixed(2)}</h2>
    `;

});


// ==========================================
// 18. INITIALIZE CALCULATOR
// ==========================================

addSubjectRow();

updateTotalCredits();

updateSemesterNames();
