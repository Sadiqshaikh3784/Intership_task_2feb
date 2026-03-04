import axios from "axios";
import React, { useState } from "react";

export const Apidemo3 = () => {
    const [formData, setFormData] = useState({
        register: "",
        email: "",
        age: "",
        isActive: false,
        password: "",
    });

    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;

        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value,
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        submitHandler(formData);
    };

    const submitHandler = async (data) => {
        try {
            setLoading(true);
            const res = await axios.post(
                "https://jsonplaceholder.typicode.com/users",
                data
            );

            console.log(res.data);
            setMessage("Registration Successful ✅");
        } catch (error) {
            console.error(error);
            setMessage("Something went wrong ❌");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.card}>
                <h2 style={styles.title}>Register Form</h2>

                <form onSubmit={handleSubmit} style={styles.form}>

                    <input
                        type="text"
                        name="register"
                        placeholder="Enter Name"
                        value={formData.register}
                        onChange={handleChange}
                        required
                        style={styles.input}
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Enter Email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        style={styles.input}
                    />

                    <input
                        type="number"
                        name="age"
                        placeholder="Enter Age"
                        value={formData.age}
                        onChange={handleChange}
                        required
                        style={styles.input}
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Enter Password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        style={styles.input}
                    />

                    <label style={styles.checkboxWrapper}>
                        <input
                            type="checkbox"
                            name="isActive"
                            checked={formData.isActive}
                            onChange={handleChange}
                        />
                        <span style={{ marginLeft: "8px" }}>Is Active</span>
                    </label>

                    <button
                        type="submit"
                        disabled={loading}
                        style={{
                            ...styles.button,
                            opacity: loading ? 0.6 : 1,
                            cursor: loading ? "not-allowed" : "pointer",
                        }}
                    >
                        {loading ? "Submitting..." : "Submit"}
                    </button>
                </form>

                {message && <p style={styles.message}>{message}</p>}
            </div>
        </div>
    );
};

const styles = {
    container: {
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg, #ffffff, #1c1818)",
        padding: "20px",
    },
    card: {
        backgroundColor: "#ffffff",
        padding: "30px",
        borderRadius: "20px",
        boxShadow: "0 15px 40px rgba(0,0,0,0.2)",
        width: "100%",
        maxWidth: "400px",
    },
    title: {
        textAlign: "center",
        marginBottom: "20px",
        fontSize: "24px",
        fontWeight: "bold",
        color: "#333",
    },
    form: {
        display: "flex",
        flexDirection: "column",
        gap: "15px",
    },
    input: {
        padding: "10px 14px",
        borderRadius: "10px",
        border: "1px solid #ccc",
        fontSize: "14px",
    },
    checkboxWrapper: {
        display: "flex",
        alignItems: "center",
        fontSize: "14px",
        color: "#555",
    },
    button: {
        backgroundColor: "#667eea",
        color: "#fff",
        padding: "10px",
        borderRadius: "10px",
        border: "none",
        fontWeight: "600",
        transition: "0.3s",
    },
    message: {
        marginTop: "15px",
        textAlign: "center",
        color: "green",
        fontWeight: "500",
    },
};

export default Apidemo3;