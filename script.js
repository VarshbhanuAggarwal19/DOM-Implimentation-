function greetUser()
{

    let username = document.getElementById("name").value;

    document.getElementById("heading").innerText =
    "Hello, " + username;

}


function changeColor(boxId,color)
{

    document.getElementById(boxId).style.backgroundColor = color;

}