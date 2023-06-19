import React, { useState } from "react";
import ExtraContent from "./ExtraContent";
import { useTranslation } from "react-i18next";
import Card from "../../../components/CustomCard";
import CardTitle from "../../CustomCard/CardTitle";
import Table from "../../../components/CustomTable";
import { manageMobileUsersColumns } from "../../../lib/columns";

function ManageMobileUsers() {
  const { t } = useTranslation();

  const [currentPage, setCurrentPage] = useState(1);

  const handleTableChange = (pagination: any, filters: any, sorter: any) => {
    console.log("pagination", pagination, filters, sorter);
    setCurrentPage(pagination.current);
  };
  return (
    <Card
      title={
        <CardTitle
          title={t("common:manage_mobile_users_card_title")}
          subTitle={`${t("common:manage_mobile_users_card_sub_title")}`}
        />
      }
      extra={<ExtraContent />}
    >
      <Table
        columns={manageMobileUsersColumns(t)}
        onChange={handleTableChange}
        currentPage={currentPage}
        dataSource={[
          {
            username: "UAE–19800",
            participant_number: "19800",
            participant_name: "Roberts Roberts",
            nationality: "Uni Emirates Arab",
            email_address: "example@gmail.com",
            phone_number: "+971568568566",
          },
        ]}
        rowKey={(row: { id: any }) => row.id}
        scroll={{ x: 1200 }}
      />
    </Card>
  );
}

export default ManageMobileUsers;
