import { colors } from "../../lib/constants";
import Icon, {
  CustomIconComponentProps,
} from "@ant-design/icons/lib/components/Icon";

const SignPostSvg = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12.6465 2.49992V4.83325C12.6465 5.47992 12.1265 5.99992 11.4799 5.99992H5.97325C5.71325 5.99992 5.45323 5.90658 5.24656 5.74658L3.78656 4.57992C3.20656 4.11325 3.20656 3.21992 3.78656 2.75326L5.24656 1.58659C5.45323 1.42659 5.71325 1.33325 5.97325 1.33325H11.4799C12.1265 1.33325 12.6465 1.85325 12.6465 2.49992Z"
      fill={colors.BLACKSWAN}
    />
    <path
      d="M12.2267 11.2467L10.7734 12.4133C10.5667 12.5733 10.3067 12.6667 10.04 12.6667H4.53337C3.8867 12.6667 3.3667 12.1467 3.3667 11.5V9.16667C3.3667 8.52 3.8867 8 4.53337 8H10.04C10.3067 8 10.5667 8.09334 10.7734 8.25334L12.2267 9.42C12.8134 9.88667 12.8134 10.78 12.2267 11.2467Z"
      fill={colors.BLACKSWAN}
    />
    <path opacity="0.4" d="M8.5 6H7.5V8H8.5V6Z" fill={colors.BLACKSWAN} />
    <path
      opacity="0.4"
      d="M10.5 14.6667C10.5 14.9401 10.2733 15.1667 10 15.1667H6C5.72667 15.1667 5.5 14.9401 5.5 14.6667C5.5 14.3934 5.72667 14.1667 6 14.1667H7.5V12.6667H8.5V14.1667H10C10.2733 14.1667 10.5 14.3934 10.5 14.6667Z"
      fill={colors.BLACKSWAN}
    />
  </svg>
);

const SignPostIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon component={SignPostSvg} {...props} />
);

export default SignPostIcon;
