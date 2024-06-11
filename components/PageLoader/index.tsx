import React from "react";
import Image from "next/image";
import { MainWrapper } from "./style";

function PageLoader() {
  return (
    <MainWrapper>
      <Image
        src={require("../../assets/images/pageloader-3.gif")}
        alt="loader"
      />
    </MainWrapper>
  );
}

export default PageLoader;
