let db = JSON.parse(localStorage.getItem("physics")) || {};

let currentClass="";
let currentList="";
let students=[];



function selectClass(){

currentClass=
document.getElementById("classSelect").value;


listOption.style.display="block";


loadLists();

}




function loadLists(){


let save=document.getElementById("savedLists");

save.innerHTML="";


if(db[currentClass]){


for(let x in db[currentClass]){


let op=document.createElement("option");

op.value=x;
op.text=x;


save.appendChild(op);


}

}


}




function listChange(){


let v=listOption.value;


if(v=="new"){

newBox.style.display="block";
savedBox.style.display="none";


}

else{

newBox.style.display="none";

}


}




function createList(){


let name=listName.value;


if(!db[currentClass])
db[currentClass]={};



db[currentClass][name]=[];



localStorage.setItem(
"physics",
JSON.stringify(db)
);



currentList=name;


openTest();


}




function openSaved(){


currentList=
savedLists.value;


openTest();


}




function openTest(){


testBox.style.display="block";


currentTitle.innerHTML=
currentClass+" - "+currentList;



students=[];

render();


}




function newTest(){

testFields.style.display="block";

}




function addStudent(){


let name=
prompt("Student Name");


if(name){


students.push({

name:name,
marks:"A"

});


render();


}

}




function render(){


let box=document.getElementById("students");

box.innerHTML="";



students.forEach((s,i)=>{


box.innerHTML+=`

<tr>

<td>${i+1}</td>


<td>

<input value="${s.name}"

onchange="students[${i}].name=this.value">

</td>



<td>

<input value="${s.marks}"

onfocus="if(this.value=='A')this.value=''"

onchange="students[${i}].marks=this.value||'A'">


</td>



<td>

<button class="delete"

onclick="students.splice(${i},1);render()">

X

</button>


</td>


</tr>


`;



});


}





function saveTest(){


db[currentClass][currentList].push({

date:newDate.value,

total:newTotal.value,

students:students


});


localStorage.setItem(

"physics",

JSON.stringify(db)

);


alert("Saved");


}




function downloadPNG(){


html2canvas(document.getElementById("result"))

.then(canvas=>{


let a=document.createElement("a");

a.download="Physics_Result.png";

a.href=canvas.toDataURL();

a.click();


});


}