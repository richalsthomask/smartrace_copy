import Image from "next/image";
import { RightBlock, SiderStyled } from "./style";
import React, { Fragment } from "react";
import { colors } from "@/lib/constants";
import { ThemeProvider } from "styled-components";
import Icons from "../Icons";
import { Locale } from "../../../i18n-config";
import { Breadcrumb, Layout, Menu, theme } from "antd";
import SearchBox from "./SearchBox";
import NotificationIcon from "../NotificationIcon";
import ProfileSection from "../ProfileSection";

const { Header, Content, Footer, Sider } = Layout;

function SideMenuLayout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider theme={{ colors: colors }}>
      <SideMenu />
      <Layout>
        <Header
          style={{
            padding: "0 30px",
            background: "#fff",
            height: 76,
            display: "flex",
            alignItems: "center",
          }}
        >
          <SearchBox />
          <RightBlock>
            <NotificationIcon />
            <ProfileSection />
          </RightBlock>
        </Header>
        <Content style={{ margin: "0 16px" }}>{children}</Content>
      </Layout>
    </ThemeProvider>
  );
}

export default SideMenuLayout;

const SideMenu = () => {
  return (
    <SiderStyled>
      <Sider
        collapsible
        theme="light"
        breakpoint="xl"
        collapsed={false}
        collapsedWidth="80"
        onCollapse={(value) => {}}
      >
        <div className="logo-vertical">
          <Image
            src={"/footer-logo 2.svg"}
            alt={"side-menu-logo"}
            width={151}
            height={34}
          />
        </div>
        <Menu
          theme="light"
          mode="inline"
          defaultSelectedKeys={["1"]}
          className="custom-sidebar-menu"
          items={[
            {
              key: 1,
              icon: <Icons.Element />,
              label: "Dashboard",
            },
            {
              key: 2,
              icon: <Icons.Building />,
              label: "Administrator",
            },
            {
              key: 3,
              icon: <Icons.SignPost />,
              label: "Camels",
            },
            {
              key: 4,
              icon: <Icons.TagUser />,
              label: "Participants",
            },
            {
              key: 5,
              icon: <Icons.Flag />,
              label: "Races Management",
            },
          ]}
        />
      </Sider>
    </SiderStyled>
  );
};
