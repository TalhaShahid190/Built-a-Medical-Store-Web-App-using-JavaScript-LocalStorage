


function all_data() {
    for (let index = 0; index < localStorage.length; index++) {
        let key = localStorage.key(index)
        let value = localStorage.getItem(key)
        console.log(key, value)
        let table = document.getElementById("table")
        let newrow = table.insertRow()
        let cell1 = newrow.insertCell(0)
        let cell2 = newrow.insertCell(1)
        cell1.innerHTML = key
        cell2.innerHTML = value
    }
}
function page_reloard() {
    location.reload();
}



// add button
let medince = document.getElementById("medince")
let amount = document.getElementById("amount")
let button_add = document.getElementById("button_add")
button_add.addEventListener("click", () => {

    localStorage.setItem(medince.value, amount.value)
})
button_add.addEventListener("click", page_reloard);




// search buton
let search_medince = document.getElementById("medince_search")
let button_sraech = document.getElementById("button_sraech")
button_sraech.addEventListener("click", () => {
    for (let index = 0; index < localStorage.length; index++) {
        let key = localStorage.key(index)
        let value = localStorage.getItem(key)
        if (key === search_medince.value) {
            console.log(key, value)
            let table = document.getElementById("table2")
            let newrow = table.insertRow()
            let cell1 = newrow.insertCell(0)
            let cell2 = newrow.insertCell(1)
            cell1.innerHTML = key
            cell2.innerHTML = value
        }
    }
})



// add item in table



window.addEventListener("load", all_data);
refresh_button.addEventListener("click", page_reloard)






// clear butoton
let clear = document.getElementById("clear")
clear.addEventListener("click", () => {
    if (confirm("are you sure clear all thing?")) {


        localStorage.clear()
    }
})
clear.addEventListener("click", page_reloard);

// store name set
let done = document.getElementById("done")
let keyname = localStorage.getItem("null")
let entername = document.getElementById("entername")
let s_name = document.getElementById("s_name")
done.addEventListener("click", () => {
    if (localStorage.length < 1) {


        if (entername.value == "") {
            let entername = prompt("enter any name of your store");
            localStorage.setItem(keyname, entername)
            let a = localStorage.getItem("null")
            s_name.innerText = a
        } else {
            localStorage.setItem(keyname, entername.value)
            let a = localStorage.getItem("null")
            s_name.innerText = a
        }
    } else {
        alert("you can't rename your Store, if you do then you should clear all data ")
    }
})
window.addEventListener("load", () => {

    let a = localStorage.getItem("null")
    s_name.innerText = a
})
done.addEventListener("click", page_reloard);

