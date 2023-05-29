import Image from "next/image";
import { Layout, Menu } from "antd";
import React, { Fragment } from "react";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";
import ProfileSection from "../ProfileSection";
import NotificationIcon from "../NotificationIcon";
import { RightBlock, TopMenuStyled } from "./style";

const { Header, Content, Footer } = Layout;

function TopMenuLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { t } = useTranslation();

  return (
    <Fragment>
      <Layout className="layout">
        <Header
          style={{
            padding: "0 30px",
            background: "#fff",
            height: 76,
            display: "flex",
            alignItems: "center",
          }}
        >
          <div className="logo-vertical">
            <Image
              src={"/footer-logo 2.svg"}
              alt={"side-menu-logo"}
              width={151}
              height={34}
            />
          </div>
          <TopMenu />
          <RightBlock>
            <NotificationIcon />
            <ProfileSection />
          </RightBlock>
        </Header>
        <Content style={{ margin: "40px" }}>{children}</Content>
        <Footer style={{ textAlign: "center" }}>
          {t("common:copyright_text")}
        </Footer>
      </Layout>
    </Fragment>
  );
}

export default TopMenuLayout;

const TopMenu = () => (
  <TopMenuStyled>
    <Menu
      theme="light"
      mode="horizontal"
      defaultSelectedKeys={["1"]}
      items={[
        {
          key: 1,

          label: "Dashboard",
        },
        {
          key: 2,
          label: "Administrator",
        },
        {
          key: 3,
          label: "Camels",
        },
        {
          key: 4,
          label: "Participants",
        },
        {
          key: 5,
          label: "Races Management",
        },
      ]}
    />
  </TopMenuStyled>
);
