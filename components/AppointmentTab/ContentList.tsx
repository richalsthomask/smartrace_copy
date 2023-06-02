import React from "react";
import { ContentWrapper } from "./style";
import ListItem from "./ListItem";

function ContentList() {
  return (
    <ContentWrapper>
      <ListItem bordered={true} />
      <ListItem bordered={true} />
      <ListItem bordered={false} />
    </ContentWrapper>
  );
}

export default ContentList;
