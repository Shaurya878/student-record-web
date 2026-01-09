let students = [];

function addStudent() {
    let roll = document.getElementById("roll").value;
    let name = document.getElementById("name").value;
    let marks = document.getElementById("marks").value;

    students.push({ roll, name, marks });
    alert("Student added!");
}

function displayStudents() {
    let output = "<h3>Student Records</h3>";
    students.forEach(s => {
        output += `Roll: ${s.roll} | Name: ${s.name} | Marks: ${s.marks}<br>`;
    });
    document.getElementById("output").innerHTML = output;
}
