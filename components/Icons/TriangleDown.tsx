import Icon, {
  CustomIconComponentProps,
} from "@ant-design/icons/lib/components/Icon";
import { colors } from "../../lib/constants";

const TriangleDownSvg = () => (
  <svg
    width="16"
    height="8"
    viewBox="0 0 16 8"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M0.5 0.95L1.01625 0.25H15.0088L15.5 0.925L8.46625 7.75H7.4325L0.5 0.95Z"
      fill={colors.OBLIVION}
    />
  </svg>
);

const TriangleDownIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon component={TriangleDownSvg} {...props} />
);

export default TriangleDownIcon;
