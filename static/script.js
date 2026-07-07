// Load students when the page opens
loadStudents();

// Stores the ID of the student being edited
let editingStudentId = null;

// ----------------------
// Load Students
// ----------------------
function loadStudents() {

    fetch("/students")
        .then(response => response.json())
        .then(data => {

            const table = document.getElementById("studentTable");

            table.innerHTML = "";

            data.forEach(student => {

                table.innerHTML += `
                <tr>
                    <td>${student.id}</td>
                    <td>${student.name}</td>
                    <td>${student.age}</td>
                    <td>${student.department}</td>
                    <td>${student.email}</td>
                    <td>
                        <button onclick="editStudent(${student.id}, '${student.name}', ${student.age}, '${student.department}', '${student.email}')">
                            Edit
                        </button>

                        <button onclick="deleteStudent(${student.id})">
                            Delete
                        </button>
                    </td>
                </tr>
                `;

            });

        })
        .catch(error => console.log(error));
}

// ----------------------
// Add / Update Student
// ----------------------
document.getElementById("studentForm").addEventListener("submit", function (e) {

    e.preventDefault();

    const student = {
        name: document.getElementById("name").value,
        age: document.getElementById("age").value,
        department: document.getElementById("department").value,
        email: document.getElementById("email").value
    };

    let url = "/students";
    let method = "POST";

    // If editing, use PUT
    if (editingStudentId !== null) {
        url = `/students/${editingStudentId}`;
        method = "PUT";
    }

    fetch(url, {
        method: method,
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(student)
    })
        .then(response => response.json())
        .then(data => {

            alert(data.message);

            document.getElementById("studentForm").reset();

            editingStudentId = null;

            document.querySelector("button[type='submit']").textContent = "Add Student";

            loadStudents();

        })
        .catch(error => console.log(error));

});

// ----------------------
// Delete Student
// ----------------------
function deleteStudent(id) {

    if (!confirm("Are you sure you want to delete this student?")) {
        return;
    }

    fetch(`/students/${id}`, {
        method: "DELETE"
    })
        .then(response => response.json())
        .then(data => {

            alert(data.message);

            loadStudents();

        })
        .catch(error => console.log(error));

}

// ----------------------
// Edit Student
// ----------------------
function editStudent(id, name, age, department, email) {

    editingStudentId = id;

    document.getElementById("name").value = name;
    document.getElementById("age").value = age;
    document.getElementById("department").value = department;
    document.getElementById("email").value = email;

    document.querySelector("button[type='submit']").textContent = "Update Student";

}