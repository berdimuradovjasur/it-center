let students = JSON.parse(localStorage.getItem("students")) || [];

const currentMonth = new Date().getMonth() + 1;

function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}

function addStudent() {
    const name = document.getElementById("name").value.trim();
    const course = document.getElementById("course").value.trim();
    const duration = document.getElementById("duration").value;
    const present = document.getElementById("present").value;
    const absent = document.getElementById("absent").value;

    if (name === "" || course === "") {
        alert("Ism va kursni to‘ldiring!");
        return;
    }

    const newStudent = {
        name: name,
        course: course,
        duration: duration,
        monthsPaid: [],
        present: present || 0,
        absent: absent || 0
    };

    students.push(newStudent);

    saveData();
    renderStudents();

    // inputlarni tozalash
    document.getElementById("name").value = "";
    document.getElementById("course").value = "";
    document.getElementById("present").value = "";
    document.getElementById("absent").value = "";
}

function togglePayment(index) {
    const student = students[index];

    if (student.monthsPaid.includes(currentMonth)) {
        student.monthsPaid = student.monthsPaid.filter(m => m !== currentMonth);
    } else {
        student.monthsPaid.push(currentMonth);
    }

    saveData();
    renderStudents();
}

function deleteStudent(index) {
    students.splice(index, 1);
    saveData();
    renderStudents();
}

function renderStudents() {
    const list = document.getElementById("studentList");
    list.innerHTML = "";

    students.forEach((student, index) => {
        const isPaid = student.monthsPaid.includes(currentMonth);

        const row = `
        <tr>
            <td>${student.name}</td>
            <td>${student.course}</td>
            <td>
                <button onclick="togglePayment(${index})">
                    ${isPaid ? "To‘langan" : "To‘lash"}
                </button>
            </td>
            <td>${student.present}</td>
            <td>${student.absent}</td>
            <td style="color:${isPaid ? "lime" : "red"}">
                ${isPaid ? "To‘langan" : "Oylik to‘lanmagan"}
            </td>
            <td>
                <button onclick="deleteStudent(${index})">❌</button>
            </td>
        </tr>
        `;

        list.innerHTML += row;
    });
}

renderStudents();
