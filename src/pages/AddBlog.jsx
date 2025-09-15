import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";

export default function AddBlog({ blogs, setBlogs }) {
  return (
    <div>
      <h1>Add a New Blog</h1>
      <Formik
        initialValues={{ title: "", description: "", image: "" }}
        validationSchema={Yup.object({
          title: Yup.string().required("Title is required"),
          description: Yup.string().required("Description is required"),
        })}
        onSubmit={(values, { resetForm }) => {
          const newBlog = { id: blogs.length + 1, ...values };
          setBlogs([...blogs, newBlog]);
          resetForm();
        }}
      >
        {({ setFieldValue }) => (
          <Form style={{ display: "flex", flexDirection: "column", gap: "10px", maxWidth: "400px" }}>
            <label>Title</label>
            <Field name="title" />
            <ErrorMessage name="title" component="div" style={{ color: "red" }} />

            <label>Description</label>
            <Field as="textarea" name="description" />
            <ErrorMessage name="description" component="div" style={{ color: "red" }} />

            <label>Upload Image</label>
            <input
              type="file"
              onChange={(event) => {
                const reader = new FileReader();
                reader.onload = () => setFieldValue("image", reader.result);
                reader.readAsDataURL(event.currentTarget.files[0]);
              }}
            />

            <button type="submit" style={{ background: "blue", color: "white", padding: "8px", border: "none" }}>
              Add Blog
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
}
