import Image from "next/image";
import SearchBox from "./SearchBox";
import { Layout, Menu } from "antd";
import { useRouter } from "next/router";
import useMenu from "../../hooks/useMenu";
import { getOpenKeys } from "../../lib/utils";
import { useTranslation } from "next-i18next";
import ProfileSection from "../ProfileSection";
import { RightBlock, SiderStyled } from "./style";
import React, { Fragment, useState } from "react";
import NotificationIcon from "../NotificationIcon";
import { Url } from "next/dist/shared/lib/router/router";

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
          {/* <SearchBox /> */}
          <RightBlock>
            {/* <NotificationIcon /> */}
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
  const router = useRouter();

  const [isMenuCollapsed, setisMenuCollapsed] = useState<boolean>(false);

  const { menus } = useMenu();

  const handleMenuClick = (e: { key: Url }) => {
    if (router.pathname === e.key) {
      router.reload();
    } else {
      router.push(e.key);
    }
  };

  return (
    <SiderStyled collapsed={isMenuCollapsed}>
      <Sider
        collapsible
        theme="light"
        breakpoint="xl"
        collapsedWidth="80"
        onCollapse={(collapsed) => {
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
            priority
          />
        </div>
        <Menu
          theme="light"
          mode="inline"
          defaultSelectedKeys={["Dashboard"]}
          selectedKeys={[router.pathname]}
          className="custom-sidebar-menu"
          items={menus}
          onClick={handleMenuClick}
          defaultOpenKeys={getOpenKeys(router.pathname)}
        />
      </Sider>
    </SiderStyled>
  );
};
