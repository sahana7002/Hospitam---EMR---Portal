
import { useEffect, useState } from "react";
import axios from "axios";

function UserList() {
    const [users, setUsers] = useState([]);

    const API_URL = "http://localhost:5000/api/users";

    // Fetch all users
    const fetchUsers = async () => {
        try {
            const token = localStorage.getItem("token");

            const response = await axios.get(API_URL, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });

            setUsers(response.data);

        } catch (error) {
            console.error("Fetch Users Error:", error);

            alert(
                error.response?.data?.message ||
                "Unable to fetch users"
            );
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    // Update user
    const handleEdit = async (user) => {
        const full_name = prompt(
            "Enter New Name:",
            user.full_name
        );

        if (full_name === null || !full_name.trim()) return;

        const email = prompt(
            "Enter New Email:",
            user.email
        );

        if (email === null || !email.trim()) return;

        const role_name = prompt(
            "Enter Role (Admin, Doctor, Receptionist):",
            user.role_name
        );

        if (role_name === null || !role_name.trim()) return;

        try {
            const token = localStorage.getItem("token");

            await axios.put(
                `${API_URL}/${user.user_id}`,
                {
                    full_name: full_name.trim(),
                    email: email.trim(),
                    role_name: role_name.trim()
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("User updated successfully!");
            await fetchUsers();

        } catch (error) {
            console.error("Update Error:", error.response || error);

            alert(
                error.response?.data?.message ||
                "Failed to update user"
            );
        }
    };

    // Delete user
    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            "Are you sure you want to delete this user?"
        );

        if (!confirmDelete) return;

        try {
            const token = localStorage.getItem("token");

            await axios.delete(
                `${API_URL}/${id}`,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            alert("User deleted successfully!");

            setUsers((previousUsers) =>
                previousUsers.filter(
                    (user) => user.user_id !== id
                )
            );

        } catch (error) {
            console.error("Delete Error:", error.response || error);

            alert(
                error.response?.data?.message ||
                "Failed to delete user"
            );
        }
    };

    return (
        <div className="container mt-5">

            <h2 className="text-danger text-center mb-4">
                User Management
            </h2>

            <div className="table-responsive">
                <table className="table table-bordered table-striped">

                    <thead className="table-dark">
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Action</th>
                        </tr>
                    </thead>

                    <tbody>
                        {users.length > 0 ? (
                            users.map((user) => (
                                <tr key={user.user_id}>
                                    <td>{user.user_id}</td>
                                    <td>{user.full_name}</td>
                                    <td>{user.email}</td>
                                    <td>{user.role_name}</td>

                                    <td>
                                        <button
                                            className="btn btn-warning btn-sm me-2"
                                            onClick={() => handleEdit(user)}
                                        >
                                            Edit
                                        </button>

                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() =>
                                                handleDelete(user.user_id)
                                            }
                                        >
                                            Delete
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="5" className="text-center">
                                    No users found.
                                </td>
                            </tr>
                        )}
                    </tbody>

                </table>
            </div>

            <button
                className="btn btn-primary mt-3"
                onClick={fetchUsers}
            >
                Refresh Users
            </button>

        </div>
    );
}

export default UserList;
