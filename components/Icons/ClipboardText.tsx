import Icon, {
  CustomIconComponentProps,
} from "@ant-design/icons/lib/components/Icon";
import { colors } from "../../lib/constants";

const ClipboardTextSvg = () => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      opacity="0.4"
      d="M10.8267 2.43335H5.17336C3.52669 2.43335 2.19336 3.77335 2.19336 5.41335V11.6867C2.19336 13.3267 3.53336 14.6667 5.17336 14.6667H10.82C12.4667 14.6667 13.8 13.3267 13.8 11.6867V5.41335C13.8067 3.76668 12.4667 2.43335 10.8267 2.43335Z"
      fill={colors.SHARKFIN}
    />
    <path
      d="M9.56667 1.33325H6.43334C5.74001 1.33325 5.17334 1.89325 5.17334 2.58659V3.21325C5.17334 3.90659 5.73334 4.46659 6.42667 4.46659H9.56667C10.26 4.46659 10.82 3.90659 10.82 3.21325V2.58659C10.8267 1.89325 10.26 1.33325 9.56667 1.33325Z"
      fill={colors.SHARKFIN}
    />
    <path
      d="M10.0002 8.6333H5.3335C5.06016 8.6333 4.8335 8.40663 4.8335 8.1333C4.8335 7.85997 5.06016 7.6333 5.3335 7.6333H10.0002C10.2735 7.6333 10.5002 7.85997 10.5002 8.1333C10.5002 8.40663 10.2735 8.6333 10.0002 8.6333Z"
      fill={colors.SHARKFIN}
    />
    <path
      d="M8.2535 11.3H5.3335C5.06016 11.3 4.8335 11.0734 4.8335 10.8C4.8335 10.5267 5.06016 10.3 5.3335 10.3H8.2535C8.52683 10.3 8.7535 10.5267 8.7535 10.8C8.7535 11.0734 8.52683 11.3 8.2535 11.3Z"
      fill={colors.SHARKFIN}
    />
  </svg>
);

const ClipboardTextIcon = (props: Partial<CustomIconComponentProps>) => (
  <Icon component={ClipboardTextSvg} {...props} />
);

export default ClipboardTextIcon;
