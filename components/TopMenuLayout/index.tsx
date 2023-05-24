import React from "react";
import Image from "next/image";
import { Layout, Menu } from "antd";
import { useRouter } from "next/router";
import { colors } from "../../lib/constants";
import { useTranslation } from "next-i18next";
import ProfileSection from "../ProfileSection";
import { ThemeProvider } from "styled-components";
import NotificationIcon from "../NotificationIcon";
import { RightBlock, TopMenuStyled } from "./style";

const { Header, Content, Footer } = Layout;

function TopMenuLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { t } = useTranslation();

  return (
    <ThemeProvider
      theme={{ colors: colors, dir: router.locale === "ar" ? "rtl" : "ltr" }}
    >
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
        <Content style={{ margin: "40px", border: "1px solid red" }}>
          {children}
        </Content>
        <Footer style={{ textAlign: "center" }}>
          {t("common:copyright_text")}
        </Footer>
      </Layout>
    </ThemeProvider>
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
