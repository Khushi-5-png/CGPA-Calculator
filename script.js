// ==========================================
// 1. SUBJECT DATABASE
// ==========================================

const subjects = [

    // CUCS SUBJECTS

    {
        code: "CUCS1001",
        name: "Programming in C",
        credits: 6
    },

    {
        code: "CUCS1002",
        name: "Data Structures with Competitive Coding",
        credits: 6
    },

    {
        code: "CUCS1003",
        name: "Design and Analysis of Algorithms",
        credits: 6
    },

    {
        code: "CUCS1004",
        name: "Java Programming",
        credits: 6
    },

    {
        code: "CUCS1005",
        name: "Relational and Distributed Databases",
        credits: 4
    },

    {
        code: "CUCS1006",
        name: "Network and Protocols for IoT",
        credits: 3
    },

    {
        code: "CUCS1007",
        name: "Information Security (CISCO)",
        credits: 3
    },

    {
        code: "CUCS1008",
        name: "Theory of Computation and Compiler Design",
        credits: 4
    },

    {
        code: "CUCS1009",
        name: "System Administrator (RedHat)",
        credits: 3
    },

    {
        code: "CUCS1010",
        name: "Cloud Practitioner (AWS)",
        credits: 2
    },

    {
        code: "CUCS1011",
        name: "Software Engineering and Testing",
        credits: 3
    },

    {
        code: "CUCS1012",
        name: "Customer Experience Design and Programming",
        credits: 4
    },

    {
        code: "CUCS1013",
        name: "Android Development with Kotlin",
        credits: 6
    },

    {
        code: "CUCS1014",
        name: "Prompt Engineering using ChatGPT",
        credits: 2
    },

    {
        code: "CUCS1015",
        name: "Cloud Fundamentals (Azure)",
        credits: 2
    },

    // BASKET III SUBJECTS

    {
        code: "CUTM1017",
        name: "Industrial IOT and Automation",
        credits: 0
    },

    {
        code: "CUTM1018",
        name: "Data Analysis and Visualisation using Python",
        credits: 0
    },

    {
        code: "CUTM1019",
        name: "Machine Learning using Python",
        credits: 0
    },

    {
        code: "CUTM1020",
        name: "Robotic automation with ROS and C++",
        credits: 0
    },

    {
        code: "CUTM1021",
        name: "Basics of Design Thinking",
        credits: 0
    },

    {
        code: "CUTM1022",
        name: "System Integration with DYMOLA",
        credits: 0
    },

    {
        code: "CUTM1023",
        name: "Smart Engineering Project (G2M)",
        credits: 0
    },

    // BASKET IV SUBJECTS

    {
        code: "CUTM1024",
        name: "IT Infrastructure Management",
        credits: 0
    },

    {
        code: "CUTM1025",
        name: "Cloud Practitioners",
        credits: 0
    },

    {
        code: "CUTM1026",
        name: "Wireless Networks",
        credits: 0
    },

    {
        code: "CUTM1027",
        name: "Information Security",
        credits: 0
    },

    {
        code: "CUTM1602",
        name: "Programming in C",
        credits: 0
    },

    {
        code: "CUTM1603",
        name: "Data Structures",
        credits: 0
    },

    {
        code: "CUTM1030",
        name: "Advanced Web Programming",
        credits: 0
    },

    {
        code: "CUTM1031",
        name: "Java Technologies",
        credits: 0
    },

    {
        code: "CUTM1032",
        name: "Operating System Concepts",
        credits: 0
    },

    {
        code: "CUTM1033",
        name: "Database Creation and Maintenance",
        credits: 0
    },

    {
        code: "CUTM1034",
        name: "Database Cluster Administration and Security",
        credits: 0
    },

    {
        code: "CUTM1035",
        name: "Data Warehousing and Data Mining",
        credits: 0
    },

    {
        code: "CUTM1036",
        name: "Android App Development",
        credits: 0
    },

    {
        code: "CUTM1037",
        name: "Mathematical Problem Solving",
        credits: 0
    },

    {
        code: "CUTM1038",
        name: "Formal Language and Automata Theory",
        credits: 0
    }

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


// ==========================================
// 3. GRADE DROPDOWN OPTIONS
// ==========================================

const gradeOptions = `

    <option value="">Select Grade</option>

    <option value="O">O - Outstanding</option>

    <option value="E">E - Excellent</option>

    <option value="A">A - Very Good</option>

    <option value="B">B - Good</option>

    <option value="C">C - Fair</option>

    <option value="D">D - Pass</option>

    <option value="F">F - Failed</option>

    <option value="M">M - Malpractice</option>

    <option value="S">S - Absent</option>

`;


// ==========================================
// 4. GET HTML ELEMENTS
// ==========================================

const subjectTable =
    document.getElementById("subjectTable");

const totalCredits =
    document.getElementById("totalCredits");

const addSubjectBtn =
    document.getElementById("addSubject");

const clearAllBtn =
    document.getElementById("clearAll");

const previousCGPA =
    document.getElementById("previousCGPA");

const previousCredits =
    document.getElementById("previousCredits");

const calculateBtn =
    document.getElementById("calculateBoth");

const cgpaValue =
    document.getElementById("cgpaValue");

const sgpaValue =
    document.getElementById("sgpaValue");

const totalSubjects =
    document.getElementById("totalSubjects");

const totalCreditsCompleted =
    document.getElementById("totalCreditsCompleted");

const downloadResultBtn =
    document.getElementById("downloadResult");

const printResultBtn =
    document.getElementById("printResult");

const saveResultBtn =
    document.getElementById("saveResultBtn");

const historyContainer =
    document.getElementById("historyContainer");

const historySearch =
    document.getElementById("historySearch");
    const clearHistorySearch =
    document.getElementById("clearHistorySearch");


// ==========================================
// 5. RESULT VARIABLES
// ==========================================

let resultCalculated = false;

let resultData = {};

let rowCounter = 0;


// ==========================================
// 6. CREATE SUBJECT SEARCH DATABASE
// ==========================================

function createSubjectDatabase() {

    const datalist =
        document.createElement("datalist");

    datalist.id = "subjectDatabase";

    subjects.forEach(subject => {

        const option =
            document.createElement("option");

        option.value =
            `${subject.code} - ${subject.name}`;

        option.label =
            subject.credits > 0
                ? `${subject.credits} Credits`
                : "Credits not confirmed";

        datalist.appendChild(option);

    });

    document.body.appendChild(datalist);

}


// ==========================================
// 7. FIND SUBJECT BY CODE OR NAME
// ==========================================

function findSubject(searchText) {

    const value = searchText
        .trim()
        .toLowerCase();

    if (value === "") {
        return null;
    }

    return subjects.find(subject =>

        subject.code.toLowerCase() === value ||

        subject.name.toLowerCase() === value ||

        `${subject.code} - ${subject.name}`
            .toLowerCase() === value

    ) || null;

}


// ==========================================
// 8. CHECK DUPLICATE SUBJECT
// ==========================================

function isDuplicateSubject(code, currentRow) {

    const rows =
        subjectTable.querySelectorAll("tr");

    return Array.from(rows).some(row =>

        row !== currentRow &&

        row.dataset.subjectCode === code

    );

}


// ==========================================
// 9. ADD SUBJECT ROW
// ==========================================

function addSubjectRow() {

    rowCounter++;

    const row =
        document.createElement("tr");

    row.dataset.subjectCode = "";

    row.innerHTML = `

        <td>

            <input
                type="text"
                class="subject-input"
                list="subjectDatabase"
                placeholder="Search code or subject"
                autocomplete="off"
            >

        </td>

        <td>

            <input
                type="number"
                class="credit-input"
                placeholder="Credits"
                min="1"
                readonly
            >

        </td>

        <td>

            <select class="grade-input">

                ${gradeOptions}

            </select>

        </td>

        <td>

            <button
                type="button"
                class="remove-btn"
                title="Remove Subject"
            >

                Remove

            </button>

        </td>

    `;

    subjectTable.appendChild(row);

    const subjectInput =
        row.querySelector(".subject-input");

    const creditInput =
        row.querySelector(".credit-input");

    const gradeInput =
        row.querySelector(".grade-input");

    const removeBtn =
        row.querySelector(".remove-btn");


    // SEARCH SUBJECT AND AUTO-FILL CREDITS

    subjectInput.addEventListener("input", function () {

        const subject =
            findSubject(subjectInput.value);

        row.dataset.subjectCode = "";

        creditInput.value = "";

        subjectInput.setCustomValidity("");

        if (!subject) {

            updateTotalCredits();

            clearResult();

            return;

        }


        // PREVENT DUPLICATE SUBJECTS

        if (isDuplicateSubject(subject.code, row)) {

            subjectInput.value = "";

            alert(
                "This subject has already been added!"
            );

            updateTotalCredits();

            clearResult();

            return;

        }


        // STORE SELECTED SUBJECT CODE

        row.dataset.subjectCode = subject.code;


        // CHECK CONFIRMED CREDITS

        if (subject.credits > 0) {

            creditInput.value = subject.credits;

        } else {

            creditInput.value = "";

            alert(
                `${subject.name}: Credits are not confirmed yet.`
            );

        }

        updateTotalCredits();

        clearResult();

    });


    // GRADE CHANGE

    gradeInput.addEventListener("change", function () {

        clearResult();

    });


    // REMOVE SUBJECT

    removeBtn.addEventListener("click", function () {

        row.remove();

        if (subjectTable.children.length === 0) {

            addSubjectRow();

        }

        updateTotalCredits();

        clearResult();

    });

}


// ==========================================
// 10. UPDATE CURRENT SEMESTER CREDITS
// ==========================================

function updateTotalCredits() {

    let total = 0;

    const creditInputs =
        subjectTable.querySelectorAll(".credit-input");

    creditInputs.forEach(input => {

        total += Number(input.value) || 0;

    });

    totalCredits.textContent = total;

    return total;

}


// ==========================================
// 11. CLEAR RESULT DISPLAY
// ==========================================

function clearResult() {

    resultCalculated = false;

    resultData = {};

    cgpaValue.textContent = "0.00";

    sgpaValue.textContent = "0.00";

    totalSubjects.textContent = "0";

    totalCreditsCompleted.textContent = "0";

}


// ==========================================
// 12. ADD SUBJECT BUTTON
// ==========================================

addSubjectBtn.addEventListener("click", function () {

    addSubjectRow();

});


// ==========================================
// 13. CLEAR ALL SUBJECTS
// ==========================================

clearAllBtn.addEventListener("click", function () {

    const confirmation = confirm(
        "Are you sure you want to clear all subjects?"
    );

    if (!confirmation) {

        return;

    }

    subjectTable.innerHTML = "";

    previousCGPA.value = "";

    previousCredits.value = "";

    addSubjectRow();

    updateTotalCredits();

    clearResult();

});


// ==========================================
// 14. VALIDATE PREVIOUS SEMESTER DETAILS
// ==========================================

function validatePreviousSemester() {

    const cgpaText =
        previousCGPA.value.trim();

    const creditsText =
        previousCredits.value.trim();


    // FIRST SEMESTER OR NO PREVIOUS DATA

    if (cgpaText === "" && creditsText === "") {

        return {

            cgpa: 0,

            credits: 0

        };

    }


    // BOTH FIELDS ARE REQUIRED TOGETHER

    if (cgpaText === "" || creditsText === "") {

        alert(
            "Please enter both Previous CGPA and Previous Credits."
        );

        return null;

    }


    const cgpa = Number(cgpaText);

    const credits = Number(creditsText);


    // VALIDATE CGPA

    if (
        !Number.isFinite(cgpa) ||
        cgpa < 0 ||
        cgpa > 10
    ) {

        alert(
            "Previous CGPA must be between 0 and 10."
        );

        return null;

    }


    // VALIDATE CREDITS

    if (
        !Number.isInteger(credits) ||
        credits <= 0
    ) {

        alert(
            "Previous credits must be greater than zero."
        );

        return null;

    }

    return {

        cgpa: cgpa,

        credits: credits

    };

}


// ==========================================
// 15. GET AND VALIDATE CURRENT SUBJECTS
// ==========================================

function getCurrentSemesterDetails() {

    const rows =
        subjectTable.querySelectorAll("tr");

    let selectedSubjects = [];

    let currentCredits = 0;

    let currentGradePoints = 0;

    const selectedCodes = new Set();


    for (const row of rows) {

        const subjectInput =
            row.querySelector(".subject-input");

        const creditInput =
            row.querySelector(".credit-input");

        const gradeInput =
            row.querySelector(".grade-input");


        const subject =
            findSubject(subjectInput.value);

        const credits =
            Number(creditInput.value);

        const grade =
            gradeInput.value;


        // VALIDATE SUBJECT

        if (!subject) {

            alert(
                "Please select a valid subject from the subject list."
            );

            subjectInput.focus();

            return null;

        }


        // PREVENT DUPLICATE SUBJECTS

        if (selectedCodes.has(subject.code)) {

            alert(
                `${subject.name} has already been selected.`
            );

            subjectInput.focus();

            return null;

        }

        selectedCodes.add(subject.code);


        // VALIDATE ACTUAL CREDITS

        if (subject.credits <= 0 || credits <= 0) {

            alert(
                `Actual credits are not confirmed for ${subject.code} - ${subject.name}.\n\nPlease update its credits in the subject database before calculating.`
            );

            subjectInput.focus();

            return null;

        }


        // VALIDATE GRADE

        if (
            grade === "" ||
            !Object.prototype.hasOwnProperty.call(
                gradePoints,
                grade
            )
        ) {

            alert(
                `Please select a grade for ${subject.name}.`
            );

            gradeInput.focus();

            return null;

        }


        const points = gradePoints[grade];

        const weightedPoints = credits * points;

        currentCredits += credits;

        currentGradePoints += weightedPoints;


        selectedSubjects.push({

            code: subject.code,

            name: subject.name,

            credits: credits,

            grade: grade,

            gradePoints: points,

            weightedPoints: weightedPoints

        });

    }


    if (selectedSubjects.length === 0) {

        alert(
            "Please add at least one subject."
        );

        return null;

    }


    return {

        subjects: selectedSubjects,

        totalSubjects: selectedSubjects.length,

        credits: currentCredits,

        gradePoints: currentGradePoints

    };

}


// ==========================================
// 16. CALCULATE CGPA AND SGPA
// ==========================================

function calculateAcademicPerformance() {

    clearResult();


    // PREVIOUS SEMESTER DETAILS

    const previous =
        validatePreviousSemester();

    if (!previous) {

        return;

    }


    // CURRENT SEMESTER DETAILS

    const current =
        getCurrentSemesterDetails();

    if (!current) {

        return;

    }


    // CALCULATE SGPA

    const sgpa =
        current.gradePoints /
        current.credits;


    // CALCULATE CGPA

    const completedCredits =
        previous.credits +
        current.credits;

    const cgpa = (

        previous.cgpa * previous.credits +

        current.gradePoints

    ) / completedCredits;


    // STORE COMPLETE RESULT

    resultData = {

        cgpa: cgpa.toFixed(2),

        sgpa: sgpa.toFixed(2),

        previousCGPA: previous.cgpa,

        previousCredits: previous.credits,

        currentCredits: current.credits,

        completedCredits: completedCredits,

        totalSubjects: current.totalSubjects,

        currentGradePoints: current.gradePoints,

        subjects: current.subjects

    };


    // DISPLAY CGPA FIRST

    cgpaValue.textContent =
        resultData.cgpa;


    // DISPLAY SGPA SECOND

    sgpaValue.textContent =
        resultData.sgpa;


    // DISPLAY COMPLETED CREDITS

    totalCreditsCompleted.textContent =
        resultData.completedCredits;


    // DISPLAY TOTAL SUBJECTS

    totalSubjects.textContent =
        resultData.totalSubjects;


    resultCalculated = true;

}


// ==========================================
// 17. CALCULATE BUTTON
// ==========================================

calculateBtn.addEventListener(

    "click",

    calculateAcademicPerformance

);


// ==========================================
// 18. PREVIOUS DETAILS CHANGE
// ==========================================

previousCGPA.addEventListener(

    "input",

    clearResult

);

previousCredits.addEventListener(

    "input",

    clearResult

);


// ==========================================
// 19. CREATE DOWNLOAD REPORT
// ==========================================

function generateResultReport() {

    let report = `

==========================================

SMART ACADEMIC PERFORMANCE CALCULATOR

==========================================


CALCULATION RESULT

CGPA: ${resultData.cgpa}

SGPA: ${resultData.sgpa}

Total Subjects: ${resultData.totalSubjects}

Current Semester Credits: ${resultData.currentCredits}

Previous Completed Credits: ${resultData.previousCredits}

Total Credits Completed: ${resultData.completedCredits}


==========================================

SUBJECT DETAILS

==========================================

`;

    resultData.subjects.forEach((subject, index) => {

        report += `

Subject ${index + 1}

Code: ${subject.code}

Name: ${subject.name}

Credits: ${subject.credits}

Grade: ${subject.grade}

Grade Points: ${subject.gradePoints}

Weighted Points: ${subject.weightedPoints}

------------------------------------------

`;

    });

    report += `

Previous CGPA: ${resultData.previousCGPA}

Previous Credits: ${resultData.previousCredits}

Current Grade Points: ${resultData.currentGradePoints}


Generated on: ${new Date().toLocaleString()}


Smart Academic Performance Calculator

`;

    return report;

}


// ==========================================
// 20. DOWNLOAD RESULT
// ==========================================

downloadResultBtn.addEventListener("click", function () {

    if (!resultCalculated) {

        alert(
            "Please calculate your result first."
        );

        return;

    }


    const report =
        generateResultReport();


    const blob = new Blob(

        [report],

        {

            type: "text/plain;charset=utf-8"

        }

    );


    const url =
        URL.createObjectURL(blob);


    const link =
        document.createElement("a");


    link.href = url;

    link.download =
        "Academic_Performance_Result.txt";


    document.body.appendChild(link);

    link.click();

    link.remove();

    URL.revokeObjectURL(url);

});


// ==========================================
// 21. PRINT RESULT
// ==========================================

printResultBtn.addEventListener("click", function () {

    if (!resultCalculated) {

        alert(
            "Please calculate your result first."
        );

        return;

    }


    const printWindow =
        window.open("", "", "width=800,height=700");

    if (!printWindow) {

        alert("Please allow pop-ups to print.");

        return;

    }


    const subjectRows =
        resultData.subjects.map(subject => `

            <tr>

                <td>${subject.code}</td>

                <td>${subject.name}</td>

                <td>${subject.credits}</td>

                <td>${subject.grade}</td>

                <td>${subject.gradePoints}</td>

            </tr>

        `).join("");


    printWindow.document.write(`

        <!DOCTYPE html>

        <html>

        <head>

            <title>Academic Performance Result</title>

            <style>

                body {

                    font-family: Arial, sans-serif;

                    padding: 30px;

                    color: #222;

                }

                h1, h2 {

                    text-align: center;

                    color: #6941c6;

                }

                .summary {

                    border: 1px solid #ddd;

                    padding: 20px;

                    margin: 20px 0;

                    border-radius: 10px;

                }

                .result {

                    font-size: 22px;

                    margin: 12px 0;

                }

                table {

                    width: 100%;

                    border-collapse: collapse;

                    margin-top: 20px;

                }

                th, td {

                    border: 1px solid #ccc;

                    padding: 10px;

                    text-align: left;

                }

                th {

                    background: #eee8ff;

                }

            </style>

        </head>

        <body>

            <h1>

                Smart Academic Performance Calculator

            </h1>

            <h2>Calculation Result</h2>

            <div class="summary">

                <p class="result">

                    <strong>CGPA:</strong>

                    ${resultData.cgpa}

                </p>

                <p class="result">

                    <strong>SGPA:</strong>

                    ${resultData.sgpa}

                </p>

                <p>

                    <strong>Total Credits Completed:</strong>

                    ${resultData.completedCredits}

                </p>

                <p>

                    <strong>Total Subjects:</strong>

                    ${resultData.totalSubjects}

                </p>

            </div>

            <h2>Subject Details</h2>

            <table>

                <thead>

                    <tr>

                        <th>Code</th>

                        <th>Subject</th>

                        <th>Credits</th>

                        <th>Grade</th>

                        <th>Points</th>

                    </tr>

                </thead>

                <tbody>

                    ${subjectRows}

                </tbody>

            </table>

        </body>

        </html>

    `);

    printWindow.document.close();

    printWindow.focus();

    printWindow.print();

});


// ==========================================
// 22. GET ACADEMIC HISTORY
// ==========================================

function getHistory() {

    try {

        const history =
            localStorage.getItem("academicHistory");

        return history
            ? JSON.parse(history)
            : [];

    } catch (error) {

        console.error(
            "Unable to load academic history:",
            error
        );

        return [];

    }

}


// ==========================================
// 23. SAVE ACADEMIC HISTORY
// ==========================================

function saveHistory(history) {

    localStorage.setItem(

        "academicHistory",

        JSON.stringify(history)

    );

}


// ==========================================
// 24. SAVE CURRENT RESULT
// ==========================================

saveResultBtn.addEventListener("click", function () {

    if (!resultCalculated) {

        alert(
            "Please calculate your result first."
        );

        return;

    }


    const history = getHistory();


    const record = {

        id: Date.now(),

        date: new Date().toLocaleString(),

        cgpa: resultData.cgpa,

        sgpa: resultData.sgpa,

        totalSubjects: resultData.totalSubjects,

        currentCredits: resultData.currentCredits,

        completedCredits: resultData.completedCredits,

        subjects: resultData.subjects

    };


    history.push(record);

    saveHistory(history);

    displayHistory();

    alert(
        "Result saved successfully!"
    );

});


// ==========================================
// 25. DISPLAY ACADEMIC HISTORY
// ==========================================

function displayHistory() {

    const history = getHistory();


    if (history.length === 0) {

        historyContainer.innerHTML = `

            <p>No academic history available.</p>

        `;

        return;

    }


    historyContainer.innerHTML = `

        <table class="history-table">

            <thead>

                <tr>

                    <th>Date</th>

                    <th>CGPA</th>

                    <th>SGPA</th>

                    <th>Credits</th>

                    <th>Action</th>

                </tr>

            </thead>

            <tbody id="historyTableBody">

            </tbody>

        </table>

    `;


    const historyTableBody =
        document.getElementById("historyTableBody");


    history.forEach(record => {

        const row =
            document.createElement("tr");


        row.innerHTML = `

            <td></td>

            <td></td>

            <td></td>

            <td></td>

            <td>

                <button

                    type="button"

                    class="delete-history-btn"

                >

                    Delete

                </button>

            </td>

        `;


        row.cells[0].textContent =
            record.date || "-";

        row.cells[1].textContent =
            record.cgpa || "0.00";

        row.cells[2].textContent =
            record.sgpa || "0.00";

        row.cells[3].textContent =
            record.completedCredits ?? "-";


        const deleteBtn =
            row.querySelector(".delete-history-btn");


        deleteBtn.addEventListener("click", function () {

            deleteHistory(record.id);

        });


        historyTableBody.appendChild(row);

    });

}


// ==========================================
// 26. DELETE INDIVIDUAL HISTORY
// ==========================================

function deleteHistory(id) {

    const confirmation = confirm(

        "Are you sure you want to delete this result?"

    );

    if (!confirmation) {

        return;

    }


    const history = getHistory();


    const updatedHistory =
        history.filter(record =>

            record.id !== id

        );


    saveHistory(updatedHistory);

    displayHistory();

}


// ==========================================
// 27. INITIALIZE PROJECT
// ==========================================


// CREATE SUBJECT SEARCH LIST

createSubjectDatabase();


// ADD FIRST SUBJECT ROW

addSubjectRow();


// UPDATE TOTAL CREDITS

updateTotalCredits();


// RESET CALCULATION SUMMARY

clearResult();


// LOAD PREVIOUS ACADEMIC HISTORY

displayHistory();


// PROJECT LOADED MESSAGE

console.log(
    "Smart Academic Performance Calculator loaded successfully!"
);

console.log(
    `Total available subjects: ${subjects.length}`
);
// ==========================================
// HISTORY SEARCH FUNCTIONALITY
// ==========================================

// Search saved academic results
historySearch.addEventListener("input", displayHistory);

// Clear history search
clearHistorySearch.addEventListener("click", function () {

    historySearch.value = "";

    displayHistory();

    historySearch.focus();

}); 