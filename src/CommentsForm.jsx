
import { useFormik } from "formik";

function CommentsForm() {

    const validate = (values) => {
        const errors = {};

        if (!values.username.trim()) {
            errors.username = "Username cannot be empty!";
        }

        return errors;
    };

    const formik = useFormik({
        initialValues: {
            username: "",
            remarks: "",
            rating: 5
        },

        validate,

        onSubmit: (values, { resetForm }) => {
            alert(JSON.stringify(values, null, 2));
            resetForm();
        }
    });

    return (
        <div>
            <h4>Give a comment!</h4>

            <form onSubmit={formik.handleSubmit}>

                <label htmlFor="username">Username</label>
                <input
                    placeholder="username"
                    type="text"
                    id="username"
                    name="username"
                    value={formik.values.username}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                />

                {formik.touched.username && formik.errors.username
                    ? <div style={{color: "red"}}>{formik.errors.username}</div>
                    : null
                }

                <br /><br />

                <label htmlFor="remarks">Remark</label>
                <textarea
                    placeholder="add few remarks"
                    id="remarks"
                    name="remarks"
                    value={formik.values.remarks}
                    onChange={formik.handleChange}
                />

                <br /><br />

                <input
                    type="number"
                    min={1}
                    max={5}
                    id="rating"
                    name="rating"
                    value={formik.values.rating}
                    onChange={formik.handleChange}
                />

                <br /><br />

                <button type="submit">Add Comment</button>

            </form>
        </div>
    );
}

export default CommentsForm;
