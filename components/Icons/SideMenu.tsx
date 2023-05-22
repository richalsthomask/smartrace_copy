import { colors } from "../../lib/constants";
import Icon, {
  CustomIconComponentProps,
} from "@ant-design/icons/lib/components/Icon";

const SideMenuSvg = () => (
  <svg
    width="17"
    height="16"
    viewBox="0 0 17 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M15.7 0C15.9122 0 16.1157 0.0936503 16.2657 0.260349C16.4157 0.427048 16.5 0.653141 16.5 0.888889V4.44444H0.5V0.888889C0.5 0.653141 0.584285 0.427048 0.734315 0.260349C0.884344 0.0936503 1.08783 0 1.3 0H15.7Z"
      fill={colors.BLACK}
    />
    <path
      d="M16.5 6.22222V15.1111C16.5 15.3469 16.4157 15.573 16.2657 15.7397C16.1157 15.9064 15.9122 16 15.7 16H6.1V6.22222H16.5Z"
      fill={colors.BLACK}
    />
    <path
      d="M4.5 6.22222V16H1.3C1.08783 16 0.884344 15.9064 0.734315 15.7397C0.584285 15.573 0.5 15.3469 0.5 15.1111V6.22222H4.5Z"
      fill={colors.BLACK}
    />
  </svg>
);

const SideMenuIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon component={SideMenuSvg} {...props} />
);

export default SideMenuIcon;
