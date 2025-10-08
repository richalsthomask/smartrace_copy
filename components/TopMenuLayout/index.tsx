import Image from "next/image";
import { Layout, Menu } from "antd";
import React, { Fragment, useEffect, useRef, useState } from "react";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";
import ProfileSection from "../ProfileSection";
import NotificationIcon from "../NotificationIcon";
import { RightBlock, TopMenuStyled } from "./style";
import useMenu from "../../hooks/useMenu";
import { getOpenKeys } from "../../lib/utils";
import { Url } from "next/dist/shared/lib/router/router";
import Icons from "../Icons";
import Link from "next/link";

const { Header, Content, Footer } = Layout;

function TopMenuLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { t } = useTranslation();

  return (
    <Fragment>
      <Layout className="layout">
        <Header
          style={{
            background: "#fff",
            height: 76,
            display: "flex",
            alignItems: "center",
            width: "100%",
            minWidth: "600px",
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
          <TopMenu />
          <RightBlock style={{ width: "180px" }}>
            {/* <NotificationIcon /> */}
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

const TopMenu = () => {
  const router = useRouter();
  const { menus } = useMenu();
  const menuRef = useRef<any>(null);
  const [menuWidth, setMenuWidth] = useState(window.innerWidth - 400);

  const handleMenuClick = (e: { key: Url }) => {
    if (router.pathname === e.key) {
      router.reload();
    } else {
      router.push(e.key);
    }
  };

  useEffect(() => {
    const handleResize = () => {
      setMenuWidth(window.innerWidth - 400);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <TopMenuStyled ref={menuRef} style={{ width: menuWidth + "px" }}>
      <Menu
        theme="light"
        mode="horizontal"
        defaultSelectedKeys={["Dashboard"]}
        selectedKeys={[router.pathname]}
        className="custom-topbar-menu"
        items={menus?.map(
          (val: {
            key: string;
            label: string;
            children: { key: string; label: string }[];
          }) => ({
            ...val,
            label: val.children ? (
              val.label
            ) : (
              <Link href={val.key}>{val.label}</Link>
            ),
            children: val.children
              ? val.children.map((child) => ({
                  ...child,
                  label: <Link href={child.key}>{child.label}</Link>,
                }))
              : undefined,
          })
        )}
        // onClick={handleMenuClick}
        overflowedIndicator={<Icons.AppsMore />}
        // defaultOpenKeys={getOpenKeys(router.pathname)}
      />
    </TopMenuStyled>
  );
};
