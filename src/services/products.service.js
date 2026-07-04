import { createDocument, deleteDocument, readDocument, readDocuments, updateDocument } from '../models/products.models.js';

export const createProductService = async (producto) => {
  return createDocument('productos', producto);
};

export const deleteProductService = async (id) => {
  return deleteDocument('productos', id);
};

export const updateProductService = async (id, data) => {
  return updateDocument('productos', id, data);
};

export const getProductByIdService = async (id) => {
  return readDocument('productos', id);
};

export const getProductsByFilters = async ({ categoria, precio }) => {
  if (categoria === undefined && precio === undefined) {
    return readDocuments('productos');
  }

  const products = await readDocuments('productos');

  return products.filter((product) => {
    let match = true;

    if (categoria !== undefined) {
      match = match && product.categoria === categoria;
    }

    if (precio !== undefined) {
      const parsedPrice = Number(precio);
      if (!Number.isNaN(parsedPrice)) {
        match = match && Number(product.precio) <= parsedPrice;
      }
    }

    return match;
  });
};
