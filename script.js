class Student {
  constructor(id, name, age, course) {
    this.id = id;
    this.name = name;
    this.age = age;
    this.course = course;
  }

  introduce() {
    return `Hi, my name is ${this.name}, I am ${this.age} years old, and I am enrolled in ${this.course}.`;
  }
}

class Instructor {
  constructor(id, name, subject) {
    this.id = id;
    this.name = name;
    this.subject = subject;
  }

  teach() {
    return `I am ${this.name} and I teach ${this.subject}.`;
  }
}

const studyante = [
  new Student(1001, "Peter Parker", 20, "Computer Science"),
  new Student(1002, "Wanda Maximoff", 23, "Data Science"),
  new Student(1003, "Clint Barton", 22, "Information Technology")
];

const maestro = [
  new Instructor(2001, "Tony Stark", "Computer Science"),
  new Instructor(2002, "Bruce Banner", "Data Science")
];

studyante.forEach(s => console.log(s.introduce()));
maestro.forEach(i => console.log(i.teach()));

function fetchAvengersWithThen() {
  return fetch("data/students.json")
    .then(res => res.json())
    .then(json => {
      console.log("Promise (then) version:", json);
      return json;
    })
    .catch(err => console.error("Error (then):", err));
}

async function fetchAvengersWithAwait() {
  try {
    const res = await fetch("data/students.json");
    const json = await res.json();
    console.log("Async/Await version:", json);
    return json;
  } catch (err) {
    console.error("Error (await):", err);
    throw err;
  }
}

async function renderAvengersData(data) {
  let output = "<h2>Students:</h2><ul>";
  data.students.forEach(student => {
    const highlight = student.age > 21 ? " style='color:red;font-weight:bold;'" : "";
    output += `<li${highlight}>${student.name} (${student.age}) - ${student.course}</li>`;
  });
  output += "</ul>";

  output += "<h2>Courses:</h2><ul>";
  data.courses.forEach(course => {
    output += `<li><strong>${course.title}:</strong> ${course.description}</li>`;
  });
  output += "</ul>";

  output += "<h2>Instructors:</h2><ul>";
  data.instructors.forEach(instr => {
    output += `<li>${instr.name} - ${instr.subject}</li>`;
  });
  output += "</ul>";

  document.getElementById("output").innerHTML = output;
}

async function mapAvengerCoursesToInstructors(data) {
  const instructorMap = {};
  data.instructors.forEach(ins => {
    instructorMap[ins.subject] = ins.name;
  });

  let output = "<h2>Course Assignments:</h2><ul>";
  data.courses.forEach(course => {
    const instructor = instructorMap[course.title] || "No Instructor Assigned";
    output += `<li>${course.title} → Taught by ${instructor}</li>`;
  });
  output += "</ul>";

  document.getElementById("output").innerHTML += output;
}

async function bootAvengersApp() {
  try {
    const dataFromThen = await fetchAvengersWithThen();
    const dataFromAwait = await fetchAvengersWithAwait();
    await renderAvengersData(dataFromAwait);
    await mapAvengerCoursesToInstructors(dataFromAwait);
  } catch (err) {
    document.getElementById("output").innerHTML = `<p style="color:red">Error: ${err.message}</p>`;
  }
}

document.addEventListener("DOMContentLoaded", () => {
  bootAvengersApp();
});