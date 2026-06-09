// import React, { useEffect, useState } from "react";
// import { Modal, Button, Form } from "react-bootstrap";
// import { addUser, updateUser, deleteAccount, recoverAccount } from "../../helper/AuthHelper";
// import { STORAGE_KEYS } from "../../Constant/StorageConstant";

// function UserUpdate() {
//   const [users, setUsers] = useState([]);
//   const [showModal, setShowModal] = useState(false);
//   const [currentUser, setCurrentUser] = useState({});

//   // Load users from localStorage on mount
//   useEffect(() => {
//     const storedUsers = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS)) || [];
//     setUsers(storedUsers);
//   }, []);

//   // Open modal for Add/Edit
//   const handleShow = (user = {}) => {
//     setCurrentUser(user);
//     setShowModal(true);
//   };
//   const handleClose = () => setShowModal(false);

//   // Handle form input changes
//   const handleChange = (e) => {
//     setCurrentUser({ ...currentUser, [e.target.name]: e.target.value });
//   };

//   // Save Add or Edit
//   const handleSave = () => {
//     if (currentUser.id) {
//       updateUser(currentUser);
//     } else {
//       addUser(currentUser);
//     }
//     refreshUsers();
//     setShowModal(false);
//   };

//   // Delete user
//   const handleDelete = (id) => {
//     deleteAccount(id);
//     refreshUsers();
//   };

//   // Recover deleted user
//   const handleRecover = (id) => {
//     recoverAccount(id);
//     refreshUsers();
//   };

//   // Refresh users from localStorage
//   const refreshUsers = () => {
//     const storedUsers = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS)) || [];
//     setUsers(storedUsers);
//   };

//   return (
//     <div className="container-fluid p-4">
//       <div className="d-flex justify-content-between align-items-center">
//         <h3 className="fw-bold mb-4">All Users</h3>
//         <button className="btn btn-success btn-sm mb-4" onClick={() => handleShow()}>
//           ADD+
//         </button>
//       </div>

//       <div className="card shadow">
//         <div className="card-body">
//           <div className="table-responsive">
//             <table className="table table-bordered table-hover align-middle text-center">
//               <thead className="table-dark">
//                 <tr>
//                   <th>#</th>
//                   <th>Full Name</th>
//                   <th>Email</th>
//                   <th>Phone</th>
//                   <th>Role</th>
//                   <th>Created At</th>
//                   <th>Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {users.length > 0 ? (
//                   users.map((user, index) => (
//                     <tr
//                       key={user.id}
//                       className={user.isDeleted ? "table-danger" : ""}
//                     >
//                       <td>{index + 1}</td>
//                       <td>{user.fullName || "-"}</td>
//                       <td>{user.email || "-"}</td>
//                       <td>{user.phone || "-"}</td>
//                       <td>{user.role || "-"}</td>
//                       <td>{user.createdAt || "-"}</td>
//                       <td>
//                         {!user.isDeleted ? (
//                           <>
//                             <button
//                               className="btn btn-warning btn-sm me-2"
//                               onClick={() => handleShow(user)}
//                             >
//                               Edit
//                             </button>
//                             <button
//                               className="btn btn-danger btn-sm"
//                               onClick={() => handleDelete(user.id)}
//                             >
//                               Delete
//                             </button>
//                           </>
//                         ) : (
//                           <button
//                             className="btn btn-success btn-sm"
//                             onClick={() => handleRecover(user.id)}
//                           >
//                             Recover
//                           </button>
//                         )}
//                       </td>
//                     </tr>
//                   ))
//                 ) : (
//                   <tr>
//                     <td colSpan="7" className="text-center text-muted">
//                       No users found.
//                     </td>
//                   </tr>
//                 )}
//               </tbody>
//             </table>
//           </div>
//         </div>
//       </div>

//       {/* Modal for Add/Edit */}
//       <Modal show={showModal} onHide={handleClose}>
//         <Modal.Header closeButton>
//           <Modal.Title>{currentUser.id ? "Edit User" : "Add User"}</Modal.Title>
//         </Modal.Header>
//         <Modal.Body>
//           <Form>
//             <Form.Group className="mb-3">
//               <Form.Label>Full Name</Form.Label>
//               <Form.Control
//                 type="text"
//                 name="fullName"
//                 value={currentUser.fullName || ""}
//                 onChange={handleChange}
//               />
//             </Form.Group>

//             <Form.Group className="mb-3">
//               <Form.Label>Email</Form.Label>
//               <Form.Control
//                 type="email"
//                 name="email"
//                 value={currentUser.email || ""}
//                 onChange={handleChange}
//               />
//             </Form.Group>

