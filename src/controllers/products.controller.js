const productsService = require("../services/products.service");

const getAllProducts = (req, res) => {
    const products = productsService.getAllProducts(req.query);

    res.json({
        total: products.length,
        data: products
    });
};

const getProductById = (req, res) => {
    const product = productsService.getProductById(Number(req.params.id));

    if (!product) {
        return res.status(404).json({ error: "Produto não encontrado" });
    }

    res.json(product);
};

const createProduct = (req, res) => {
    const newProduct = productsService.createProduct(req.body);

    res.status(201).json(newProduct);
};

const updateProduct = (req, res) => {
    const updated = productsService.updateProduct(Number(req.params.id), req.body);

    if (!updated) {
        return res.status(404).json({ error: "Produto não encontrado" });
    }

    res.json(updated);
};

const deleteProduct = (req, res) => {
    const deleted = productsService.deleteProduct(Number(req.params.id));

    if (!deleted) {
        return res.status(404).json({ error: "Produto não encontrado" });
    }

    res.json({ message: "Removido" });
};

module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};