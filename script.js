let addtaskitems = document.getElementById("addtaskitems");
let addTask = document.getElementById("addTask");
let closeall = document.getElementById("closeall");
let addNoteclose = document.getElementById("addNoteclose");
let closeTask = document.getElementById("closeTask");
let ViewAllTask = document.getElementById("ViewAllTask");
let addnote = document.getElementById("addNote");
let inputForm = document.getElementsByClassName("inputForm")[0];
let alltaskinner = document.getElementsByClassName("alltask-inner")[0];
let addnotediv = document.getElementsByClassName("addnotediv")[0];
let baner = document.getElementsByClassName("baner")[0];
let alltasks = document.getElementsByClassName("alltasks")[0];
let addNoteinner = document.getElementsByClassName("addNote-inner")[0];
let addnoteform = document.getElementById("addnoteform")
let arrayOfObject = [];

addtaskitems.addEventListener("submit", (event) => {
    event.preventDefault();
    addTaskinarray();
    // console.log(arrayOfObject);
});

addTask.addEventListener("click", (even) => {
    inputForm.classList.remove("deactive");
    baner.classList.add("deactive");
});
addnote.addEventListener("click", (ev) => {
    ev.preventDefault();
    addnotediv.classList.remove("deactive");
    baner.classList.add("deactive");


});

closeTask.addEventListener("click", () => {
    window.location.reload();
});

addNoteclose.addEventListener("click", () => {
    window.location.reload();
})

function addTaskinarray() {
    let taskTitle = document.getElementById("taskTitle");
    let taskBody = document.getElementById("taskBody");
    let date = document.getElementById("date");
    let select = document.getElementById("priority");

    let taskobj = {};

    taskobj["tital"] = taskTitle.value;
    taskobj["text"] = taskBody.value;
    taskobj["date"] = date.value;
    taskobj["priority"] = select.value;
    arrayOfObject.push(taskobj);

    let mainarr = JSON.stringify(arrayOfObject);
    localStorage.setItem("task", mainarr);
    let getdata = localStorage.getItem("task");
    let data = JSON.parse(getdata);
    console.log(data);
}

ViewAllTask.addEventListener("click", (events) => {
    alltasks.classList.remove("deactive")
    baner.classList.add("deactive");

    let getdata = localStorage.getItem("task");
    let data = JSON.parse(getdata);

    console.log(data);

    data.forEach((task) => {
        let cart = document.createElement("div");
        cart.setAttribute("class", "cart");
        cart.innerHTML = ` <h3> ${task.tital} </h3> <p> ${task.text} </p> <p> 
        ${task.date} </p> <p> ${task.priority} </p>
                        <button onclick="right(this)">✅</button>
                <button onclick="deletebtn(this)">🗑️</button>`;
        alltaskinner.appendChild(cart)
    });

});
closeall.addEventListener("click", () => {
    window.location.reload()
})

function deletebtn(cart) {
    console.log(cart.innerHTML);

    cart.parentElement.innerHTML = ""
}

function right(cart) {
    if (cart.parentElement.style.textDecoration != "line-through") {
        cart.parentElement.style.textDecoration = "line-through"
    } else {
        cart.parentElement.style.textDecoration = 'none';
    }


}

addnoteform.addEventListener("click", (ev) => {
    ev.preventDefault()
    ev.stopPropagation()
    let addnoteval = document.getElementById("addnoteval");

    let para = document.createElement("div");
    para.setAttribute("class", "listitem")
    para.innerHTML = ` <p>${addnoteval.value}</p>
    <button onclick="">❌</button>
    `
    addNoteinner.appendChild(para)
    addnoteval.value = ""
})