
let input = document.querySelector("input");
let btn = document.querySelector("button")
let ul = document.querySelector("ul")

btn.addEventListener("click", function(){
    if(input.value ===""){
        alert("please add the task")
    }else{
        alert("task added")
    }
    let items = document.createElement("li")
    items.innerText = input.value;
    ul.append(items);
    let deleteBtn = document.createElement("button")
    deleteBtn.innerText = "Delete";
    items.append(deleteBtn);

    deleteBtn.addEventListener("click",function(){
        items.remove();

    })
    input.value= "";
    
})

