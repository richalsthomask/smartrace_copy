import React from "react";
import { Label, LabelWrap, Value, ValueWrap, Wrapper } from "./style";
import { Skeleton } from "antd";

function ReadOnlyTextField({ ...props }) {
  return (
    <Wrapper>
      <LabelWrap>
        <Label>{props.label}</Label>
      </LabelWrap>
      <ValueWrap>
        <Value>{props.value}</Value>
      </ValueWrap>
    </Wrapper>
  );
}

export default ReadOnlyTextField;
