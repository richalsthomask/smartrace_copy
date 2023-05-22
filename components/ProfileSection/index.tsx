import React from "react";
import {
  NameSectionStyled,
  NameStyled,
  ProfileSectionStyled,
  SubNameStyled,
} from "./style";
import { Avatar, Dropdown, Menu, MenuProps, Space } from "antd";
import Icons from "../Icons";
import { usePathname, useRouter } from "next/navigation";
import useLoggedInUserDetails from "../../hooks/useLoggedInUserDetails";

function ProfileSection() {
  const pathname = usePathname();
  const router = useRouter();

  const { menuLayout } = useLoggedInUserDetails();
  const items: MenuProps["items"] = [
    {
      key: 1,
      label: (
        <Menu.Item
          onClick={() => {
            if (menuLayout === "side_menu") {
              localStorage.setItem("smart_race_web_menu_layout", "top_menu");
            } else {
              localStorage.setItem("smart_race_web_menu_layout", "side_menu");
            }
            router.refresh();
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
            Change Layout
          </Space>
        </Menu.Item>
      ),
    },
    {
      key: 2,
      label: (
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://www.aliyun.com"
        >
          2nd menu item (disabled)
        </a>
      ),
    },
    {
      key: 3,
      label: (
        <a
          target="_blank"
          rel="noopener noreferrer"
          href="https://www.luohanacademy.com"
        >
          3rd menu item (disabled)
        </a>
      ),
      disabled: true,
    },
  ];

  return (
    <ProfileSectionStyled>
      <Dropdown menu={{ items }} placement="bottomRight">
        <Avatar shape="square" src={"https://i.stack.imgur.com/l60Hf.png"} />
      </Dropdown>
      <NameSectionStyled>
        <NameStyled>Shanof Moidutty</NameStyled>
        <SubNameStyled>Demo Account</SubNameStyled>
      </NameSectionStyled>
    </ProfileSectionStyled>
  );
}

export default ProfileSection;
