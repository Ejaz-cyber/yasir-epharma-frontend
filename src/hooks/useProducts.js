import { useSelector } from "react-redux";
import {
  selectProducts,
  selectCategories,
  selectProductsError,
  selectProductsLoading,
  selectPagination,
} from "../redux/products/selectors";

export const useProducts = () => {
  const products = useSelector(selectProducts);
  const categories = useSelector(selectCategories);
  const productsLoading = useSelector(selectProductsLoading);
  const productsError = useSelector(selectProductsError);
  const pagination = useSelector(selectPagination);

  return {
    products,
    categories,
    isLoading: productsLoading,
    productsError,
    pagination,
  };
};
