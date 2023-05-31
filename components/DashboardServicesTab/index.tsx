import React, { useState } from "react";
import Icons from "../Icons";
import { TabTitle } from "../Titles";
import Tab from "../../components/CustomTab";
import Card from "../../components/CustomCard";
import { useTranslation } from "react-i18next";
import { TabLabel, Wrapper } from "./style";
import TransferServiceCards from "./TransferServiceCards";
import ChippingServiceCards from "./ChippingServiceCards";

function DashboardServicesTab() {
  const { t } = useTranslation();

  const [activeTabKey, setActiveTabKey] = useState<number>(1);
  const onChange = (key: number) => {
    console.log(key);
    setActiveTabKey(key);
  };

  return (
    <Wrapper>
      <Card>
        <Tab
          defaultActiveKey="1"
          onChange={onChange}
          items={[
            {
              key: 1,
              label: (
                <TabLabel>
                  {activeTabKey == 1 ? (
                    <Icons.ArrowSwapActive />
                  ) : (
                    <Icons.ArrowSwap />
                  )}
                  <TabTitle active={activeTabKey == 1}>
                    {t("common:dashboard_services_tab_title_transfer_service")}
                  </TabTitle>
                </TabLabel>
              ),
              children: <TransferServiceCards />,
            },
            {
              key: 2,
              label: (
                <TabLabel>
                  {activeTabKey == 2 ? <Icons.CPUActive /> : <Icons.CPU />}
                  <TabTitle active={activeTabKey == 2}>
                    {t("common:dashboard_services_tab_title_chipping_service")}
                  </TabTitle>
                </TabLabel>
              ),
              children: <ChippingServiceCards />,
            },
          ]}
        />
      </Card>
    </Wrapper>
  );
}

export default DashboardServicesTab;
