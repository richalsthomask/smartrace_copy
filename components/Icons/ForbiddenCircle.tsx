import Icon, {
  CustomIconComponentProps,
} from "@ant-design/icons/lib/components/Icon";
import { colors } from "../../lib/constants";

const ForbiddenCircleSvg = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M15.4167 4.58331L4.58337 15.4166"
      stroke={colors.FLAMEOFPROMETHEUS}
      stroke-width="1.25"
      stroke-linecap="round"
    />
    <path
      d="M10 18.3333C14.6024 18.3333 18.3334 14.6024 18.3334 9.99999C18.3334 5.39762 14.6024 1.66666 10 1.66666C5.39765 1.66666 1.66669 5.39762 1.66669 9.99999C1.66669 14.6024 5.39765 18.3333 10 18.3333Z"
      stroke={colors.FLAMEOFPROMETHEUS}
      stroke-width="1.25"
    />
  </svg>
);

const ForbiddenCircleIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon component={ForbiddenCircleSvg} {...props} />
);

export default ForbiddenCircleIcon;
