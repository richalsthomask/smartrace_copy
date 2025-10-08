import { Layout } from "antd";
import TopMenuLayout from "../TopMenuLayout";
import SideMenuLayout from "../SideMenuLayout";
import React, { useEffect, useState } from "react";
import CustomPopNotification from "../CustomPopupNotification";
import useLoggedInUserDetails from "../../hooks/useLoggedInUserDetails";
import { useRouter } from "next/router";
import ContentHeader from "../ContentHeader";

function MainLayout({ children }: { children: React.ReactNode }) {
  const { menuLayout } = useLoggedInUserDetails();
  const router = useRouter();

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

  useEffect(() => {
    if (router.isReady) {
      if (router.query.langSwitch === "YES") {
        router.replace({
          pathname: router.pathname,
          query: { ...router.query, langSwitch: "NO" },
        });
        router.reload();
      }
    }
  }, [router]);

  return (
    <Layout style={{ minHeight: "100vh", minWidth: "600px" }}>
      <CustomPopNotification />
      <TopMenuLayout children={children} />
      {/* {renderMenuLayout} */}
    </Layout>
  );
}

export default MainLayout;
