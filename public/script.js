async function addTask() {

  const title = document.getElementById("title").value;
  const description = document.getElementById("desc").value;
  const link = document.getElementById("link").value;

  if(!title){
    alert("Enter project name");
    return;
  }

  await fetch("/add", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      title: title,
      description: description,
      link: link
    })
  });

  loadTasks();

  // clear inputs
  document.getElementById("title").value="";
  document.getElementById("desc").value="";
  document.getElementById("link").value="";
}

async function deleteTask(id){
  await fetch("/delete/" + id);
  loadTasks();
}

async function loadTasks() {
  const res = await fetch("/tasks");
  const tasks = await res.json();

  let output = "";
  tasks.forEach(task => {
    output += `
      <div class="projectCard">
        <h3>${task.title}</h3>
        <p>${task.description}</p>

        <a href="${task.link}" target="_blank">
          <button>Open Project</button>
        </a>

        <button onclick="deleteTask('${task._id}')">Delete</button>
      </div>
      <hr>
    `;
  });

  document.getElementById("taskList").innerHTML = output;
}

loadTasks();
