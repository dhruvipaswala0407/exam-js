let $ = (id) => document.getElementById(id);
let productData = JSON.parse(localStorage.getItem('productDetails')) || [];
let container = $('product-container');

console.log(productData);

let addProductToList = (alldata) => {
  if (!container) return;

  let htmlContent = "";
  alldata.forEach((data) => {
    htmlContent += `
      <div class="card mx-5" style="width: 18rem;">
        <div class="img-box rounded-2 my-3 mx-1">
          <img src="${data.inputUrl}" class="card-img-top" alt="${data.inputName || 'Product'}">
        </div>
        <div class="card-body">
          <h5 class="card-title">${data.inputName}</h5>
          <p class="card-text">${data.inputPrice}</p>
          <a href="#" class="btn btn-danger">
            <i class="ri-delete-bin-line"></i> delete
          </a>
          <a href="#" class="btn btn-primary">
            <i class="ri-edit-circle-fill"></i> Edit
          </a>
        </div>
      </div>
    `;
  });

  container.innerHTML = htmlContent;
};

addProductToList(productData);

const renderProducts = (allData) => {
  if (!container) return;

  if (!allData.length) {
    container.innerHTML = '<p class="text-muted">No products found.</p>';
    return;
  }

  let htmlContent = '';
  allData.forEach((data) => {
    htmlContent += `
      <div class="card mx-2" style="width: 18rem;">
        <div class="img-box rounded-2 my-3 mx-1">
          <img src="${data.inputUrl}" class="card-img-top" alt="${data.inputName || 'Product'}">
        </div>
        <div class="card-body">
          <h5 class="card-title">${data.inputName}</h5>
          <p class="card-text">${data.inputPrice}</p>
          <a href="#" class="btn btn-danger delete-btn" data-id="${data.id}">
            <i class="ri-delete-bin-line"></i> Delete
          </a>
          <a href="#" class="btn btn-primary edit-btn" data-id="${data.id}">
            <i class="ri-edit-circle-fill"></i> Edit
          </a>
        </div>
      </div>
    `;
  });

  container.innerHTML = htmlContent;
};

const deleteProduct = (id) => {
  productData = productData.filter((item) => String(item.id) !== String(id));
  localStorage.setItem('productDetails', JSON.stringify(productData));
  renderProducts(productData);
};

const startEditProduct = (id) => {
  localStorage.setItem('editProductId', String(id));
  window.location.href = './page/add-card.html';
};

if (container) {
  container.addEventListener('click', (e) => {
    const deleteBtn = e.target.closest('.delete-btn');
    const editBtn = e.target.closest('.edit-btn');

    if (deleteBtn) {
      e.preventDefault();
      deleteProduct(deleteBtn.dataset.id);
    } else if (editBtn) {
      e.preventDefault();
      startEditProduct(editBtn.dataset.id);
    }
  });
}

renderProducts(productData);