function save(){
    const nameInput=document.getElementById("name");
    const ageInput=document.getElementById("age");

    const user={
        name:nameInput.value,
        age:ageInput.value
    }

    const output=document.getElementById("output");
    output.innerHTML="Name: " + user.name + ", Age: " +user.age;
}