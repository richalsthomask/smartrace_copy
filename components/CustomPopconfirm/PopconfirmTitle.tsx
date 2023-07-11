import React from "react";

function PopconfirmTitle({
  title,
  subTitle,
}: {
  title: string;
  subTitle: string;
}) {
  return (
    <div>
      <h4
        style={{
          fontSize: "16px",
          fontWeight: "800",
          color: "#001733",
          marginBottom: "-2px",
        }}
      >
        {title}
      </h4>
      <span
        style={{
          fontSize: "12px",
          fontWeight: "400",
          color: "#8F8F8F",
        }}
      >
        {subTitle}
      </span>
    </div>
  );
}

export default PopconfirmTitle;
