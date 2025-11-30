import React from "react";
import EllipsisText from "react-ellipsis-text";
import { useMediaQuery } from "react-responsive";
import { useDashboard } from "../../../hooks/useDashboard";
import { ColumnContent, NameColumnContent, Section, TH, Table } from "./RecentCustomers.styled";

const RecentCustomers = () => {
  const isTablet = useMediaQuery({minWidth: 768});
  const { recentCustomers } = useDashboard();

  return (
    <Section>
      <Table>
        <caption>Recent customers</caption>
        <thead>
          <tr>
            <TH>Name</TH>
            <TH>Contact</TH>
            <TH>Spent</TH>
          </tr>
        </thead>
        <tbody>
          {recentCustomers?.map((customer) => (
            <tr key={customer._id}>
              <ColumnContent>
                <NameColumnContent>
                  {customer.image && <img src={customer.image} alt={customer.name} width={24} height={24}/>}
                  {customer.name ? <p>{customer.name}</p> : "-"}

                </NameColumnContent>
              </ColumnContent>
              <ColumnContent>
              {customer.email ? <EllipsisText text={customer.email} length={isTablet ? 40 : 22}/> : customer.phone ? <EllipsisText text={customer.phone} length={isTablet ? 40 : 22}/> : "-"}
              </ColumnContent>
              {customer.spent && <ColumnContent>{customer.spent}</ColumnContent>}
            </tr>
          ))}
        </tbody>
      </Table>
    </Section>
  );
};

export default RecentCustomers;
