import React, { useEffect, useState } from "react";
import { Col, Row } from "antd";
import Buttons from "../Buttons";
import { useTranslation } from "react-i18next";
import {
  FormContainer,
  LeftBlock,
  LoginSectionStyled,
  RightBlock,
} from "./style";
import Image from "next/image";

function LoginSection() {
  const { t } = useTranslation();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    setIsReady(true);
  }, []);

  return (
    <LoginSectionStyled>
      <LeftBlock>
        <Image
          src="https://www.dubaicrc.ae/img/home/dcrc_banner.png"
          width={1300}
          height={90}
          alt={"dcrc-banner"}
        />
      </LeftBlock>
      <RightBlock>
        <FormContainer>
          <Row gutter={[16, 8]}>
            <Col span={24}>
              <Buttons.Button loading={false} fullWidth>
                {isReady ? t("form:login_btn_submit") : ""}
              </Buttons.Button>
            </Col>
          </Row>
        </FormContainer>
      </RightBlock>
    </LoginSectionStyled>
  );
}

export default LoginSection;
