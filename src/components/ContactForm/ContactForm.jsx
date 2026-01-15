import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { nanoid } from "nanoid";
import css from "./ContactForm.module.css";

export default function ContactForm({ onAddContact }) {
  const validationSchema = Yup.object({
    name: Yup.string()
      .required("Name is required")
      .min(3, "Name must be at least 3 characters")
      .max(50, "Name must be at most 50 characters"),
    number: Yup.string()
      .required("Number is required")
      .min(3, "Number must be at least 3 characters")
      .max(50, "Number must be at most 50 characters"),
  });

  const initialValues = {
    name: "",
    number: "",
  };

  const handleSubmit = (values, { resetForm }) => {
    const newContact = {
      id: nanoid(),
      name: values.name,
      number: values.number,
    };

    onAddContact(newContact);
    resetForm();
  };

  return (
    <div className={css.formContainer}>
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ errors, touched }) => (
          <Form className={css.form}>
            <div className={css.field}>
              <label htmlFor="name" className={css.label}>
                Name
              </label>
              <Field
                type="text"
                id="name"
                name="name"
                className={`${css.input} ${
                  errors.name && touched.name ? css.errorInput : ""
                }`}
              />
              <ErrorMessage name="name" component="div" className={css.error} />
            </div>

            <div className={css.field}>
              <label htmlFor="number" className={css.label}>
                Number
              </label>
              <Field
                type="text"
                id="number"
                name="number"
                className={`${css.input} ${
                  errors.number && touched.number ? css.errorInput : ""
                }`}
              />
              <ErrorMessage
                name="number"
                component="div"
                className={css.error}
              />
            </div>

            <button type="submit" className={css.button}>
              Add contact
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
}
