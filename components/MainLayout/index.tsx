import { Layout } from "antd";
import React, { useEffect, useState } from "react";
import SideMenuLayout from "../SideMenuLayout";
import TopMenuLayout from "../TopMenuLayout";
import useLoggedInUserDetails from "../../hooks/useLoggedInUserDetails";

function MainLayout({ children }: { children: React.ReactNode }) {
  const { menuLayout } = useLoggedInUserDetails();
  const [renderMenuLayout, setRenderMenuLayout] = useState(<div></div>);

  useEffect(() => {
    setRenderMenuLayout(
      menuLayout === "side_menu" ? (
        <SideMenuLayout children={children} />
      ) : (
        <TopMenuLayout children={children} />
      )
    );
  }, []);

  return <Layout style={{ minHeight: "100vh" }}>{renderMenuLayout}</Layout>;
}

export default MainLayout;
