import { Layout } from "antd";
import TopMenuLayout from "../TopMenuLayout";
import SideMenuLayout from "../SideMenuLayout";
import React, { useEffect, useState } from "react";
import CustomPopNotification from "../CustomPopupNotification";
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

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <CustomPopNotification />
      {renderMenuLayout}
    </Layout>
  );
}

export default MainLayout;
