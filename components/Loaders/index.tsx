import { Col, Row, Skeleton } from "antd";
import { TableSkeletonStyled } from "./style";

export const TableLoader = ({ smallLoading }: { smallLoading?: boolean }) => (
  <TableSkeletonStyled>
    <Skeleton active paragraph />
    <Skeleton active paragraph />
    {!smallLoading && <Skeleton active paragraph />}
    {!smallLoading && <Skeleton active paragraph />}
  </TableSkeletonStyled>
);

export const FormLoader = () => (
  <Row
    gutter={[16, 16]}
    style={{
      width: "100%",
      marginLeft: "1%",
      marginRight: "1%",
      marginTop: "1%",
    }}
  >
    <Col span={12}>
      <Skeleton active />
    </Col>
    <Col span={12}>
      <Skeleton active />
    </Col>
    <Col span={12}>
      <Skeleton active />
    </Col>
    <Col span={12}>
      <Skeleton active />
    </Col>
    <Col span={12}>
      <Skeleton active />
    </Col>
    <Col span={12}>
      <Skeleton active />
    </Col>
    <Col span={12}>
      <Skeleton active />
    </Col>
    <Col span={12}>
      <Skeleton active />
    </Col>
    <Col span={12}>
      <Skeleton active />
    </Col>
    <Col span={12}>
      <Skeleton active />
    </Col>
  </Row>
);

export const CamelDetailsLoader = () => (
  <>
    <Skeleton active />
    <Skeleton active />
  </>
);

export const ParticipantDetailsLoader = () => (
  <>
    <Skeleton active />
    <Skeleton active />
  </>
);

export const FormLoaderTwo = () => (
  <Row
    gutter={[16, 16]}
    style={{
      width: "98%",
      marginLeft: "1%",
      marginRight: "1%",
      marginTop: "1%",
    }}
  >
    <Col span={24}>
      <Skeleton active />
    </Col>
    <Col span={24}>
      <Skeleton active />
    </Col>
    <Col span={24}>
      <Skeleton active />
    </Col>
    <Col span={24}>
      <Skeleton active />
    </Col>
  </Row>
);
