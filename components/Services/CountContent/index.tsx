import React from "react";
import { BoxItem, CountContentContainer, Label, Value } from "./style";
import _ from "lodash";

function CountContent({
  items,
  setSelectedTarsisStatusName,
  setTableLoading,
  selectedTarsisStatusName,
}: {
  items: [] | any;
  setSelectedTarsisStatusName: any;
  setTableLoading: any;
  selectedTarsisStatusName: string;
}) {
  return (
    <CountContentContainer>
      {_.map(items, (item) => (
        <BoxItem
          active={selectedTarsisStatusName === item.label}
          onClick={() => {
            console.log("item", item);
            setTableLoading(true);
            setSelectedTarsisStatusName(item.label);
          }}
        >
          <Value>{item?.count}</Value>
          <Label>{item?.label}</Label>
        </BoxItem>
      ))}
    </CountContentContainer>
  );
}

export default CountContent;
