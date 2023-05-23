import Icon, {
  CustomIconComponentProps,
} from "@ant-design/icons/lib/components/Icon";
import { colors } from "../../lib/constants";

const EnglishSvg = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g clip-path="url(#clip0_315_98)">
      <path
        d="M0.831884 16H15.1681C15.629 15.9625 16 15.4083 16 14.7375V1.2625C16 0.570833 15.6087 0.00416667 15.1275 0H0.872464C0.391304 0.00416667 0 0.570833 0 1.2625V14.7333C0 15.4083 0.371014 15.9625 0.831884 16Z"
        fill={colors.WHITEASHEAVEN}
      />
      <path
        d="M6.88116 9.59583V16H9.10725V9.59583H16V6.39583H9.10725V0H6.88116V6.39583H0V9.59583H6.88116Z"
        fill={colors.GOJIBERRY}
      />
      <path
        d="M9.84924 5.17917V0H15.1333C15.4985 0.00833333 15.8116 0.3375 15.9391 0.8L9.84924 5.17917Z"
        fill={colors.MIDNIGHTMELANCHOLIA}
      />
      <path
        d="M9.84924 10.8208V16H15.1681C15.5188 15.9708 15.8145 15.6458 15.9391 15.2L9.84924 10.8208Z"
        fill={colors.MIDNIGHTMELANCHOLIA}
      />
      <path
        d="M6.13917 10.8208V16H0.831928C0.481203 15.9708 0.182652 15.6458 0.0609131 15.1917L6.13917 10.8208Z"
        fill={colors.MIDNIGHTMELANCHOLIA}
      />
      <path
        d="M6.13917 5.17917V0H0.86671C0.501493 0.00833333 0.185551 0.341667 0.0609131 0.808333L6.13917 5.17917Z"
        fill={colors.MIDNIGHTMELANCHOLIA}
      />
      <path
        d="M0 5.33334H2.21739L0 3.7375V5.33334Z"
        fill={colors.MIDNIGHTMELANCHOLIA}
      />
      <path
        d="M16 5.33334H13.771L16 3.72917V5.33334Z"
        fill={colors.MIDNIGHTMELANCHOLIA}
      />
      <path
        d="M16 10.6667H13.771L16 12.2708V10.6667Z"
        fill={colors.MIDNIGHTMELANCHOLIA}
      />
      <path
        d="M0 10.6667H2.21739L0 12.2625V10.6667Z"
        fill={colors.MIDNIGHTMELANCHOLIA}
      />
      <path
        d="M16 1.35417L10.4783 5.33334H11.7131L16 2.25001V1.35417Z"
        fill={colors.GOJIBERRY}
      />
      <path
        d="M5.51014 10.6667H4.27536L0 13.7417V14.6375L5.52174 10.6667H5.51014Z"
        fill={colors.GOJIBERRY}
      />
      <path
        d="M3.04928 5.3375H4.28406L0 2.25417V3.14583L3.04928 5.3375Z"
        fill={colors.GOJIBERRY}
      />
      <path
        d="M12.9362 10.6625H11.7014L16 13.7583V12.8667L12.9362 10.6625Z"
        fill={colors.GOJIBERRY}
      />
    </g>
    <defs>
      <clipPath id="clip0_315_98">
        <rect width="16" height="16" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

const EnglishIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon component={EnglishSvg} {...props} />
);

export default EnglishIcon;
