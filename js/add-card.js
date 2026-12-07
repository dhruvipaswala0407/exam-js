
const $ = (id) => document.getElementById(id);
const formValidation = (inputName,inputPrice,inputUrl)=> {
    if (inputName.length <= 2) {
        $('inputName').classList.add('has-error');
        $('inputName').focus();
        return 0;
    } else {
        $('inputName').classList.remove('has-error');
    }
    if (inputPrice.length <=2 || isNaN(inputPrice)) {
        $('inputPrice').classList.add('has-error');
        $('inputPrice').focus();
        return 0;
    } else {
        $('inputPrice').classList.remove('has-error');
    }
    if (!inputUrl.includes('https://')) {
        $('inputUrl').classList.add('has-error');
        $('inputUrl').focus();
        return 0;
    } else {
        $('inputUrl').classList.remove('has-error');
    }
}
let productDataArry = JSON.parse(localStorage.getItem('productDetails')) || [] ;
const addproductForm = (e) => {
    e.preventDefault();
    const inputName = $('inputName').value.trim();
    const inputPrice = $('inputPrice').value.trim();
    const inputUrl = $('inputUrl').value.trim();
    const validation = formValidation(inputName,inputPrice,inputUrl);
    if(validation == 0){
        return;
    }
const dataObj = {
    id:Date.now(),
    inputName,
    inputPrice,
    inputUrl,
}
productDataArry.push(dataObj);
localStorage.setItem('productDetails', JSON.stringify(productDataArry));
$('product-form').reset();
window.location.href = '../home.html'
};

$('product-form').addEventListener('submit', addproductForm);