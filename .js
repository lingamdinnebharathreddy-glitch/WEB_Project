let students = [];

document.getElementById("studentForm").addEventListener("submit", function (event) {
    event.preventDefault(); // stop refresh

    let name = document.getElementById("name").value;
    let marks = Number(document.getElementById("marks").value);

    if (name === "" || isNaN(marks)) {
        alert("Please enter valid data");
        return;
    }

    students.push(marks);

    let li = document.createElement("li");
    li.textContent = name + " - " + marks;
    document.getElementById("studentList").appendChild(li);

    let total = students.length;
    let sum = students.reduce((a, b) => a + b, 0);
    let avg = (sum / total).toFixed(2);

    document.getElementById("totalStudents").textContent =
        "Total Students: " + total;

    document.getElementById("averageMarks").textContent =
        "Average Marks: " + avg;

    document.getElementById("studentForm").reset();
});
