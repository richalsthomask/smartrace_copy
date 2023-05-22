import React from "react";
import { colors } from "../../lib/constants";
import { ThemeProvider } from "styled-components";
import { Layout, Menu } from "antd";
import Image from "next/image";
import { TopMenuStyled } from "./style";
import { RightBlock } from "../SideMenuLayout/style";
import NotificationIcon from "../NotificationIcon";
import ProfileSection from "../ProfileSection";
const { Header, Content, Footer } = Layout;

function TopMenuLayout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={{ colors: colors }}>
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
      className="custom-topbar-menu"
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
