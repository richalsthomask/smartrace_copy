import Icon, {
  CustomIconComponentProps,
} from "@ant-design/icons/lib/components/Icon";
import { colors } from "../../lib/constants";

const CancelSvg = () => (
  <svg
    width="21"
    height="20"
    viewBox="0 0 21 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M10.5 1.875C5.796 1.875 1.96875 5.52 1.96875 10C1.96875 14.48 5.796 18.125 10.5 18.125C15.204 18.125 19.0312 14.48 19.0312 10C19.0312 5.52 15.204 1.875 10.5 1.875ZM10.5 3.125C14.4946 3.125 17.7188 6.19563 17.7188 10C17.7188 13.8044 14.4946 16.875 10.5 16.875C6.50541 16.875 3.28125 13.8044 3.28125 10C3.28125 6.19563 6.50541 3.125 10.5 3.125ZM8.01938 6.7375L7.07437 7.6375L9.55763 10L7.07569 12.3625L8.02069 13.2625L10.5 10.8981L12.9806 13.2606L13.9256 12.3625L11.443 10L13.9237 7.6375L12.9806 6.7375L10.5 9.1025L8.01938 6.73875V6.7375Z"
      fill={colors.DEEPRESERVOIR}
    />
  </svg>
);

const CancelIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon component={CancelSvg} {...props} />
);

export default CancelIcon;
