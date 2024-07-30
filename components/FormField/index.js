import { Form } from "antd";
import FormItemStyled from "./style";
import React, { useState } from "react";
import { useField, useFormikContext } from "formik";
import Buttons from "../Buttons";

function FormField({
  label,
  component,
  children,
  submitButton,
  leftAlign = false,
  validateStatus = true,
  number = false,
  ...props
}) {
  const formik = useFormikContext();

  const [validationTimer, setValidationTimer] = useState(null);
  const [field, meta] = useField(props.name || "field");

  if (submitButton) {
    return (
      <Buttons.Button htmlType="submit" onClick={formik.submitForm} {...props}>
        {children}
      </Buttons.Button>
    );
  }

  const { name, value } = field;
  const { touched, error } = meta;

  const onInputChange = (value, number = false) => {
    console.log("numb", number)
    if (value === null) {
      formik.setFieldValue(name, "");
    } else if (value?.target) {
      if (number) {
        formik.setFieldValue(name, value?.target?.value.replace(/[^0-9]/g, ''));
      } else {
        formik.setFieldValue(name, value?.target?.value);
      }
    } else {
      if (number) {
        formik.setFieldValue(name, value?.replace(/[^0-9]/g, ''));
      } else {
        formik.setFieldValue(name, value);
      }
      if (validationTimer) {
        setValidationTimer(clearTimeout(validationTimer));
      }
      setValidationTimer(
        setTimeout(() => formik.setFieldTouched(name, true), 100)
      );
    }
  };

  const onBlur = () => {
    formik.setFieldTouched(name, true);
  };

  const getValidationStatus = () => {
    if (validateStatus) {
      return touched && error ? "error" : value !== "" ? "success" : "";
    } else {
      return "";
    }
  };

  return (
    <FormItemStyled leftAlign={leftAlign}>
      <Form.Item
        help={error}
        label={label}
        colon={false}
        hasFeedback={touched}
        validateStatus={getValidationStatus()}
      >
        {React.createElement(
          component,
          {
            ...field,
            ...props,
            onChange: (e) => onInputChange(e, number),
            onBlur,
          },
          children
        )}
      </Form.Item>
    </FormItemStyled>
  );
}

export default FormField;
