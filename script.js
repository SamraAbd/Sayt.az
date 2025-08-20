const currency = document.getElementById('cureency')
const currencySelect = document.getElementById('currencySelect')
const selectedCurrency = document.getElementById('selectedCurrency')
const currencyMenu = document.getElementById('currencyMenu')
const azn = document.getElementById('azn')
const usd = document.getElementById('usd')
function changeCurrency(){
    currencyMenu.classList.toggle("hidden")
}
function chooseCurrency(arg){
    selectedCurrency.classList.value = " "
    selectedCurrency.classList.add(arg)
}
// function chooseFlag(arg){
//     flag.src=arg
//     flagMenu.classList.add('hidden')
// }
// let flags = false
//   function showBar() {
//     flags ? hiddenList.classList.add("translate-x-full") && hiddenList.classList.remove("translate-x-0"):
//             hiddenList.classList.remove("translate-x-full") && hiddenList.classList.add("translate-x-0")
//             flags = !flags
// }

const priceForAdditions = document.getElementById('priceForAdditions')
const priceForElectron = document.getElementById('priceForElectron')
const priceForSEO = document.getElementById('priceForSEO')
const statik = document.getElementById('statik')
const seo = document.getElementById('seo')
const ticaret = document.getElementById('ticaret')
const elaveler = document.getElementById('elaveler')
const dizayn = document.getElementById('dizayn')
const totalPrice = document.getElementById('totalPrice')
const priceForDesign = document.getElementById('priceForDesign')

const prices = []

let total = 0
function check(arg,id){
    let selectedItem = product[0].find(item => item.id == id)
    if (arg.checked) {
        total += selectedItem.price
    } else {
        total -= selectedItem.price
    }
    priceForAdditions.innerHTML = total
    elaveler.innerHTML = total + " ₼"
    totalPrices()
}

function checkElectron(arg,id){
    let selectedItem = product[2].find(item => item.id == id)
    if (arg.checked) {
        total += selectedItem.price
    } else {
        total -= selectedItem.price
    }
    priceForElectron.innerHTML = +total
    ticaret.innerHTML = priceForElectron.innerHTML + " ₼"
    totalPrices()
    
}
function calcSeo(arg,id){
    let selectedItem = product[1].find(item => item.id == id)
    if (arg.checked) {
        total += selectedItem.price
    } else {
        total -= selectedItem.price
    }
    priceForSEO.innerHTML = total
    seo.innerHTML = total + " ₼"
    totalPrices()
}

function calcPage(){
    const price = typeInp.value == 2 || typeInp.value == 3 ? pageInp.value * 100 * typeInp.value : pageInp.value * 100
    pagePrice.innerHTML =  price + " ₼" 
    pageCount.innerHTML = pageInp.value  + " " +  "sehife"
    statik.innerHTML =  price +  " ₼"
    totalPrices()
}

function calcDesign(){
    const price = designInp.value == 2 || designInp.value == 3 ? designInp.value *100 : '0'
    priceForDesign.innerHTML = price + " ₼"
    dizayn.innerHTML = price + " ₼" 
    totalPrices()
}

function totalPrices(){
    const priceElements = [statik,elaveler ,seo , ticaret , dizayn]
    const total = priceElements.reduce((sum ,n) =>  sum += parseInt(n.textContent) ,0)
    totalPrice.innerHTML = "₼" + total
}

const dropdown = document.querySelector('.dropdown');
const veb = document.getElementById('veb');
let open = false

function openDropDown() {
    open = !open
    if (open) {
        dropdown.classList.remove('hidden');
    }
    else {
        dropdown.classList.add('hidden');
    }
}

const toggleButton = document.getElementById("toggleButton")
const flagMenu = document.getElementById("flagMenu")
const flag = document.getElementById('flag')

toggleButton.onclick=function(){
    flagMenu.classList.toggle('hidden')
}

function chooseFlag(arg){
    flag.src=arg
    flagMenu.classList.add('hidden')
}
// let flags = false
//   function showBar() {
//     flags ? hiddenList.classList.add("translate-x-full") && hiddenList.classList.remove("translate-x-0"):
//             hiddenList.classList.remove("translate-x-full") && hiddenList.classList.add("translate-x-0")
//             flags = !flags
//   }
