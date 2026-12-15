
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
// 2. UNIVERSITY GRADE POINTS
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
// 3. SUBJECT SEARCH LIST
// ==========================================

const datalist = document.createElement("datalist");
datalist.id = "subjectOptions";

subjects.forEach(subject => {
    const option = document.createElement("option");
    option.value = subject.name;
    option.label = subject.code;
    datalist.appendChild(option);
});

document.body.appendChild(datalist);


// ==========================================
// 4. UPDATE SUBJECT COUNT AND CREDITS
// ==========================================

function updateTotalCredits() {
    const rows = document.querySelectorAll("#subjectTable tr");

    let totalCredits = 0;

    rows.forEach(row => {
        const credit = Number(row.querySelector(".subjectCredits").value);
        totalCredits += credit || 0;
    });

    document.getElementById("totalCredits").textContent = totalCredits;
}


// ==========================================
// 5. CLEAR OLD RESULT
// ==========================================

function clearResult() {
    document.getElementById("totalSubjects").textContent = "0";
    document.getElementById("totalCreditsCompleted").textContent = "0";
    document.getElementById("sgpaValue").textContent = "0.00";
    document.getElementById("cgpaValue").textContent = "0.00";
}


// ==========================================
// 6. ADD SUBJECT ROW
// ==========================================

function addSubjectRow() {
    const table = document.getElementById("subjectTable");

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>
            <input type="text"
                class="subjectName"
                list="subjectOptions"
                placeholder="Search subject">
        </td>

        <td>
            <input type="number"
                class="subjectCredits"
                placeholder="Credits"
                readonly>
        </td>

        <td>
            <select class="subjectGrade">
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

    clearResult();
    updateTotalCredits();
}


// ==========================================
// 7. SUBJECT SEARCH AND CREDIT AUTO-FILL
// ==========================================

document.getElementById("subjectTable").addEventListener("input", function(event) {

    if (event.target.classList.contains("subjectName")) {

        const row = event.target.closest("tr");
        const selectedName = event.target.value;

        const selectedSubject = subjects.find(
            subject => subject.name.toLowerCase() === selectedName.toLowerCase()
        );

        const creditInput = row.querySelector(".subjectCredits");

        if (selectedSubject) {
            creditInput.value = selectedSubject.credits;
            event.target.dataset.subjectCode = selectedSubject.code;
        } else {
            creditInput.value = "";
            delete event.target.dataset.subjectCode;
        }

        updateTotalCredits();
        clearResult();
    }
});


// ==========================================
// 8. ADD AND REMOVE SUBJECTS
// ==========================================

document.getElementById("addSubject").addEventListener("click", addSubjectRow);

document.getElementById("subjectTable").addEventListener("click", function(event) {

    if (event.target.classList.contains("removeSubject")) {
        event.target.closest("tr").remove();

        updateTotalCredits();
        clearResult();
    }
});


// ==========================================
// 9. CLEAR RESULT WHEN GRADE CHANGES
// ==========================================

document.getElementById("subjectTable").addEventListener("change", function(event) {

    if (event.target.classList.contains("subjectGrade")) {
        clearResult();
    }
});


// ==========================================
// 10. CALCULATE SGPA AND CGPA TOGETHER
// ==========================================

document.getElementById("calculateBoth").addEventListener("click", function() {

    const rows = document.querySelectorAll("#subjectTable tr");

    let totalSubjects = 0;
    let totalCredits = 0;
    let totalPoints = 0;

    const selectedSubjects = [];

    for (const row of rows) {

        const subjectInput = row.querySelector(".subjectName");
        const creditInput = row.querySelector(".subjectCredits");
        const gradeInput = row.querySelector(".subjectGrade");

        const subjectName = subjectInput.value.trim();
        const credits = Number(creditInput.value);
        const grade = gradeInput.value;

        if (!subjectName || !credits || !grade || gradePoints[grade] === undefined) {
            alert("Please select a valid subject and grade for every row.");
            return;
        }

        const subject = subjects.find(
            item => item.name.toLowerCase() === subjectName.toLowerCase()
        );

        if (!subject) {
            alert("Please choose a subject from the subject list.");
            return;
        }

        if (selectedSubjects.includes(subject.code)) {
            alert("You have selected the same subject more than once.");
            return;
        }

        selectedSubjects.push(subject.code);

        totalSubjects++;

        totalCredits += credits;

        totalPoints += credits * gradePoints[grade];
    }

    if (totalSubjects === 0 || totalCredits === 0) {
        alert("Please add at least one subject.");
        return;
    }

    const sgpa = totalPoints / totalCredits;

    // CGPA uses the same selected subjects in this calculator.
    const cgpa = sgpa;

    document.getElementById("totalSubjects").textContent = totalSubjects;
    document.getElementById("totalCreditsCompleted").textContent = totalCredits;
    document.getElementById("sgpaValue").textContent = sgpa.toFixed(2);
    document.getElementById("cgpaValue").textContent = cgpa.toFixed(2);

});


// ==========================================
// 11. INITIALIZE
// ==========================================

addSubjectRow();
updateTotalCredits();
clearResult();
// CLEAR ALL SUBJECTS

document.getElementById("clearAll").addEventListener("click", function() {

    const confirmClear = confirm("Are you sure you want to remove all subjects?");

    if (confirmClear) {
        document.getElementById("subjectTable").innerHTML = "";

        updateTotalCredits();
        clearResult();
    }

});