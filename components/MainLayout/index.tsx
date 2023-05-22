import { Layout } from "antd";
import React from "react";
import SideMenuLayout from "../SideMenuLayout";
import TopMenuLayout from "../TopMenuLayout";
import useLoggedInUserDetails from "../../hooks/useLoggedInUserDetails";

function MainLayout({ children }: { children: React.ReactNode }) {
  const { menuLayout } = useLoggedInUserDetails();
  return (
    <Layout style={{ minHeight: "100vh" }}>
      {menuLayout === "side_menu" ? (
        <SideMenuLayout children={children} />
      ) : (
        <TopMenuLayout children={children} />
      )}
    </Layout>
  );
}

export default MainLayout;
