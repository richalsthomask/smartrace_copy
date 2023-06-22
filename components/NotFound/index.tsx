import { Empty } from "antd";
import React from "react";

function NotFound({ description }: { description: string }) {
  return <Empty description={description} />;
}

export default NotFound;
