let products = [
    { id: 1, name: "Notebook Dell", price: 3500 },
    { id: 2, name: "Mouse Gamer", price: 150 },
    {id: 3, name: "Teclado Logi", price: 250}
];

const getAllProducts = () => products;

const getProductById = (id) =>
    products.find(p => p.id === id);

const createProduct = (data) => {
    const newProduct = {
        id: products.length + 1,
        ...data
    };
    products.push(newProduct);
    return newProduct;
};

const updateProduct = (id, data) => {
    const index = products.findIndex(p => p.id === id);
    if (index === -1) return null;

    products[index] = { ...products[index], ...data };
    return products[index];
};

const deleteProduct = (id) => {
    const index = products.findIndex(p => p.id === id);
    if (index === -1) return null;

    products.splice(index, 1);
    return true;
};

module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};