//             <Form.Group className="mb-3">
//               <Form.Label>Phone</Form.Label>
//               <Form.Control
//                 type="text"
//                 name="phone"
//                 value={currentUser.phone || ""}
//                 onChange={handleChange}
//               />
//             </Form.Group>

//             <Form.Group className="mb-3">
//               <Form.Label>Role</Form.Label>
//               <Form.Select
//                 name="role"
//                 value={currentUser.role || "USER"}
//                 onChange={handleChange}
//               >
//                 <option value="ADMIN">ADMIN</option>
//                 <option value="USER">USER</option>
//               </Form.Select>
//             </Form.Group>
//           </Form>
//         </Modal.Body>
//         <Modal.Footer>
//           <Button variant="secondary" onClick={handleClose}>
//             Cancel
//           </Button>
//           <Button variant="success" onClick={handleSave}>
//             Save
//           </Button>
//         </Modal.Footer>
//       </Modal>
//     </div>
//   );
// }

// export default UserUpdate;
import React, { useEffect, useState } from "react";
import { Modal, Button, Form } from "react-bootstrap";
import { useDispatch, useSelector } from "react-redux";
import { FaEdit, FaTrash, FaUndo, FaTimes, FaSave } from "react-icons/fa";

import {
  usersGet,
  userAdd,
  userUpdate,
  userDelete,
  userRecover,
} from "../../redux/Slice/userSlice";

function UserUpdate() {
  const dispatch = useDispatch();
  const users = useSelector((state) => state.users?.list || []);

  const [showModal, setShowModal] = useState(false);
  const [currentUser, setCurrentUser] = useState({});

  // 🔹 Load users
  useEffect(() => {
    dispatch(usersGet());
  }, [dispatch]);

  const handleShow = (user = {}) => {
    setCurrentUser(user);
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
    setCurrentUser({});
  };

  const handleChange = (e) => {
    setCurrentUser({ ...currentUser, [e.target.name]: e.target.value });
  };

  // 🔹 Save
  const handleSave = () => {
    if (currentUser.id) {
      dispatch(userUpdate(currentUser)); // ✅ update
    } else {
      dispatch(userAdd(currentUser));    // ✅ add
    }
    handleClose();
  };

  // 🔹 Delete
  const handleDelete = (id) => {
    dispatch(userDelete(id));
  };

  // 🔹 Recover
  const handleRecover = (id) => {
    dispatch(userRecover(id));
  };

  return (
    <div className="container mt-4">

      <div className="d-flex justify-content-between mb-3">
        <h4>User Management</h4>
        <button className="btn btn-primary" onClick={() => handleShow()}>
          + Add User
        </button>
      </div>

      <table className="table table-bordered text-center">
        <thead>
          <tr>
            <th>#</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Role</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.length > 0 ? (
            users.map((user, index) => (
              <tr key={user.id} className={user.isDeleted ? "table-danger" : ""}>
                <td>{index + 1}</td>
                <td>{user.fullName || "-"}</td>
                <td>{user.email || "-"}</td>
                <td>{user.phone || "-"}</td>
                <td>{user.role || "-"}</td>

                <td>
                  {!user.isDeleted ? (
                    <>
                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => handleShow(user)}
                      >
                           <FaEdit />
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => handleDelete(user.id)}
                      >
                         <FaTrash />
                      </button>
                    </>
                  ) : (
                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => handleRecover(user.id)}
                    >
                         <FaUndo />
                    </button>
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="6">No Users Found</td>
            </tr>
          )}
        </tbody>
      </table>

      {/* MODAL */}
      <Modal show={showModal} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>
            {currentUser.id ? "Edit User" : "Add User"}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>
          <Form>
            <Form.Control
              className="mb-2"
              placeholder="Full Name"
              name="fullName"
              value={currentUser.fullName || ""}
              onChange={handleChange}
            />

            <Form.Control
              className="mb-2"
              placeholder="Email"
              name="email"
              value={currentUser.email || ""}
              onChange={handleChange}
            />

            <Form.Control
              className="mb-2"
              placeholder="Phone"
              name="phone"
              value={currentUser.phone || ""}
              onChange={handleChange}
            />

            <Form.Select
              name="role"
              value={currentUser.role || "USER"}
              onChange={handleChange}
            >
              <option value="ADMIN">ADMIN</option>
              <option value="USER">USER</option>
            </Form.Select>
          </Form>
        </Modal.Body>

        <Modal.Footer>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={handleSave}>Save</Button>
        </Modal.Footer>
      </Modal>

    </div>
  );
}

export default UserUpdate;