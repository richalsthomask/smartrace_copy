import React from "react";
import { NotificationIconStyled } from "./style";
import Icons from "../Icons";

function NotificationIcon({ ...props }) {
  return (
    <NotificationIconStyled>
      <a {...props}>
        <Icons.NotificationBing />
      </a>
    </NotificationIconStyled>
  );
}

export default NotificationIcon;
