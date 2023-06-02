import React from "react";
import Card from "../../components/CustomCard";
import { GraphContainer, Wrapper } from "./style";
import CardTitle from "../CustomCard/CardTitle";
import Graph from "./Graph";
import { useTranslation } from "react-i18next";

function CamelCancellationsGraph() {
  const { t } = useTranslation();

  return (
    <Wrapper>
      <Card
        title={
          <CardTitle
            title={t("common:dashboard_camel_cancellations_title")}
            subTitle={false}
          />
        }
      >
        <GraphContainer>
          <Graph />
        </GraphContainer>
      </Card>
    </Wrapper>
  );
}

export default CamelCancellationsGraph;
