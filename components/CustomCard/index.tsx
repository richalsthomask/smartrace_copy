import React from "react";
import { Card } from "antd";

function CustomCard({ children, ...props }: { children: React.ReactNode }) {
  return (
    <Card {...props} bodyStyle={{ padding: "20px 0" }}>
      {children}
    </Card>
  );
}

export default CustomCard;
