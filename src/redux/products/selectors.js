export const selectProducts = (state) => state.products.products;
export const selectCategories = (state) => state.products.categories;
export const selectProductsLoading = (state) => state.products.isLoading;
export const selectProductsError = (state) => state.products.isError;
export const selectPagination = (state) => state.products.pagination;
