document.addEventListener("DOMContentLoaded", rendertodos);
const addItem=document.getElementById("add-item");
const todayList=document.getElementById("today-todo-list");
const futureList=document.getElementById("future-todo-list");
const completedList=document.getElementById("completed-todo-list");
const itemNameInput=document.getElementById("item-Name");
const dateInput=document.getElementById("deadline");
const prioritySelect=document.getElementById("priority");

let todos=JSON.parse(localStorage.getItem("todos")) || []; // []

function savetodos(){
    localStorage.setItem("todos",JSON.stringify(todos));
}

addItem.addEventListener("click",function(){
    const itemName=itemNameInput.value.trim();
    const deadline=dateInput.value;
    const priorityValue=prioritySelect.value;

    if(!itemName || !deadline || priorityValue === "priority"){
        alert("Please fill in all fields");
        return;
    }

    const selectedDate=new Date(deadline);
    const now=new Date();
    now.setHours(0,0,0,0);
    if(selectedDate < now) {
        alert("Deadline cannot be in the past");
        return;
    }

    const newTodo={
        name:itemName,
        deadline,
        priority:priorityValue,
        completed:false
    };

    todos.push(newTodo);
    savetodos();
    rendertodos();

    itemNameInput.value="";
    dateInput.value="";
    prioritySelect.value="priority";
});

function toggleComplete(index){
todos[index].completed=!todos[index].completed;
savetodos();
rendertodos();  
}

function deleteTodo(index){
todos.splice(index, 1);
savetodos();
rendertodos();
}


function rendertodos(){
todayList.innerHTML="";
futureList.innerHTML="";
completedList.innerHTML="";

const today=new Date().toISOString().split("T")[0];

todos.forEach((todo,index)=>{
    const task=document.createElement("div");
    task.className="task";

    task.innerHTML=`<span>${todo.name} - ${todo.deadline} - ${todo.priority}</span>
   <div>
    <button onclick="toggleComplete(${index})"> ✓</button>
        <button onclick="deleteTodo(${index})">x</button>
            </div>`;
            
            if(todo.completed){
    completedList.appendChild(task);
} else if(todo.deadline == today){
    todayList.appendChild(task);
}else{
    futureList.appendChild(task);
}

});
    }