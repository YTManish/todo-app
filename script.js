if(
!localStorage.getItem(
"loggedIn"
)
){
window.location="login.html";
}



let tasks=
JSON.parse(
localStorage.getItem("tasks")
) || [];

let tempTitle="";
let editIndex=null;



function saveTasks(){
localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);
}



function renderTasks(list=tasks){

let taskList=
document.getElementById(
"taskList"
);

taskList.innerHTML="";

list.forEach((task,index)=>{

let li=document.createElement("li");

li.innerHTML=`
<div>

<h3 class="${
task.done ?
'completed':''
}">
${task.title}
</h3>

${task.description ?
`<p>${task.description}</p>`:""}

</div>


<div class="actions">

<div class="menu">

<button
class="dot-btn"
onclick="toggleMenu(${index})">
⋮
</button>

<div
id="menu-${index}"
class="dropdown">

<button onclick="toggleTask(${index})">
${task.done ? "Mark Incomplete" : "Mark Complete"}
</button>

</div>

</div>


<button onclick="editTask(${index})">
Edit
</button>

<button onclick="deleteTask(${index})">
Delete
</button>

</div>
`;

taskList.appendChild(li);

});

}



function addTask(){

tempTitle=
document.getElementById(
"taskInput"
).value;

if(tempTitle.trim()=="")
return;

document.getElementById(
"descModal"
).style.display="flex";

}



function saveTask(){

let desc=
document.getElementById(
"descInput"
).value;


if(editIndex!==null){

tasks[editIndex].title=
document.getElementById(
"taskInput"
).value;

tasks[editIndex].description=
desc;

editIndex=null;

}
else{

tasks.push({
title:tempTitle,
description:desc,
done:false
});

}


document.getElementById(
"taskInput"
).value="";

document.getElementById(
"descInput"
).value="";

closeModal();

saveTasks();

renderTasks();

}



function closeModal(){

document.getElementById(
"descModal"
).style.display="none";

}



function editTask(index){

editIndex=index;

document.getElementById(
"taskInput"
).value=
tasks[index].title;

document.getElementById(
"descInput"
).value=
tasks[index].description;

document.getElementById(
"descModal"
).style.display="flex";

}



function deleteTask(index){

tasks.splice(index,1);

saveTasks();
renderTasks();

}



function toggleTask(index){

tasks[index].done=
!tasks[index].done;

saveTasks();

renderTasks();

}



function toggleMenu(index){

let menu=
document.getElementById(
`menu-${index}`
);

document.querySelectorAll(
".dropdown"
).forEach(d=>{
if(d!==menu){
d.style.display="none";
}
});

menu.style.display=
menu.style.display==="block"
?
"none"
:
"block";

}



function showAll(){
renderTasks(tasks);
}


function showPending(){
renderTasks(
tasks.filter(
t=>!t.done
)
);
}


function showCompleted(){
renderTasks(
tasks.filter(
t=>t.done
)
);
}


renderTasks();

function logout(){

localStorage.removeItem(
"loggedIn"
);

window.location=
"login.html";

}