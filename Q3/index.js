let tb=document.getElementById("students");
let tb1=document.getElementById("sortedstudents")
const students = [
    { id: 1, name: "Alice Johnson", score: 85 },
    { id: 2, name: "Bob Smith", score: 92 },
    { id: 3, name: "Charlie Brown", score: 78 },
    { id: 4, name: "David Wilson", score: 96 },
    { id: 5, name: "Emma Davis", score: 88 },
    { id: 6, name: "Frank Miller", score: 72 },
    
];
tb.style.border="1px solid black"
function display(v){
    for(let elem of students)
    {
        let tr=document.createElement("tr")
        let td=document.createElement("td")
        let td1=document.createElement("td")
        td.style.border="1px solid black"
        td1.style.border="1px solid black"
        td.textContent=elem.name;
        td1.textContent=elem.score
        tr.append(td,td1)
        v.appendChild(tr)
    }
}
display(tb)

function sorted(){
    students.sort((a,b)=>b.score-a.score)
    display(tb1)
}
let search=document.getElementById("search")
search.addEventListener("input",fillter)

function fillter() {
    let searchval = search.value.toLowerCase();

    const Filtered = students.filter(student => {
        return student.name.toLowerCase().includes(searchval);
    });

    tb.innerHTML = "";

    for (let elem of Filtered) {
        let tr = document.createElement("tr");
        let td = document.createElement("td");
        let td1 = document.createElement("td");

        td.style.border = "1px solid black";
        td1.style.border = "1px solid black";

        td.textContent = elem.name;
        td1.textContent = elem.score;

        tr.append(td, td1);
        tb.appendChild(tr);
    }
}
