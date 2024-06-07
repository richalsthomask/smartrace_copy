import Icon, {
  CustomIconComponentProps,
} from "@ant-design/icons/lib/components/Icon";
import { colors } from "../../lib/constants";

const ValidateSvg = () => (
  <svg
    width="21"
    height="20"
    viewBox="0 0 21 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg">
    <g clip-path="url(#clip0_562_15)">
      <path
        d="M7.5 17.8571H0.75V17.0829C0.759615 16.2192 0.951462 15.3662 1.31414 14.5746C1.67681 13.7829 2.20291 13.0688 2.86116 12.4747C3.5194 11.8806 4.29636 11.4186 5.14583 11.1162C5.99531 10.8138 6.89996 10.6771 7.806 10.7143C8.70354 10.7547 9.58363 10.965 10.3949 11.3329C11.2061 11.7009 11.9323 12.219 12.531 12.8571M20.25 12.1429L14.25 19.2857L11.25 17.1429M7.5 7.85714C8.49456 7.85714 9.44839 7.48086 10.1517 6.81109C10.8549 6.14132 11.25 5.23291 11.25 4.28571C11.25 3.33851 10.8549 2.4301 10.1517 1.76033C9.44839 1.09055 8.49456 0.714279 7.5 0.714279C6.50544 0.714279 5.55161 1.09055 4.84835 1.76033C4.14509 2.4301 3.75 3.33851 3.75 4.28571C3.75 5.23291 4.14509 6.14132 4.84835 6.81109C5.55161 7.48086 6.50544 7.85714 7.5 7.85714Z"
        stroke={colors.DEEPRESERVOIR}
        stroke-width="1.42857"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </g>
    <defs>
      <clipPath id="clip0_562_15">
        <rect width="21" height="20" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

const ValidateIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon component={ValidateSvg} {...props} />
);

export default ValidateIcon;
