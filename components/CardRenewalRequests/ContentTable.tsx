import React from "react";
import Icons from "../Icons";
import Inputs from "../Inputs";
import { useTranslation } from "react-i18next";
import Table from "../../components/CustomTable";
import { cardRenewalRequestsColumns } from "../../lib/columns";
import { ContentSearchBoxWrapper, ContentWrapper } from "./style";

function ContentTable() {
  const { t } = useTranslation();

  return (
    <ContentWrapper>
      <ContentSearchBoxWrapper>
        <Inputs.Input
          placeholder={t(
            "common:dashboard_card_renewal_requests_placeholder_content_search"
          )}
          prefix={<Icons.SearchNormal />}
        />
      </ContentSearchBoxWrapper>
      <Table
        columns={cardRenewalRequestsColumns(t)}
        dataSource={[
          {
            date: "05-06-2023",
            owner_name: "Owner name will be here",
            camel_name: "Camel name will be here",
            chipping_number: "120978EG",
          },
          {
            date: "05-06-2023",
            owner_name: "Owner name will be here",
            camel_name: "Camel name will be here",
            chipping_number: "120978EG",
          },
          {
            date: "05-06-2023",
            owner_name: "Owner name will be here",
            camel_name: "Camel name will be here",
            chipping_number: "120978EG",
          },
          {
            date: "05-06-2023",
            owner_name: "Owner name will be here",
            camel_name: "Camel name will be here",
            chipping_number: "120978EG",
          },
          {
            date: "05-06-2023",
            owner_name: "Owner name will be here",
            camel_name: "Camel name will be here",
            chipping_number: "120978EG",
          },
          {
            date: "05-06-2023",
            owner_name: "Owner name will be here",
            camel_name: "Camel name will be here",
            chipping_number: "120978EG",
          },
          {
            date: "05-06-2023",
            owner_name: "Owner name will be here",
            camel_name: "Camel name will be here",
            chipping_number: "120978EG",
          },
        ]}
        rowKey={(row: { id: any }) => row.id}
        pagination={false}
        scroll={{ x: 400 }}
      />
    </ContentWrapper>
  );
}

export default ContentTable;
