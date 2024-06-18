import Icon, {
  CustomIconComponentProps,
} from "@ant-design/icons/lib/components/Icon";
import { colors } from "../../lib/constants";

const FaCaretRightSvg = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg">
    <path
      d="M8.33331 14.1667L12.5 10L8.33331 5.83333"
      stroke={colors.MELLOWEDGOLD}
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);

const FaCaretRightIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon component={FaCaretRightSvg} {...props} />
);

export default FaCaretRightIcon;
