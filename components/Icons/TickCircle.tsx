import Icon, {
  CustomIconComponentProps,
} from "@ant-design/icons/lib/components/Icon";
import { colors } from "../../lib/constants";

const TickCircleSvg = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M7.99967 15.1666C4.04634 15.1666 0.833008 11.9533 0.833008 7.99998C0.833008 4.04665 4.04634 0.833313 7.99967 0.833313C11.953 0.833313 15.1663 4.04665 15.1663 7.99998C15.1663 11.9533 11.953 15.1666 7.99967 15.1666ZM7.99967 1.83331C4.59967 1.83331 1.83301 4.59998 1.83301 7.99998C1.83301 11.4 4.59967 14.1666 7.99967 14.1666C11.3997 14.1666 14.1663 11.4 14.1663 7.99998C14.1663 4.59998 11.3997 1.83331 7.99967 1.83331Z"
      fill={colors.PESTERINGPESTO}
    />
    <path
      d="M7.05297 10.3867C6.91964 10.3867 6.79297 10.3333 6.69964 10.24L4.81297 8.35334C4.61964 8.16 4.61964 7.84 4.81297 7.64667C5.0063 7.45334 5.3263 7.45334 5.51964 7.64667L7.05297 9.18L10.4796 5.75334C10.673 5.56 10.993 5.56 11.1863 5.75334C11.3796 5.94667 11.3796 6.26667 11.1863 6.46L7.4063 10.24C7.31297 10.3333 7.1863 10.3867 7.05297 10.3867Z"
      fill={colors.PESTERINGPESTO}
    />
  </svg>
);

const TickCircleIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon component={TickCircleSvg} {...props} />
);

export default TickCircleIcon;
