import React from "react";
import { Modal } from "antd";
import Icons from "../Icons";

function CustomModal({
  children,
  ...props
}: {
  [x: string]: any;
  children: React.ReactNode;
}) {
  return (
    <Modal {...props} closeIcon={<Icons.CloseCircle {...props} />}>
      {children}
    </Modal>
  );
}

export default CustomModal;
