let h1 = document.querySelector("h1");
let btn = document.querySelector("btn");
let text = document.querySelector("#text"); //add, delete, list, quit
let form = document.querySelector("form");
let ul = document.querySelector("ul");




form.addEventListener("submit", function(event) {
    event.preventDefault();
    let li = document.createElement("li");
    li.innerHTML = text.value;
    del = document.createElement("button");
    del.innerText = "delete";
    li.append(del);
    ul.append(li);
    text.value = "";

});


ul.addEventListener("click", function(event) {
        if(event.target.nodeName == "BUTTON") {
            listItm = event.target.parentElement;
            listItm.remove();
        }
});