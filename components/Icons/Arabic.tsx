import Icon, {
  CustomIconComponentProps,
} from "@ant-design/icons/lib/components/Icon";
import { colors } from "../../lib/constants";

const ArabicSvg = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g clip-path="url(#clip0_316_114)">
      <path d="M0 0H16V5.33333H0V0Z" fill={colors.FORESTIAL} />
      <path d="M0 5.33333H16V10.6667H0V5.33333Z" fill={colors.WHITE} />
      <path d="M0 10.6667H16V16H0V10.6667Z" fill={colors.BLACK} />
      <path d="M0 0H4V16H0V0Z" fill={colors.RED} />
    </g>
    <defs>
      <clipPath id="clip0_316_114">
        <rect width="16" height="16" rx="1" fill={colors.WHITE} />
      </clipPath>
    </defs>
  </svg>
);

const ArabicIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon component={ArabicSvg} {...props} />
);

export default ArabicIcon;
