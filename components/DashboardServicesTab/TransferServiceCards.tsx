import React from "react";
import Icons from "../Icons";
import ServiceCard from "./ServiceCard";
import { ContentWrapper } from "./style";
import { colors } from "../../lib/constants";
import { useTranslation } from "react-i18next";

function TransferServiceCards() {
  const { t } = useTranslation();

  return (
    <ContentWrapper>
      <ServiceCard
        icon={<Icons.ClipboardTick />}
        border={true}
        title={"32.494"}
        subTitle={t(
          "common:dashboard_services_tab_card_label_pending_approval"
        )}
        bgColor={colors.MANGO}
      />
      <ServiceCard
        icon={<Icons.MoneyTime />}
        border={true}
        title={"12.318"}
        subTitle={t("common:dashboard_services_tab_card_label_pending_payment")}
        bgColor={colors.FROZENSALMON}
      />
      <ServiceCard
        icon={<Icons.MoneyTick />}
        border={true}
        title={"3.120"}
        subTitle={t("common:dashboard_services_tab_card_label_paid_payment")}
        bgColor={colors.SURFGREEN}
      />
      <ServiceCard
        icon={<Icons.CardRemove />}
        border={false}
        title={"1.238"}
        subTitle={t(
          "common:dashboard_services_tab_card_label_rejected_payment"
        )}
        bgColor={colors.SMASHINGPUMPKINS}
      />
    </ContentWrapper>
  );
}

export default TransferServiceCards;
