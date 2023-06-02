import { Wrapper } from "./style";
import { TabTitle } from "../Titles";
import React, { useState } from "react";
import ContentList from "./ContentList";
import Tab from "../../components/CustomTab";
import Card from "../../components/CustomCard";
import { useTranslation } from "react-i18next";
import CardTitle from "../CustomCard/CardTitle";
import { TabLabel } from "../DashboardServicesTab/style";

function AppointmentTab() {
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
            title={t("common:dashboard_appointment_title")}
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
                <TabLabel>
                  <TabTitle active={activeTabKey == 1}>
                    {t("common:dashboard_appointment_tab_title_pending")}
                  </TabTitle>
                </TabLabel>
              ),
              children: <ContentList />,
            },
            {
              key: 2,
              label: (
                <TabLabel>
                  <TabTitle active={activeTabKey == 2}>
                    {t("common:dashboard_appointment_tab_title_completed")}
                  </TabTitle>
                </TabLabel>
              ),
              children: <ContentList />,
            },
          ]}
        />
      </Card>
    </Wrapper>
  );
}

export default AppointmentTab;
