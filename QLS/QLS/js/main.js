let currentProductId = null;

document.addEventListener('DOMContentLoaded', function () {
    fetchProducts();

    document.getElementById('btnAdd').addEventListener('click', addProduct);
    document.getElementById('btnUpdate').addEventListener('click', updateProduct);
});

// Lấy danh sách sản phẩm
function fetchProducts() {
    fetch('https://localhost:7209/api/products')
        .then(handleResponse)
        .then(data => displayProducts(data))
        .catch(error => console.error('Fetch error:', error));
}

// Xử lý response
function handleResponse(response) {
    if (!response.ok) {
        throw new Error('Network response was not ok');
    }

    if (response.status === 204) {
        return null;
    }

    return response.json();
}

// Hiển thị danh sách
function displayProducts(products) {
    const productList = document.getElementById('productList');

    productList.innerHTML = '';

    products.forEach(product => {
        productList.innerHTML += createProductRow(product);
    });
}

// Tạo dòng sản phẩm
function createProductRow(product) {
    return `
        <tr>
            <td>${product.id}</td>
            <td>${product.name}</td>
            <td>${product.price}</td>
            <td>${product.description}</td>
            <td>
                <button class="btn btn-primary btn-sm"
                    onclick="viewProduct(${product.id})">
                    View
                </button>

                <button class="btn btn-warning btn-sm"
                    onclick="editProduct(${product.id})">
                    Edit
                </button>

                <button class="btn btn-danger btn-sm"
                    onclick="deleteProduct(${product.id})">
                    Delete
                </button>
            </td>
        </tr>
    `;
}

// Thêm sản phẩm
function addProduct() {
    const productData = {
        name: document.getElementById('bookName').value,
        price: parseFloat(document.getElementById('price').value),
        description: document.getElementById('description').value
    };

    fetch('https://localhost:7209/api/products', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(productData)
    })
        .then(handleResponse)
        .then(data => {
            alert('Thêm sản phẩm thành công');

            clearForm();
            fetchProducts();
        })
        .catch(error => console.error('Error:', error));
}

// Lấy chi tiết sản phẩm
function viewProduct(id) {
    fetch(`https://localhost:7209/api/products/${id}`)
        .then(handleResponse)
        .then(product => {

            alert(
                `ID: ${product.id}\n` +
                `Tên: ${product.name}\n` +
                `Giá: ${product.price}\n` +
                `Mô tả: ${product.description}`
            );
        })
        .catch(error => console.error('Error:', error));
}

// Đổ dữ liệu lên form để sửa
function editProduct(id) {
    fetch(`https://localhost:7209/api/products/${id}`)
        .then(handleResponse)
        .then(product => {

            currentProductId = product.id;

            document.getElementById('bookName').value = product.name;
            document.getElementById('price').value = product.price;
            document.getElementById('description').value = product.description;
        })
        .catch(error => console.error('Error:', error));
}

// Cập nhật sản phẩm
function updateProduct() {

    if (currentProductId == null) {
        alert('Vui lòng chọn sản phẩm cần sửa');
        return;
    }

    const updatedProduct = {
        id: currentProductId,
        name: document.getElementById('bookName').value,
        price: parseFloat(document.getElementById('price').value),
        description: document.getElementById('description').value
    };

    fetch(`https://localhost:7209/api/products/${currentProductId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(updatedProduct)
    })
        .then(response => {

            if (response.status === 204) {

                alert('Cập nhật thành công');

                currentProductId = null;

                clearForm();
                fetchProducts();
            }
            else {
                alert('Cập nhật thất bại');
            }
        })
        .catch(error => console.error('Error:', error));
}

// Xóa sản phẩm
function deleteProduct(id) {

    if (!confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
        return;
    }

    fetch(`https://localhost:7209/api/products/${id}`, {
        method: 'DELETE'
    })
        .then(response => {

            if (response.status === 204) {
                alert('Xóa thành công');
                fetchProducts();
            }
        })
        .catch(error => console.error('Error:', error));
}

// Xóa dữ liệu form
function clearForm() {
    document.getElementById('bookName').value = '';
    document.getElementById('price').value = '';
    document.getElementById('description').value = '';
}

// Cho phép gọi từ HTML
window.viewProduct = viewProduct;
window.editProduct = editProduct;
window.deleteProduct = deleteProduct;