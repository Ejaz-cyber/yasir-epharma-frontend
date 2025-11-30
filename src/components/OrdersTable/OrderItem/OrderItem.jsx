// @ts-nocheck
import React from "react";
import imgAvatar from "../../../assets/images/avatar/avatar.png";
import { ColumnContent, ContentUser, OrderItemRow, StatusOrder } from "./OrderItem.styled";
import moment from "moment/moment";
import OrderStatusDropdown from "../../Common/OrderStatusDropdown";
import { useDispatch } from "react-redux";
import { updateOrderStatus } from "../../../redux/orders/operations";

const OrderItem = ({ order }) => {

  const dispatch = useDispatch();

  console.log(order);

    const handleChange = async (e) => {
    const newStatus = e.target.value;
   

    dispatch(updateOrderStatus({ orderId: order._id, status: newStatus }));

    
    // setLoading(false);
  };

  return (
    <>
      <tr>
        <ColumnContent>
          <ContentUser>
            <img src={order.photo || imgAvatar} alt={order.name} width={24} height={24} />
            <p>{order?.userInfo?.name}</p>
          </ContentUser>
        </ColumnContent>
        
        <ColumnContent>
          {order?.items?.map(item => (
           <OrderItemRow>
            <img src={item.product?.images[0].url} alt={item.product?.name} width={50} height={50} />
            <span>{item.product?.name}</span>
            <span>: {item?.quantity}</span>
            </OrderItemRow>
          )) }
          </ColumnContent>
        <ColumnContent>
          <address>{`${order.delivery.fullName}\n ${order.delivery.fullAddress}`} </address>
        </ColumnContent>
        
        <ColumnContent>
          <time>{moment(order.createdAt).format("DD/MM/YYYY hh:mm a")}</time>
        </ColumnContent>
        <ColumnContent>
          <span>Rs {order.priceBreakdown.total}</span>
        </ColumnContent>
        <ColumnContent>
          <OrderStatusDropdown currentStatus={order.status} handleChange={handleChange}  />
        </ColumnContent>
         <ColumnContent>
          <span>{order?.userInfo?.phone} {order?.userInfo?.email}</span>
        </ColumnContent>
      </tr>
    </>
  );
};

export default OrderItem;
