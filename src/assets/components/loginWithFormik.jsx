import React, { useState } from "react";
import { ErrorMessage, Field, Form, Formik } from "formik";
import * as Yup from "yup";
import axios from "axios";
export default function LoginWithFormik() {
  const initialValues = {
    username: "",
    password: "",
  };
  const onSubmit = async (values) => {
    try {
      const res = axios.post("/test", values);
      console.log(res.data);
    } catch (error) {
      console.error("Error submitting form", error);
    }
  };
  const validationSchema = Yup.object({
    username: Yup.string().required("نام کاربری الزامیست"),
    password: Yup.string().required("پسورد الزامیست"),
  });
  return (
    <Formik
      initialValues={initialValues}
      onSubmit={onSubmit}
      validationSchema={validationSchema}
    >
      {({ isSubmitting }) => (
        <Form>
          <div className="box">
            <div className="loginForm rounded">
              <div className="usenameDiv">
                <div className="input-group mb-3">
                  <div className="input-group-prepend">
                    <span
                      className="input-group-text"
                      id="inputGroup-sizing-default"
                    >
                      username
                    </span>
                  </div>

                  <Field
                    type="text"
                    name="username"
                    className="form-control"
                    aria-label="Default"
                    aria-describedby="inputGroup-sizing-default"
                  />
                </div>
                <ErrorMessage
                  name="username"
                  component="div"
                  className="error"
                />
              </div>
              <div className="passwordDiv">
                <div className="input-group mb-3">
                  <div className="input-group-prepend">
                    <span
                      className="input-group-text"
                      id="inputGroup-sizing-default"
                    >
                      password
                    </span>
                  </div>
                  <Field
                    type="password"
                    name="password"
                    className="form-control"
                    aria-label="Default"
                    aria-describedby="inputGroup-sizing-default"
                  />
                </div>
                <ErrorMessage
                  name="password"
                  component="div"
                  className="error"
                />
              </div>
              <button
                type="submit"
                className="btn btn-warning"
                disabled={isSubmitting}
              >
                {isSubmitting ? "sending..." : "send"}
              </button>
            </div>
          </div>
        </Form>
      )}
    </Formik>
  );
}
