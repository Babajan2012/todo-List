const sun = document.getElementById("modeToggle");
const body = document.querySelector("body");
const myInput = document.getElementById("todoInput");
const myForm = document.getElementById("myForm");
const btnsub = document.getElementById("addBtn");
const ul = document.getElementById("todoList");
const deleteBTN = document.querySelector(".delete-btn");
const number = document.getElementById("remainingCount");
const filterItem = document.querySelectorAll("#p");
const all = document.querySelector(".hh");
const onItem = document.querySelector(".on");
const offItem = document.querySelector(".off");
const clearCompleted = document.getElementById("clearCompleted");

function main() {
  sun.addEventListener("click", () => {
    body.classList.toggle("dark");
    if (body.className == "dark") {
      sun.innerText = "☀️";
    } else {
      sun.innerText = "🌙";
    }
  });

  myInput.addEventListener("keypress", (e) => {
    if (e.key == "Enter") {
      e.preventDefault();
      btnsub.click();
    }
  });

  MaketodoElement(JSON.parse(localStorage.getItem("todos")));

  ul.addEventListener("dragover", (e) => {
    e.preventDefault();
    console.log(e.target);
    if (
      e.target.classList.contains("todo-item") &&
      !e.target.classList.contains("draging")
    ) {
      const drag = document.querySelector(".draging");
      const todoItem = [...document.querySelectorAll(".todo-item")];
      const currentpos = todoItem.indexOf(drag);
      const newpos = todoItem.indexOf(e.target);

      if (currentpos > newpos) {
        ul.insertBefore(drag, e.target);
      } else {
        ul.insertBefore(drag, e.target.nextSibling);
      }

      const pomothar = JSON.parse(localStorage.getItem("todos"));
      const kertop = pomothar.splice(currentpos, 1);
      pomothar.splice(newpos, 0, kertop[0]);
      localStorage.setItem("todos", JSON.stringify(pomothar));
    }
  });

  btnsub.addEventListener("click", () => {
    const item = myInput.value.trim();
    if (item) {
      myInput.value = "";
      const todos = !localStorage.getItem("todos")
        ? []
        : JSON.parse(localStorage.getItem("todos"));

      const currenttodo = {
        item: item,
        isCompleted: false,
      };

      todos.push(currenttodo);
      localStorage.setItem("todos", JSON.stringify(todos));

      MaketodoElement([currenttodo]);
      isComplete();
    }
  });

  filterItem.forEach((e) => {
    e.addEventListener("click", () => {
      document.querySelector(".active").classList.remove("active");
      e.classList.add("active");
    });
  });

  all.addEventListener("click", () => {
    var hernameh = [...document.querySelectorAll(".checked")];
    var hernameh1 = [...document.querySelectorAll(".present")];
    hernameh.forEach((e) => {
      e.classList.remove("d-none");
      hernameh1.forEach((e) => {
        e.classList.remove("d-none");
      });
    });
  });

  onItem.addEventListener("click", () => {
    var hernameh = [...document.querySelectorAll(".checked")];
    var hernameh1 = [...document.querySelectorAll(".present")];
    hernameh.forEach((e) => {
      e.classList.add("d-none");
      hernameh1.forEach((e) => {
        e.classList.remove("d-none");
      });
    });
  });

  offItem.addEventListener("click", () => {
    var hernameh = [...document.querySelectorAll(".checked")];
    var hernameh1 = [...document.querySelectorAll(".present")];
    hernameh.forEach((e) => {
      e.classList.remove("d-none");
      hernameh1.forEach((e) => {
        e.classList.add("d-none");
      });
    });
  });
}

function MaketodoElement(todoArrey) {
  if (!todoArrey) {
    return null;
  }

  todoArrey.forEach((todoObject) => {
    //create Element
    var Myli = document.createElement("li");
    var divLeft = document.createElement("div");
    var checkbox = document.createElement("input");
    var Myspan = document.createElement("span");
    var btnDelete = document.createElement("button");
    btnDelete.innerHTML = "✖";
    Myspan.textContent = todoObject.item;

    //append Child
    Myli.appendChild(divLeft);
    divLeft.appendChild(checkbox);
    divLeft.appendChild(Myspan);
    Myli.appendChild(btnDelete);

    //set Attribute

    Myli.setAttribute("class", "todo-item");
    Myli.setAttribute("draggable", "true");
    divLeft.setAttribute("class", "left");
    checkbox.setAttribute("type", "checkbox");
    checkbox.setAttribute("class", "check");
    Myspan.setAttribute("class", "label");
    btnDelete.setAttribute("class", "delete-btn");

    document.getElementById("todoList").appendChild(Myli);

    // add EventListener
    Myli.addEventListener("dragstart", () => {
      Myli.classList.add("draging");
    });

    Myli.addEventListener("dragend", () => {
      Myli.classList.remove("draging");
    });

    btnDelete.addEventListener("click", (e) => {
      const removedLi = e.target.parentElement;
      removedLi.classList.add("delete");
      const indexOfcurrent = [
        ...document.querySelectorAll(".todo-item"),
      ].indexOf(removedLi);
      const indexdown = indexOfcurrent;
      removetodo(indexdown);

      Myli.addEventListener("animationend", () => {
        Myli.remove();
        pp();
      });
    });

    checkbox.addEventListener("click", () => {
      const lilocal = checkbox.parentElement.parentElement;
      const checked = checkbox.checked;
      const local = [...document.querySelectorAll(".todo-item")].indexOf(
        lilocal,
      );

      isComplete(local, checked, lilocal);
    });

    if (todoObject.isCompleted) {
      Myli.classList.add("checked");
      checkbox.setAttribute("checked", "checked");
    }

    if (!todoObject.isCompleted) {
      Myli.classList.add("present");
    } else {
      Myli.classList.remove("present");
    }
    if (!todoObject.isCompleted) {
      var checkedItems = [...document.querySelectorAll(".present")].length;
      number.innerHTML = `${checkedItems} باقی  مانده`;
    }

    if (todoObject.isCompleted && Myli.remove) {
      var checkedItems = [...document.querySelectorAll(".present")].length;
      number.innerHTML = `${checkedItems} باقی  مانده`;
    }
  });
}
clearCompleted.addEventListener("click", () => {
  var khali = [];
  [...document.querySelectorAll(".checked")].forEach((e) => {
    khali.push([...document.querySelectorAll(".todo-item")].indexOf(e));
    e.classList.add("delete");
    e.addEventListener("animationend", () => {
      e.remove();
    });
  });

  removetodos(khali);
});
function removetodo(index) {
  const local = JSON.parse(localStorage.getItem("todos"));
  local.splice(index, 1);
  localStorage.setItem("todos", JSON.stringify(local));
}

function isComplete(index, isComplete, oo) {
  const local = JSON.parse(localStorage.getItem("todos"));
  console.log(local);
  console.log(index);

  local[index].isCompleted = isComplete;

  if (isComplete) {
    oo.classList.add("checked");
    oo.classList.remove("present");
  } else {
    oo.classList.remove("checked");
    oo.classList.add("present");
  }

  if (oo.classList) localStorage.setItem("todos", JSON.stringify(local));

  pp();
}

function pp() {
  var checkedItems = [...document.querySelectorAll(".present")].length;
  number.innerHTML = `${checkedItems} باقی  مانده`;
}

function removetodos(indexes) {
  var todos = JSON.parse(localStorage.getItem("todos"));
  todos = todos.filter((todo, index) => {
    return !indexes.includes(index);
  });
  localStorage.setItem("todos", JSON.stringify(todos));
}

window.addEventListener("load", main);
