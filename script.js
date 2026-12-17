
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
// 4. SUBJECT SEARCH LIST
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
// 5. CALCULATION STATUS
// ==========================================

let resultCalculated = false;


// ==========================================
// 6. UPDATE TOTAL CREDITS
// ==========================================

function updateTotalCredits() {

    const rows = document.querySelectorAll("#subjectTable tr");

    let totalCredits = 0;

    rows.forEach(row => {

        const creditInput = row.querySelector(".subjectCredits");

        totalCredits += Number(creditInput.value) || 0;

    });

    document.getElementById("totalCredits").textContent = totalCredits;

}


// ==========================================
// 7. CLEAR OLD RESULTS
// ==========================================

function clearResult() {

    resultCalculated = false;

    document.getElementById("totalSubjects").textContent = "0";

    document.getElementById("totalCreditsCompleted").textContent = "0";

    document.getElementById("sgpaValue").textContent = "0.00";

    document.getElementById("cgpaValue").textContent = "0.00";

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
                class="subjectName"
                list="subjectOptions"
                placeholder="Search subject"
                autocomplete="off">
        </td>

        <td>
            <input
                type="number"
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
// 9. SUBJECT SEARCH AND CREDIT AUTO-FILL
// ==========================================

document.getElementById("subjectTable").addEventListener("input", function(event) {

    if (event.target.classList.contains("subjectName")) {

        const row = event.target.closest("tr");

        const selectedName = event.target.value.trim();

        const selectedSubject = subjects.find(subject =>
            subject.name.toLowerCase() === selectedName.toLowerCase()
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
// 10. ADD SUBJECT BUTTON
// ==========================================

document.getElementById("addSubject").addEventListener("click", function() {

    addSubjectRow();

});


// ==========================================
// 11. REMOVE SUBJECT BUTTON
// ==========================================

document.getElementById("subjectTable").addEventListener("click", function(event) {

    if (event.target.classList.contains("removeSubject")) {

        event.target.closest("tr").remove();

        updateTotalCredits();

        clearResult();

    }

});


// ==========================================
// 12. CLEAR RESULT WHEN GRADE CHANGES
// ==========================================

document.getElementById("subjectTable").addEventListener("change", function(event) {

    if (event.target.classList.contains("subjectGrade")) {

        clearResult();

    }

});


// ==========================================
// 13. CALCULATE SGPA AND CGPA TOGETHER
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

        if (!subjectName || !credits || !grade) {

            alert("Please select a subject and grade for every row.");

            clearResult();

            return;

        }

        const subject = subjects.find(item =>
            item.name.toLowerCase() === subjectName.toLowerCase()
        );

        if (!subject) {

            alert("Please select a valid subject from the subject list.");

            clearResult();

            return;

        }

        if (selectedSubjects.includes(subject.code)) {

            alert("You have selected the same subject more than once.");

            clearResult();

            return;

        }

        selectedSubjects.push(subject.code);

        totalSubjects++;

        totalCredits += credits;

        totalPoints += credits * gradePoints[grade];

    }

    if (totalSubjects === 0) {

        alert("Please add at least one subject.");

        clearResult();

        return;

    }

    // Calculate SGPA

    const sgpa = totalPoints / totalCredits;

    // CGPA based on currently selected academic records

    const cgpa = sgpa;

    // Display results

    document.getElementById("totalSubjects").textContent = totalSubjects;

    document.getElementById("totalCreditsCompleted").textContent = totalCredits;

    document.getElementById("sgpaValue").textContent = sgpa.toFixed(2);

    document.getElementById("cgpaValue").textContent = cgpa.toFixed(2);

    resultCalculated = true;

});


// ==========================================
// 14. CLEAR ALL SUBJECTS
// ==========================================

document.getElementById("clearAll").addEventListener("click", function() {

    const table = document.getElementById("subjectTable");

    if (table.rows.length === 0) {

        alert("There are no subjects to clear!");

        return;

    }

    const confirmClear = confirm(
        "Are you sure you want to remove all selected subjects?"
    );

    if (confirmClear) {

        table.innerHTML = "";

        updateTotalCredits();

        clearResult();

        addSubjectRow();

        alert("All subjects have been cleared successfully!");

    }

});


// ==========================================
// 15. DOWNLOAD PROFESSIONAL ACADEMIC RESULT
// ==========================================

document.getElementById("downloadResult").addEventListener("click", function() {

    if (!resultCalculated) {

        alert("Please calculate your results first!");

        return;

    }

    const rows = document.querySelectorAll("#subjectTable tr");

    let subjectDetails = "";

    rows.forEach((row, index) => {

        const subjectName = row.querySelector(".subjectName").value;

        const subject = subjects.find(item =>
            item.name.toLowerCase() === subjectName.toLowerCase()
        );

        const credits = row.querySelector(".subjectCredits").value;

        const grade = row.querySelector(".subjectGrade").value;

        const points = gradePoints[grade];

        subjectDetails += `
${index + 1}. ${subject.name}
   Subject Code : ${subject.code}
   Credits      : ${credits}
   Grade        : ${grade}
   Grade Points : ${points}

--------------------------------------------
`;

    });

    const totalSubjects =
        document.getElementById("totalSubjects").textContent;

    const totalCredits =
        document.getElementById("totalCreditsCompleted").textContent;

    const sgpa =
        document.getElementById("sgpaValue").textContent;

    const cgpa =
        document.getElementById("cgpaValue").textContent;

    // Generate date and time

    const generatedDate = new Date().toLocaleString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
    });

    // Create report

    const report = `
============================================================
             SMART ACADEMIC PERFORMANCE CALCULATOR
============================================================

                       ACADEMIC RESULT

------------------------------------------------------------

SUBJECT DETAILS

${subjectDetails}

============================================================
                    CALCULATION SUMMARY
============================================================

Total Subjects Completed : ${totalSubjects}

Total Credits Completed  : ${totalCredits}

------------------------------------------------------------

SGPA                     : ${sgpa}

CGPA                     : ${cgpa}

============================================================

Result Generated On : ${generatedDate}

------------------------------------------------------------

       Generated by Smart Academic Performance Calculator

                  Thank You!

============================================================
`;

    // Download report

    const blob = new Blob([report], {
        type: "text/plain;charset=utf-8"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "Academic_Result.txt";

    document.body.appendChild(link);

    link.click();

    document.body.removeChild(link);

    setTimeout(() => {

        URL.revokeObjectURL(url);

    }, 1000);

});


// ==========================================
// 16. PRINT ACADEMIC RESULT
// ==========================================

document.getElementById("printResult").addEventListener("click", function() {

    if (!resultCalculated) {

        alert("Please calculate your results first!");

        return;

    }

    const rows = document.querySelectorAll("#subjectTable tr");

    let subjectRows = "";

    rows.forEach((row, index) => {

        const subjectName = row.querySelector(".subjectName").value;

        const subject = subjects.find(item =>
            item.name.toLowerCase() === subjectName.toLowerCase()
        );

        const credits = row.querySelector(".subjectCredits").value;

        const grade = row.querySelector(".subjectGrade").value;

        const points = gradePoints[grade];

        subjectRows += `
            <tr>
                <td>${index + 1}</td>
                <td>${subject.code}</td>
                <td>${subject.name}</td>
                <td>${credits}</td>
                <td>${grade}</td>
                <td>${points}</td>
            </tr>
        `;

    });

    // Get result summary

    const totalSubjects =
        document.getElementById("totalSubjects").textContent;

    const totalCredits =
        document.getElementById("totalCreditsCompleted").textContent;

    const sgpa =
        document.getElementById("sgpaValue").textContent;

    const cgpa =
        document.getElementById("cgpaValue").textContent;

    const generatedDate = new Date().toLocaleString("en-IN");

    // Open print window

    const printWindow = window.open("", "_blank");

    if (!printWindow) {

        alert("Please allow pop-ups to print your result.");

        return;

    }

    // Generate print report

    printWindow.document.write(`
        <!DOCTYPE html>
        <html lang="en">

        <head>

            <meta charset="UTF-8">

            <meta name="viewport" content="width=device-width, initial-scale=1.0">

            <title>Academic Result</title>

            <style>

                body {
                    font-family: Arial, sans-serif;
                    padding: 30px;
                    color: #222;
                    background: white;
                }

                h1 {
                    text-align: center;
                    color: #2563eb;
                    font-size: 24px;
                }

                h2 {
                    text-align: center;
                    margin-top: 25px;
                }

                .date {
                    text-align: center;
                    color: #555;
                    margin-bottom: 25px;
                }

                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-top: 25px;
                }

                th, td {
                    border: 1px solid #ccc;
                    padding: 10px;
                    text-align: center;
                }

                th {
                    background: #2563eb;
                    color: white;
                }

                .summary {
                    margin-top: 30px;
                    padding: 20px;
                    border: 1px solid #ccc;
                    border-radius: 8px;
                }

                .summary p {
                    font-size: 16px;
                }

                .footer {
                    text-align: center;
                    margin-top: 40px;
                    font-size: 12px;
                }

                @media print {

                    body {
                        padding: 10px;
                    }

                    th {
                        background: #2563eb !important;
                        color: white !important;
                        print-color-adjust: exact;
                    }

                    .summary {
                        break-inside: avoid;
                    }

                }

            </style>

        </head>

        <body>

            <h1>Smart Academic Performance Calculator</h1>

            <h2>Academic Result</h2>

            <p class="date">
                Generated On: ${generatedDate}
            </p>

            <table>

                <thead>

                    <tr>
                        <th>S.No</th>
                        <th>Subject Code</th>
                        <th>Subject</th>
                        <th>Credits</th>
                        <th>Grade</th>
                        <th>Grade Points</th>
                    </tr>

                </thead>

                <tbody>
                    ${subjectRows}
                </tbody>

            </table>

            <div class="summary">

                <h2>Result Summary</h2>

                <p>Total Subjects: ${totalSubjects}</p>

                <p>Total Credits Completed: ${totalCredits}</p>

                <p><strong>SGPA: ${sgpa}</strong></p>

                <p><strong>CGPA: ${cgpa}</strong></p>

            </div>

            <div class="footer">

                <p>Generated by Smart Academic Performance Calculator</p>

                <p>Thank You!</p>

            </div>

            <script>

                window.onload = function() {
                    window.print();
                };

            <\/script>

        </body>

        </html>
    `);

    printWindow.document.close();

});


// ==========================================
// 17. INITIALIZE PROJECT
// ==========================================

addSubjectRow();

updateTotalCredits();

clearResult();
