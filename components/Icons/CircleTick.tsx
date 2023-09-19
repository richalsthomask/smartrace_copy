import Icon, {
  CustomIconComponentProps,
} from "@ant-design/icons/lib/components/Icon";
import { colors } from "../../lib/constants";

const CircleTickSvg = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M21.375 13.125C20.625 16.875 17.7975 20.406 13.83 21.195C11.895 21.5804 9.88769 21.3454 8.09398 20.5236C6.30026 19.7018 4.81155 18.335 3.83981 16.6179C2.86807 14.9008 2.46285 12.9208 2.68184 10.96C2.90082 8.9992 3.73286 7.15745 5.05947 5.69701C7.78047 2.70001 12.375 1.87501 16.125 3.37501"
      stroke={colors.FORESTIAL}
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M8.625 11.625L12.375 15.375L21.375 5.625"
      stroke={colors.FORESTIAL}
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);

const CircleTickIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon component={CircleTickSvg} {...props} />
);

export default CircleTickIcon;
