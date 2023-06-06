import { Wrapper } from "./style";
import React, { useState } from "react";
import Card from "../../components/CustomCard";
import { useTranslation } from "react-i18next";
import CardTitle from "../CustomCard/CardTitle";
import Tab from "../../components/CustomTab";
import { TabTitle } from "../Titles";
import ContentTable from "./ContentTable";

function CardRenewalRequests() {
  const { t } = useTranslation();

  const [activeTabKey, setActiveTabKey] = useState<number>(1);
  const onChange = (key: number) => {
    console.log(key);
    setActiveTabKey(key);
  };

  return (
    <Wrapper>
      <Card
        title={
          <CardTitle
            title={t("common:dashboard_card_renewal_requests_title")}
            subTitle={false}
          />
        }
      >
        <Tab
          defaultActiveKey="1"
          onChange={onChange}
          items={[
            {
              key: 1,
              label: (
                <TabTitle active={activeTabKey == 1}>
                  {t(
                    "common:dashboard_card_renewal_requests_tab_title_pending"
                  )}
                </TabTitle>
              ),
              children: <ContentTable />,
            },
            {
              key: 2,
              label: (
                <TabTitle active={activeTabKey == 2}>
                  {t(
                    "common:dashboard_card_renewal_requests_tab_title_completed"
                  )}
                </TabTitle>
              ),
              children: <ContentTable />,
            },
          ]}
        />
      </Card>
    </Wrapper>
  );
}

export default CardRenewalRequests;
