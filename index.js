const btn = document.getElementById("btn1");
const ul = document.getElementById("ul");
let list = [];
let input = document.getElementById("input")


function createDiv() {
  
    let input1 = input.value;

    list.push(input1);

    ul.innerHTML = "";

    list.forEach((value, key) => {
        let li = document.createElement("li");

        li.innerHTML = `
            ${value}
            <input type="checkbox">
            <button onclick="deleteLiTag(event,${key})">delete</button>
        `;

        ul.appendChild(li);
    });

    input.value = "";
}


function deleteLiTag(event, key) {
    list.splice(key, 1);
    event.target.parentElement.remove();
}

