import React from "react";
import Icons from "../Icons";
import Link from "next/link";
import { useRouter } from "next/router";
import { useTranslation } from "next-i18next";
import { Avatar, Dropdown, Menu, MenuProps, Space } from "antd";
import useLoggedInUserDetails from "../../hooks/useLoggedInUserDetails";
import {
  NameSectionStyled,
  NameStyled,
  ProfileSectionStyled,
  SubNameStyled,
} from "./style";

function ProfileSection() {
  const router = useRouter();
  const { t } = useTranslation();

  const { locales, locale: activeLocale } = router;

  const { menuLayout, adminDetails } = useLoggedInUserDetails();

  const otherLocales = locales?.filter(
    (locale) => locale !== activeLocale && locale !== "default"
  );

  const items: MenuProps["items"] = [
    {
      key: 1,
      label: (
        <Menu.Item
          onClick={() => {
            if (menuLayout === "side_menu") {
              sessionStorage.setItem("smart_race_web_menu_layout", "top_menu");
            } else {
              sessionStorage.setItem("smart_race_web_menu_layout", "side_menu");
            }
            router.reload();
          }}
          style={{
            fontFamily: "Inter",
          }}
        >
          <Space>
            {menuLayout === "side_menu" ? (
              <Icons.TopMenu />
            ) : (
              <Icons.SideMenu />
            )}
            {t("common:profile_dropdown_menu_label_layout_change")}
          </Space>
        </Menu.Item>
      ),
    },
    {
      key: 2,
      label: otherLocales?.map((locale) => {
        const { pathname, query, asPath } = router;
        return (
          <span key={"locale-" + locale}>
            <Link
              replace
              as={asPath}
              legacyBehavior
              locale={locale}
              prefetch={false}
              hrefLang={locale}
              href={{ pathname, query: { ...query, langSwitch: "YES" } }}
            >
              <a>
                <Menu.Item
                  style={{
                    fontFamily: "Inter",
                  }}
                >
                  {locale === "en" ? (
                    <Space>
                      <Icons.English />
                      English
                    </Space>
                  ) : locale === "ar" ? (
                    <Space>
                      <Icons.Arabic />
                      عربي
                    </Space>
                  ) : null}
                </Menu.Item>
              </a>
            </Link>
          </span>
        );
      }),
    },
    {
      key: 3,
      label: (
        <Menu.Item
          onClick={() => {
            sessionStorage.removeItem("smart_race_admin_access_token");
            sessionStorage.removeItem("smart_race_admin_roles");
            sessionStorage.removeItem("smart_race_admin_details");
            (window.location as any).href =
              activeLocale === "en" ? "/login" : "/ar/login";
          }}
          style={{
            fontFamily: "Inter",
          }}
        >
          <Space>
            <Icons.Logout />
            {t("common:profile_dropdown_menu_label_logout")}
          </Space>
        </Menu.Item>
      ),
    },
  ];

  return (
    <ProfileSectionStyled>
      <Dropdown menu={{ items }} placement="bottomRight">
        <Avatar shape="square" src={"https://i.stack.imgur.com/l60Hf.png"} />
      </Dropdown>
      <NameSectionStyled>
        <NameStyled>
          {adminDetails?.FirstName + " " + adminDetails?.LastName}
        </NameStyled>
        <SubNameStyled>
          {adminDetails?.Email || adminDetails?.Phone || adminDetails?.UserName}
        </SubNameStyled>
      </NameSectionStyled>
    </ProfileSectionStyled>
  );
}

export default ProfileSection;
