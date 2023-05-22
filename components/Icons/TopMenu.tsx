import { colors } from "../../lib/constants";
import Icon, {
  CustomIconComponentProps,
} from "@ant-design/icons/lib/components/Icon";

const TopMenuSvg = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M0 0.8C0 0.587827 0.0936505 0.384343 0.260349 0.234314C0.427048 0.0842846 0.653141 -2.38419e-07 0.888889 -2.38419e-07H15.1111C15.3469 -2.38419e-07 15.573 0.0842846 15.7397 0.234314C15.9064 0.384343 16 0.587827 16 0.8V4L0 4L0 0.8ZM16 5.6V15.2C16 15.4122 15.9064 15.6157 15.7397 15.7657C15.573 15.9157 15.3469 16 15.1111 16H0.888889C0.653141 16 0.427048 15.9157 0.260349 15.7657C0.0936505 15.6157 0 15.4122 0 15.2L0 5.6L16 5.6Z"
      fill={colors.BLACK}
    />
  </svg>
);

const TopMenuIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon component={TopMenuSvg} {...props} />
);

export default TopMenuIcon;
