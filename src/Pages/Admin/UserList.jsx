// import React, { useEffect, useState } from "react";
// import { ROLES } from "../../Constant/CommonConstant";
// import { deleteAccount, recoverAccount } from "../../helper/AuthHelper";
// import { STORAGE_KEYS } from "../../Constant/StorageConstant";

// function UserList() {

//   const [users, setUsers] = useState([]);

//   // const loadUsers = () => {
//   //   const storedUsers = JSON.parse(localStorage.getItem("_users")) || [];

//   //   const onlyUsers = storedUsers.filter(
//   //     (user) => user.role === ROLES.USER
//   //   );
// //   setUsers(onlyUsers);
// // };
//   const loadUsers = () => {
//     const storedUsers = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS)) || [];
//     const onlyUsers = storedUsers.filter((user) => user.role === ROLES.USER);
//     setUsers(onlyUsers);
//   };


//   useEffect(() => {
//     loadUsers();
//   }, []);

//   return (
//     <main>
//       <div className="container-fluid p-4">
//         <h3 className="fw-bold mb-4">Registered Users</h3>

//         <div className="card shadow">
//           <div className="card-body">

//             {users.length === 0 ? (
//               <p className="text-center text-muted">
//                 No registered users found.
//               </p>
//             ) : (

//               <div className="table-responsive">
//                 <table className="table table-bordered table-hover align-middle text-center">

//                   <thead className="table-dark">
//                     <tr>
//                       <th>#</th>
//                       <th>Profile</th>
//                       <th>Full Name</th>
//                       <th>Email</th>
//                       <th>Phone</th>
//                       <th>Created At</th>
//                       <th>Status</th>
//                       <th>Actions</th>
//                     </tr>
//                   </thead>

//                   <tbody>
//                     {users.map((user, index) => (
//                       <tr key={user.id || index}>

//                         <td>{index + 1}</td>

//                         <td>
//                           {user.profile ? (
//                             <img
//                               src={user.profile}
//                               alt="Profile"
//                               style={{
//                                 width: "40px",
//                                 height: "40px",
//                                 borderRadius: "50%",
//                                 objectFit: "cover"
//                               }}
//                             />
//                           ) : (
//                             "-"
//                           )}
//                         </td>

//                         <td>{user.fullName || "-"}</td>
//                         <td>{user.email || "-"}</td>
//                         <td>{user.phone || "-"}</td>
//                         <td>{user.createdAt || "-"}</td>

//                         <td>
//                           {user.isDeleted ? (
//                             <span className="badge bg-danger">Deleted</span>
//                           ) : (
//                             <span className="badge bg-success">Active</span>
//                           )}
//                         </td>

//                         <td>

//                           {user.isDeleted ? (
//                             <button
//                               className="btn btn-sm btn-success"
//                               onClick={() => {
//                                 recoverAccount(user.id);
//                                 loadUsers();
//                               }}
//                             >
//                               Recover
//                             </button>
//                           ) : (
//                             <button
//                               className="btn btn-sm btn-danger"
//                               onClick={() => {
//                                 deleteAccount(user.id, ROLES.ADMIN);
//                                 loadUsers();
//                               }}
//                             >
//                               Delete
//                             </button>
//                           )}

//                         </td>

//                       </tr>
//                     ))}
//                   </tbody>

//                 </table>
//               </div>

//             )}

//           </div>
//         </div>
//       </div>
//     </main>
//   );
// }

// export default UserList;

import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ROLES } from "../../Constant/CommonConstant";
import { FaTrash, FaUndo } from "react-icons/fa";
import {
  usersGet,
  userDelete,
  userRecover,
} from "../../redux/Slice/userSlice";

function UserList() {
  const dispatch = useDispatch();
  const { list } = useSelector((state) => state.users);

  useEffect(() => {
    dispatch(usersGet());
  }, [dispatch]);

  // const users = list.filter((u) => u.role === ROLES.USER );
  const users = list.filter(
    (u) =>
      u.role?.toLowerCase() === ROLES.USER.toLowerCase() ||
      u.role?.toLowerCase() === ROLES.ADMIN.toLowerCase()
  );

  return (
    <main className="bg-light min-vh-100 py-4">
      <div className="container">

        <h4 className="mb-4">Registered Users</h4>

        <div className="card shadow-sm">
          <div className="card-body">

            {users.length === 0 ? (
              <p>No Users Found</p>
            ) : (
              <table className="table table-bordered text-center align-middle">
                
                {/* ✅ HEADER */}
                <thead className="table-dark">
                  <tr>
                    <th>#</th>
                    <th>Profile</th>
                    <th>Full Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Created At</th>
                    <th>Last Login</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                {/* ✅ BODY */}
                <tbody>
                  {users.map((user, index) => (
                    <tr key={user.id} className={user.isDeleted ? "table-danger" : ""}>

                      <td>{index + 1}</td>

                      {/* ✅ PROFILE IMAGE */}
                      <td>
                        <img
                          src={
                            user.profile ||
                            "https://cdn-icons-png.flaticon.com/512/149/149071.png"
                          }
                          width="40"
                          height="40"
                          style={{ borderRadius: "50%", objectFit: "cover" }}
                          alt="profile"
                        />
                      </td>

                      <td>{user.fullName || "-"}</td>
                      <td>{user.email || "-"}</td>
                      <td>{user.phone || "-"}</td>

                      {/* ✅ CREATED DATE */}
                      <td>{user.createdAt || "-"}</td>

                      <td>{user.lastLogin || "Never"}</td>

                      {/* ✅ STATUS */}
                      <td>
                        {user.isDeleted ? (
                          <span className="badge bg-danger">Deleted</span>
                        ) : (
                          <span className="badge bg-success">Active</span>
                        )}
                      </td>

                      {/* ✅ ACTIONS */}
                      <td>
  {user.isDeleted ? (
    <button
      className="btn btn-success btn-sm"
      onClick={() => dispatch(userRecover(user.id))}
      title="Recover"
    >
      <FaUndo />
    </button>
  ) : (
    <button
      className="btn btn-danger btn-sm"
      onClick={() => dispatch(userDelete(user.id))}
      title="Delete"
    >
      <FaTrash />
    </button>
  )}
</td>
                    </tr>
                  ))}
                </tbody>

              </table>
            )}

          </div>
        </div>

      </div>
    </main>
  );
}

export default UserList;