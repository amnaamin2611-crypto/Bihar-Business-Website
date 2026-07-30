function validateForm(){

let name=document.getElementById("name").value;

if(name==""){

alert("Please Enter Name");

return false;

}

alert("Form Submitted");

return true;

}

function showImage(img){

document.getElementById("preview").src=img;

}

fetch("products.json")

.then(response=>response.json())

.then(data=>{

let output="";

data.forEach(product=>{

output+=`<p>${product.name} - ₹${product.price}</p>`;

});

let box=document.getElementById("products");

if(box){

box.innerHTML=output;

}

});