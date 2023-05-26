import Icon, {
  CustomIconComponentProps,
} from "@ant-design/icons/lib/components/Icon";
import { colors } from "../../lib/constants";

const ChevronRightSvg = () => (
  <svg
    width="7"
    height="11"
    viewBox="0 0 7 11"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M1 1L5.5 5.5L1 10" stroke={colors.BALIDEEP} />
  </svg>
);

const ChevronRightIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon component={ChevronRightSvg} {...props} />
);

export default ChevronRightIcon;
