import React from "react";
import HeaderSearchBox from "../HeaderSearchBox";
import Icons from "../Icons";

function SearchBox() {
  return (
    <HeaderSearchBox
      placeholder="Search camel, participants etc..."
      prefix={<Icons.SearchNormal />}
    />
  );
}

export default SearchBox;
