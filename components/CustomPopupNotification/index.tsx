import "animate.css";
import * as _ from "lodash";
import React, { useEffect } from "react";
import { useTranslation } from "next-i18next";
import { ToastContent, cssTransition, toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { updateNotification } from "../../store/slices/toastNotificationSlice";

const slide = cssTransition({
  enter: "animate__animated animate__slideInRight",
  exit: "animate__animated animate__slideOutRight",
});

function CustomPopNotification() {
  const { t } = useTranslation();
  const dispatch = useDispatch();

  const { notifications } = useSelector(
    (state: any) => state.toastNotification
  );

  let pendingNotifications = _.filter(notifications, { displayed: false });

  useEffect(() => {
    if (pendingNotifications.length > 0) {
      pendingNotifications.map((notification: any) => {
        const toastType = notification.type as keyof typeof toast;
        const message: ToastContent = notification.message;
        (toast as any)[toastType](message, {
          position: "top-right",
          autoClose: false,
          // autoClose: notification.type == "error" ? 5000 : 5000,
          hideProgressBar: true,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          progress: undefined,
          transition: slide,
          theme: "colored",
        });
        dispatch(updateNotification(notification.id));
      });
    }
  }, [dispatch, t, pendingNotifications]);

  return <></>;
}

export default CustomPopNotification;
