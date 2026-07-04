import { createProductService, getProductByIdService, getProductsByFilters, updateProductService, deleteProductService } from '../services/products.service.js';

export const getProductById = async (req, res) => {
  try {
    const id = req.params.id;
    if (!id) {
      return res.status(400).json({ message: 'ID del producto es requerido' });
    }

    const product = await getProductByIdService(id);
    if (product) {
      return res.status(200).json(product);
    }

    return res.status(404).json({ message: 'Producto no encontrado' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Error al obtener el producto' });
  }
};

export const getAllProducts = async (req, res) => {
  try {
    const categoria = req.query.categoria;
    const precioQuery = req.query.precio;
    const products = await getProductsByFilters({ categoria, precio: precioQuery });

    return res.status(200).json(products);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Error interno del servidor' });
  }
};

export const createProduct = async (req, res) => {
  try {
    const productData = req.body.producto || req.body;

    if (!productData || Object.keys(productData).length === 0) {
      return res.status(400).json({ message: 'Información del producto es requerida' });
    }

    const id = await createProductService(productData);
    const newProduct = { id, ...productData };

    return res.status(201).json(newProduct);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Error al crear el producto' });
  }
};

export const updateProduct = async (req, res) => {
  try {
    const id = req.params.id;
    const data = req.body.producto || req.body;

    if (!id) {
      return res.status(400).json({ message: 'ID del producto es requerido' });
    }

    await updateProductService(id, data);
    return res.status(200).json({ message: 'Producto actualizado correctamente' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Error al actualizar el producto' });
  }
};

export const deleteProduct = async (req, res) => {
  try {
    const id = req.params.id;

    if (!id) {
      return res.status(400).json({ message: 'ID del producto es requerido' });
    }

    await deleteProductService(id);
    return res.status(200).json({ message: 'Producto eliminado' });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Error al eliminar el producto' });
  }
};
