const userId = localStorage.getItem("userId");
if(!userId) window.location.href="/";

function logout(){
  localStorage.removeItem("userId");
  window.location.href="/";
}

function openAdd(){
  document.getElementById("modal").classList.remove("hidden");
}

function closeAdd(){
  document.getElementById("modal").classList.add("hidden");
}

async function addProject(){

  const title = document.getElementById("title").value;
  const description = document.getElementById("desc").value;
  const tech = document.getElementById("tech").value;
  const github = document.getElementById("github").value;
  const live = document.getElementById("live").value;
  const file = document.getElementById("file").files[0];

  const formData = new FormData();
  formData.append("userId", userId);
  formData.append("title", title);
  formData.append("description", description);
  formData.append("tech", tech);
  formData.append("github", github);
  formData.append("live", live);
  formData.append("file", file);

  await fetch("/addProject",{
    method:"POST",
    body: formData
  });

  closeAdd();
  loadProjects();
}

async function loadProjects(){

  const res = await fetch("/getProjects/"+userId);
  const projects = await res.json();

  let output="";

  projects.forEach(p=>{
    let techTags="";
    if(p.tech){
      p.tech.split(",").forEach(t=>{
        techTags += `<span class="tag">${t}</span>`;
      });
    }

    output += `
      <div class="card">
        <h3>${p.title}</h3>
        <p>${p.description}</p>
        ${techTags}<br>

        <a href="${p.github}" target="_blank">
  <button>GitHub</button>
</a>


<a href="${p.live}" target="_blank">
  <button>Launch</button>
</a>

${p.file ? `
<a href="/uploads/${p.file}" target="_blank">
<button>Download Source</button>
</a>` : ""}

    <button onclick="openEdit('${p._id}','${p.title}','${p.description}','${p.tech}','${p.github}','${p.live}','${p.status}')">Edit</button>


        <button onclick="deleteProject('${p._id}')">Delete</button>
      </div>
    `;
  });

  document.getElementById("projectGrid").innerHTML = output;
}

async function deleteProject(id){
  await fetch("/deleteProject/"+id);
  loadProjects();
}

loadProjects();

function openEdit(id,title,desc,tech,github,live,status){
  document.getElementById("editModal").classList.remove("hidden");

  document.getElementById("editId").value=id;
  document.getElementById("editTitle").value=title;
  document.getElementById("editDesc").value=desc;
  document.getElementById("editTech").value=tech;
  document.getElementById("editGithub").value=github;
  document.getElementById("editLive").value=live;
  document.getElementById("editStatus").value=status;
}

function closeEdit(){
  document.getElementById("editModal").classList.add("hidden");
}

async function saveEdit(){

  const id = document.getElementById("editId").value;

  const title = document.getElementById("editTitle").value;
  const description = document.getElementById("editDesc").value;
  const tech = document.getElementById("editTech").value;
  const github = document.getElementById("editGithub").value;
  const live = document.getElementById("editLive").value;
  const status = document.getElementById("editStatus").value;

  await fetch("/editProject/"+id,{
    method:"POST",
    headers:{ "Content-Type":"application/json"},
    body: JSON.stringify({title,description,tech,github,live,status})
  });

  closeEdit();
  loadProjects();
}

