import React, { useState } from "react";
import Tab from "../../../components/CustomTab";
import Card from "../../../components/CustomCard";
import { ContentContainer } from "./style";
import { useTranslation } from "react-i18next";
import { TabTitle } from "../../Titles";
import SmartRaceConfiguration from "./SmartRaceConfiguration";
import MobileConfiguration from "./MobileConfiguration";

function ManageConfigurations() {
  const { t } = useTranslation();

  const [activeTabKey, setActiveTabKey] = useState<number>(1);

  const onChange = (key: number) => {
    setActiveTabKey(key);
  };

  return (
    <ContentContainer>
      <Tab
        defaultActiveKey="1"
        onChange={onChange}
        type="card"
        tabPosition="left"
        items={[
          {
            key: 1,
            label: (
              <TabTitle active={activeTabKey == 1}>
                {t(
                  "common:manage_configurations_left_tab_title_smart_race_configuration"
                )}
              </TabTitle>
            ),
            children: <SmartRaceConfiguration />,
          },
          {
            key: 2,
            label: (
              <TabTitle active={activeTabKey == 2}>
                {t(
                  "common:manage_configurations_left_tab_title_mobile_configuration"
                )}
              </TabTitle>
            ),
            children: <MobileConfiguration />,
          },
          {
            key: 3,
            label: (
              <TabTitle active={activeTabKey == 3}>
                {t(
                  "common:manage_configurations_left_tab_title_cdts_configuration"
                )}
              </TabTitle>
            ),
            children: "Content 3",
          },
          {
            key: 4,
            label: (
              <TabTitle active={activeTabKey == 4}>
                {t(
                  "common:manage_configurations_left_tab_title_tablet_configuration"
                )}
              </TabTitle>
            ),
            children: "Content 4",
          },
          {
            key: 5,
            label: (
              <TabTitle active={activeTabKey == 5}>
                {t(
                  "common:manage_configurations_left_tab_title_smart_lab_configuration"
                )}
              </TabTitle>
            ),
            children: "Content 5",
          },
        ]}
      />
    </ContentContainer>
  );
}

export default ManageConfigurations;
