const API = "http://localhost:5000/api";

let historyStack = [];
let currentView = "courses";

let currentCourse;
let currentBranch;

// Courses
function showCourses() {
    currentView = "courses";
    historyStack = [];
  fetch(`${API}/course`)
    .then(res => res.json())
    .then(data => {
      let html = "";
      data.forEach(c => {
        html += `<div class="card" onclick="showBranches('${c._id}')"><span>${c.name}</span><button class="delete-btn" onclick="event.stopPropagation(); deleteCourse('${c._id}')">🗑</button></div>`;
      });
      document.getElementById("container").innerHTML = html;
    });
}

function addCourse() {
  const name = prompt("Enter Course Name");

  if (!name || name.trim() === "") {
    alert("Course name required!");
    return;
  }

  fetch(`${API}/course`, {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({ name })
  }).then(showCourses);
}

// Branch
function showBranches(id) {
  historyStack.push(() => showCourses());
  currentView = "branches";

  currentCourse = id;

  fetch(`${API}/branch/${id}`)
    .then(res => res.json())
    .then(data => {
      let html = `<button onclick="addBranch()">+ Add Branch</button>`;
      data.forEach(b => {
        html += `<div class="card" onclick="showStudents('${b._id}')"><span>${b.name}</span><button class="delete-btn" onclick="event.stopPropagation(); deleteBranch('${b._id}')">🗑</button></div>`;
      });
      document.getElementById("container").innerHTML = html;
    });
}

function addBranch() {
  const name = prompt("Enter Branch Name");

  if (!name || name.trim() === "") {
    alert("Branch name required!");
    return;
  }

  fetch(`${API}/branch`, {
    method:"POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({ name, courseId: currentCourse })
  }).then(() => showBranches(currentCourse));
}

// Students
function showStudents(id) {
    historyStack.push(() => showBranches(currentCourse));
    currentView = "students";
  currentBranch = id;

  fetch(`${API}/student/${id}`)
    .then(res => res.json())
    .then(data => {
      let html = `
        <button onclick="openModal()">+ Add Student</button>
        <div class="table">
          <div class="row header">
            <div>Name</div>
            <div>Email</div>
            <div>Phone</div>
            <div>View</div>
          </div>
      `;

      data.forEach(s => {
        html += `
        <div class="row">
          <div>${s.name}</div>
          <div>${s.email}</div>
          <div>${s.phone}</div>
          <div><button onclick="alert('${s.name}')">View</button></div>
        </div>`;
      });

      html += `</div>`;
      document.getElementById("container").innerHTML = html;
    });
}


// Modal open
function openModal() {
  document.getElementById("modal").style.display = "block";
}


// Submit student
function submitStudent() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;

  fetch(`${API}/student`, {
    method:"POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({
      name,
      email,
      phone,
      branchId: currentBranch
    })
  }).then(() => {
    document.getElementById("modal").style.display = "none";
    showStudents(currentBranch);
  });
}

function goBack() {
  if (historyStack.length > 0) {
    const last = historyStack.pop();
    last();
  }
}


function deleteBranch(id) {
  if (!confirm("Delete this branch?")) return;

  fetch(`${API}/branch/${id}`, {
    method: "DELETE"
  })
  .then(res => res.json())
  .then(() => {
    showBranches(currentCourse);
  })
  .catch(err => console.error(err));
}

function deleteCourse(id) {
  if (!confirm("Delete this course?")) return;

  fetch(`${API}/course/${id}`, {
    method: "DELETE"
  })
  .then(res => res.json())
  .then(() => {
    alert("Deleted successfully");
    showCourses();   // refresh UI
  })
  .catch(err => console.error(err));
}
showCourses();