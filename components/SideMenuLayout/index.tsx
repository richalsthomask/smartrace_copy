import React, { Fragment, useState } from "react";
import Icons from "../Icons";
import Image from "next/image";
import SearchBox from "./SearchBox";
import { Layout, Menu } from "antd";
import { useTranslation } from "next-i18next";
import ProfileSection from "../ProfileSection";
import { RightBlock, SiderStyled } from "./style";
import NotificationIcon from "../NotificationIcon";

const { Header, Content, Footer, Sider } = Layout;

function SideMenuLayout({ children }: { children: React.ReactNode }) {
  const { t } = useTranslation();

  return (
    <Fragment>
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
        <Content style={{ margin: "24px 40px" }}>{children}</Content>
        <Footer style={{ textAlign: "center" }}>
          {t("common:copyright_text")}
        </Footer>
      </Layout>
    </Fragment>
  );
}

export default SideMenuLayout;

const SideMenu = () => {
  const [isMenuCollapsed, setisMenuCollapsed] = useState<boolean>(false);

  return (
    <SiderStyled collapsed={isMenuCollapsed}>
      <Sider
        collapsible
        theme="light"
        breakpoint="xl"
        collapsedWidth="80"
        onCollapse={(collapsed) => {
          console.log("collapsed", collapsed);
          if (collapsed) setisMenuCollapsed(true);
          else setisMenuCollapsed(false);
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
