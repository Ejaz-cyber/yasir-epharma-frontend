import React from "react";
import imgAvatar from "../../../assets/images/avatar/avatar.png";
import { ColumnContent } from "./Customers.styled";
import { ContentUser } from "../../OrdersTable/OrderItem/OrderItem.styled";
import moment from "moment/moment";

const CustomerItem = ({ customer }) => {
  const { name, email, address, phone, createdAt, image } = customer;
  return (
    <>
      <tr>
        <ColumnContent>
          <ContentUser>
            <img src={image || imgAvatar} alt={name} width={24} height={24} />
            <p>{name}</p>
          </ContentUser>
        </ColumnContent>
        <ColumnContent>
          <p>{email}</p>
        </ColumnContent>
        <ColumnContent>
          <p>{address}</p>
        </ColumnContent>
        <ColumnContent>
          <p>{phone}</p>
        </ColumnContent>
        <ColumnContent>
          <p>{moment(createdAt).format("DD/MM/YYYY")}</p>
        </ColumnContent>
      </tr>
    </>
  );
};

export default CustomerItem;
