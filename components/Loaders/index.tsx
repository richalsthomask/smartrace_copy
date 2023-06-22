import { Skeleton } from "antd";
import { TableSkeletonStyled } from "./style";

export const TableLoader = () => (
  <TableSkeletonStyled>
    <Skeleton active paragraph />
    <Skeleton active paragraph />
    <Skeleton active paragraph />
    <Skeleton active paragraph />
  </TableSkeletonStyled>
);
