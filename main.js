let title = document.querySelector('.title');
let price = document.querySelector('.price');
let taxes = document.querySelector('.taxes');
let ads = document.querySelector('.ads');
let discount = document.querySelector('.discount');
let total = document.querySelector('.total');
let count = document.querySelector('.count');
let catogory = document.querySelector('.catogory');
let create = document.querySelector('.create');
let searchInput = document.querySelector('.searchInput');
let byTitle = document.querySelector('.byTitle');
let byCatogory = document.querySelector('.byCatogory');
let tbody = document.querySelector('tbody');
let deletAll = document.querySelector('.deletAll')

let mood = "create";
let temp;

let array = [];
if(localStorage.getItem("product")){
    array = JSON.parse(localStorage.product)
}



create.addEventListener("click" , () =>{
    storeToArray();
    storeToloacalstorge();
    showdataTobage(array);
    deletefrominputs();
})

deletAll.addEventListener("click" , () =>{
    deleteAll();
})

function storeToArray(){
    if(title.value != ""){
        let item ={
        title:title.value,
        price:price.value,
        taxes:taxes.value,
        ads:ads.value,
        discount:discount.value,
        total:total.innerHTML,
        count:count.value,
        catogory:catogory.value,
    }
    if(mood === 'create'){
        if(count.value > 1){
           for(let i = 0 ; i < count.value ; i++){
            array.push(item);
            }
        }else{
        array.push(item);
        }
    }else{
        array[temp] = item ;
        create.innerHTML = 'create';
        mood = 'create';
        count.style.display = "block";
    }
   }
}
function gettotal(){
    if(price.value != ""){
        let result = (+price.value + +taxes.value + +ads.value) - +discount.value ;
        total.innerHTML = result;
        total.style.background= 'rgb(99, 132, 99)';
    }
    else{
        total.innerHTML = "";
        total.style.background= 'red;';
    }
}
function deletefrominputs(){
    title.value = ""
    price.value = ""
    taxes.value = ""
    ads.value = ""
    discount.value = ""
    total.innerHTML = ""
    count.value = ""
    catogory.value = ""
}
function showdataTobage(items){
    gettotal();
    let table = "";
    for(let i = 0 ; i < items.length ; i++){
        table += `
            <tr>
                <td>${i+1}</td>
                <td>${items[i].title}</td>
                <td>${items[i].price}</td>
                <td>${items[i].taxes}</td>
                <td>${items[i].ads}</td>
                <td>${items[i].discount}</td>
                <td>${items[i].total}</td>
                <td>${items[i].catogory}</td>
                <td><button onclick= "updateData(${i})" class="update">update</button></td>
                <td><button onclick="Delete(${i})" class="delete">delete</button></td>
            </tr>
        `
    }
    tbody.innerHTML = table;
    if(array.length > 0){
deletAll.style.display = "block";
}else{
    deletAll.style.display = "none";
}
};




function storeToloacalstorge(){
    localStorage.setItem("product" , JSON.stringify(array));
}

showdataTobage(array);

function Delete(index){
    array.splice(index , 1);
    storeToloacalstorge();
    showdataTobage(array);
}

function deleteAll(){
    array.splice(0 , array.length);
    localStorage.clear();
    showdataTobage(array);
}

function updateData(i){
    title.value = array[i].title ;
    price.value = array[i].price ;
    ads.value = array[i].ads ;
    taxes.value = array[i].taxes ;
    discount.value = array[i].discount ;
    catogory.value = array[i].catogory ;
    gettotal();
    count.style.display = "none";
    create.innerHTML = 'update';
    mood = 'update';
    temp = i ;
    scroll({
        top:0,
        behavior:"smooth"
    })
}

let typemood = "title"
function typeSearch(id){
    
    if(id == "title"){
        typemood = "title";
        searchInput.placeholder = 'Search By Title';
    }
    else{
        typemood = "category";
        searchInput.placeholder = 'Search By category';
    }
    searchInput.focus();
    searchInput.value = "";
    showdataTobage(array);
}
function searchData(value){
    let table = "";
    for(let i = 0 ; i < array.length ; i++){
        if(typemood == 'title'){
            if(array[i].title.includes(value.toLowerCase())){
                   table += `
                    <tr>
                        <td>${i}</td>
                        <td>${array[i].title}</td>
                        <td>${array[i].price}</td>
                        <td>${array[i].taxes}</td>
                        <td>${array[i].ads}</td>
                        <td>${array[i].discount}</td>
                        <td>${array[i].total}</td>
                        <td>${array[i].catogory}</td>
                        <td><button onclick= "updateData(${i})" class="update">update</button></td>
                        <td><button onclick="Delete(${i})" class="delete">delete</button></td>
                    </tr>
                `
            }
    }else{
            if(array[i].catogory.includes(value.toLowerCase())){
                   table += `
                    <tr>
                    <tr>
                        <td>${i}</td>
                        <td>${array[i].title}</td>
                        <td>${array[i].price}</td>
                        <td>${array[i].taxes}</td>
                        <td>${array[i].ads}</td>
                        <td>${array[i].discount}</td>
                        <td>${array[i].total}</td>
                        <td>${array[i].catogory}</td>
                        <td><button onclick= "updateData(${i})" class="update">update</button></td>
                        <td><button onclick="Delete(${i})" class="delete">delete</button></td>
                    </tr>
                `
            }
    }
    }
    tbody.innerHTML = table;

}