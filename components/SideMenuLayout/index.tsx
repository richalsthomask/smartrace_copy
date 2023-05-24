import React from "react";
import Icons from "../Icons";
import Image from "next/image";
import SearchBox from "./SearchBox";
import { Layout, Menu } from "antd";
import { useRouter } from "next/router";
import { colors } from "../../lib/constants";
import { useTranslation } from "next-i18next";
import ProfileSection from "../ProfileSection";
import { ThemeProvider } from "styled-components";
import { RightBlock, SiderStyled } from "./style";
import NotificationIcon from "../NotificationIcon";

const { Header, Content, Footer, Sider } = Layout;

function SideMenuLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { t } = useTranslation();
  return (
    <ThemeProvider
      theme={{ colors: colors, dir: router.locale === "ar" ? "rtl" : "ltr" }}
    >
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
        <Content style={{ margin: "24px 40px", border: "1px solid red" }}>
          {children}
        </Content>
        <Footer style={{ textAlign: "center" }}>
          {t("common:copyright_text")}
        </Footer>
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
