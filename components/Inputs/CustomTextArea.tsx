import { Input } from "antd";
import React from "react";

const { TextArea } = Input;

function CustomTextArea({ ...props }) {
  return <TextArea {...props} />;
}

export default CustomTextArea;
