let students = JSON.parse(localStorage.getItem("students")) || [];

const modal = document.getElementById("studentModal");

const form = document.getElementById("studentForm");

const tableBody = document.getElementById("studentTableBody");

const themeToggle = document.getElementById("themeToggle");


// ===============================
// DISPLAY STUDENTS
// ===============================

function displayStudents() {

    const searchValue =
        document.getElementById("search").value.toLowerCase();

    const departmentValue =
        document.getElementById("departmentFilter").value;

    const yearValue =
        document.getElementById("yearFilter").value;


    const filteredStudents = students.filter(student => {

        const searchMatch =
            student.name.toLowerCase().includes(searchValue) ||
            student.email.toLowerCase().includes(searchValue);

        const departmentMatch =
            departmentValue === "" ||
            student.department === departmentValue;

        const yearMatch =
            yearValue === "" ||
            student.year === yearValue;

        return searchMatch &&
               departmentMatch &&
               yearMatch;
    });


    tableBody.innerHTML = "";


    filteredStudents.forEach(student => {

        const row = document.createElement("tr");

        const firstLetter =
            student.name.charAt(0).toUpperCase();


        row.innerHTML = `

            <td>#${student.id}</td>

            <td>
                <span class="student-avatar">
                    ${firstLetter}
                </span>

                <span class="student-name">
                    ${student.name}
                </span>
            </td>

            <td>${student.email}</td>

            <td>${student.department}</td>

            <td>${student.year}</td>

            <td>

                <span class="status ${student.status === "Inactive" ? "inactive" : ""}">
                    ${student.status}
                </span>

            </td>

            <td>

                <button
                    class="action-btn"
                    onclick="editStudent(${student.id})">
                    ✏️
                </button>

                <button
                    class="action-btn"
                    onclick="deleteStudent(${student.id})">
                    🗑️
                </button>

            </td>
        `;


        tableBody.appendChild(row);
    });


    const emptyMessage =
        document.getElementById("emptyMessage");


    if (filteredStudents.length === 0) {

        emptyMessage.style.display = "block";

    } else {

        emptyMessage.style.display = "none";
    }


    updateStatistics();
}


// ===============================
// ADD / EDIT STUDENT
// ===============================

form.addEventListener("submit", function(event) {

    event.preventDefault();


    const id =
        document.getElementById("studentId").value;


    const studentData = {

        name:
            document.getElementById("name").value,

        email:
            document.getElementById("email").value,

        phone:
            document.getElementById("phone").value,

        department:
            document.getElementById("department").value,

        year:
            document.getElementById("year").value,

        status:
            document.getElementById("status").value
    };


    if (id) {

        const index =
            students.findIndex(student => student.id == id);

        students[index] = {

            id: Number(id),

            ...studentData
        };

        showToast("Student updated successfully!");

    } else {

        const newStudent = {

            id:
                students.length > 0
                    ? Math.max(...students.map(s => s.id)) + 1
                    : 1,

            ...studentData
        };


        students.push(newStudent);

        showToast("Student added successfully!");
    }


    saveStudents();

    closeModal();

    displayStudents();

});


// ===============================
// DELETE STUDENT
// ===============================

function deleteStudent(id) {

    const confirmDelete =
        confirm("Are you sure you want to delete this student?");


    if (!confirmDelete) return;


    students =
        students.filter(student => student.id !== id);


    saveStudents();

    displayStudents();

    showToast("Student deleted successfully!");
}


// ===============================
// EDIT STUDENT
// ===============================

function editStudent(id) {

    const student =
        students.find(student => student.id === id);


    if (!student) return;


    document.getElementById("studentId").value =
        student.id;

    document.getElementById("name").value =
        student.name;

    document.getElementById("email").value =
        student.email;

    document.getElementById("phone").value =
        student.phone;

    document.getElementById("department").value =
        student.department;

    document.getElementById("year").value =
        student.year;

    document.getElementById("status").value =
        student.status;


    document.getElementById("modalTitle").textContent =
        "Edit Student";


    modal.classList.add("show");
}


// ===============================
// MODAL
// ===============================

document
    .getElementById("openModal")
    .addEventListener("click", openAddModal);


function openAddModal() {

    form.reset();

    document.getElementById("studentId").value = "";

    document.getElementById("modalTitle").textContent =
        "Add Student";

    modal.classList.add("show");
}


function closeModal() {

    modal.classList.remove("show");
}


document
    .getElementById("closeModal")
    .addEventListener("click", closeModal);


document
    .getElementById("cancelBtn")
    .addEventListener("click", closeModal);


// Close when clicking outside

modal.addEventListener("click", function(event) {

    if (event.target === modal) {

        closeModal();
    }

});


// ===============================
// SEARCH & FILTER
// ===============================

document
    .getElementById("search")
    .addEventListener("input", displayStudents);


document
    .getElementById("departmentFilter")
    .addEventListener("change", displayStudents);


document
    .getElementById("yearFilter")
    .addEventListener("change", displayStudents);


// ===============================
// DARK MODE
// ===============================

themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("dark");


    if (document.body.classList.contains("dark")) {

        themeToggle.textContent = "☀️";

        localStorage.setItem("theme", "dark");

    } else {

        themeToggle.textContent = "🌙";

        localStorage.setItem("theme", "light");
    }

});


if (localStorage.getItem("theme") === "dark") {

    document.body.classList.add("dark");

    themeToggle.textContent = "☀️";
}


// ===============================
// STATISTICS
// ===============================

function updateStatistics() {

    document.getElementById("totalStudents").textContent =
        students.length;


    const departments =
        [...new Set(students.map(student => student.department))];


    document.getElementById("totalDepartments").textContent =
        departments.length;


    const finalYear =
        students.filter(student =>
            student.year === "4th Year"
        ).length;


    document.getElementById("finalYearStudents").textContent =
        finalYear;


    if (students.length === 0) {

        document.getElementById("topDepartment").textContent =
            "-";

        return;
    }


    const departmentCount = {};


    students.forEach(student => {

        departmentCount[student.department] =
            (departmentCount[student.department] || 0) + 1;
    });


    const top =
        Object.entries(departmentCount)
            .sort((a, b) => b[1] - a[1])[0];


    document.getElementById("topDepartment").textContent =
        top[0].substring(0, 12);
}


// ===============================
// LOCAL STORAGE
// ===============================

function saveStudents() {

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );
}


// ===============================
// TOAST MESSAGE
// ===============================

function showToast(message) {

    const toast =
        document.getElementById("toast");


    toast.textContent = message;

    toast.classList.add("show");


    setTimeout(() => {

        toast.classList.remove("show");

    }, 2500);
}


// ===============================
// INITIAL LOAD
// ===============================

displayStudents();