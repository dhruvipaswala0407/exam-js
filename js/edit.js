//fetch url
let url = new URLSearchParams(window.location.search);
let data_id = Number(url.get("id"));

const $ = (id) => document.getElementById(id);
//fetch all recode
let productData = JSON.parse(localStorage.getItem("productDetails")) || [];


//fine index
let index = productData.findIndex((item) => {
  return item.id == data_id;
});
//  console.log(index);

$("inputName").value = productData[index].inputName;
$("inputPrice").value = productData[index].inputPrice;
$("inputUrl").value = productData[index].inputUrl;

//validation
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
//form select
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
    id: data_id,
    inputName : inputName.value,
    inputPrice : inputPrice.value,
    inputUrl:inputUrl.value,
}
productDataArry.push(dataObj);
localStorage.setItem('productDetails', JSON.stringify(productDataArry));
$('product-form').reset();
};
