import { useSelector } from "react-redux";
import {
  selectOrders,
  selectIsLoading,
  selectIsError,
  selectPagination,
} from "../redux/orders/selectors";

export const useOrders = () => {
  const orders = useSelector(selectOrders);
  const isLoading = useSelector(selectIsLoading);
  const isError = useSelector(selectIsError);
  const pagination = useSelector(selectPagination);

  return {
    orders,
    isLoading,
    isError,
    pagination,
  };
};
