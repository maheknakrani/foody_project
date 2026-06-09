import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { productsGet, productUpdate } from "../../../redux/Slice/ProductSlicer";
import axios from "axios";

function ProductUpdate() {

    const dispatch = useDispatch();
    const { list = [] } = useSelector((state) => state.products);

    const [editData, setEditData] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [loading, setLoading] = useState(false);

    const CLOUD_NAME = "products";
    const UPLOAD_PRESET = "assets-foody";

    // Load products
    useEffect(() => {
        dispatch(productsGet());
    }, [dispatch]);

    const filteredList = list.filter((p) => !p.isDeleted);

    // Open modal
    const handleEdit = (product) => {
        setEditData(product);
        setShowModal(true);
    };

    // Upload image to Cloudinary
    const uploadImage = async (file) => {
        const formData = new FormData();
        formData.append("file", file);
        formData.append("upload_preset", UPLOAD_PRESET);

        const res = await axios.post(
            `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
            formData
        );

        return res.data.secure_url;
    };

    // Handle file select
    const handleImageChange = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        // preview
        setEditData({
            ...editData,
            image: URL.createObjectURL(file)
        });

        setLoading(true);

        try {
            const url = await uploadImage(file);

            setEditData((prev) => ({
                ...prev,
                image: url
            }));
        } catch (err) {
            console.log(err);
        }

        setLoading(false);
    };

    // Update product
    const handleUpdate = () => {
        dispatch(productUpdate({
            id: editData.id,
            product: editData
        }));

        setShowModal(false);
        setEditData(null);
    };

    return (
        <div className="container mt-3">

            <h3>Update Products</h3>

            <table className="table table-bordered bg-white">
                <thead>
                    <tr>
                        <th>Image</th>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {filteredList.map((product) => (
                        <tr key={product.id}>
                            <td>
                                {product.image && (
                                    <img
                                        src={product.image}
                                        alt="product"
                                        width="40"
                                        height="40"
                                        className="rounded-circle"
                                    />
                                )}
                            </td>

                            <td>{product.name}</td>
                            <td>{product.price}</td>

                            <td>
                                <button
                                    className="btn btn-primary btn-sm"
                                    onClick={() => handleEdit(product)}
                                >
                                    Edit
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Modal */}
            {showModal && editData && (
                <div className="modal d-block bg-dark bg-opacity-50">
                    <div className="modal-dialog">
                        <div className="modal-content p-3">

                            <h5>Edit Product</h5>

                            {/* Image Preview */}
                            {editData.image && (
                                <img
                                    src={editData.image}
                                    alt="preview"
                                    className="mb-2"
                                    width="80"
                                />
                            )}

                            {/* Upload */}
                            <input
                                type="file"
                                className="form-control mb-2"
                                onChange={handleImageChange}
                            />

                            {loading && <p>Uploading...</p>}

                            {/* Name */}
                            <input
                                className="form-control mb-2"
                                value={editData.name || ""}
                                onChange={(e) =>
                                    setEditData({ ...editData, name: e.target.value })
                                }
                            />

                            {/* Price */}
                            <input
                                className="form-control mb-2"
                                value={editData.price || ""}
                                onChange={(e) =>
                                    setEditData({ ...editData, price: e.target.value })
                                }
                            />

                            {/* Category */}
                            <input
                                className="form-control mb-2"
                                value={editData.category || ""}
                                onChange={(e) =>
                                    setEditData({ ...editData, category: e.target.value })
                                }
                            />

                            {/* Description */}
                            <textarea
                                className="form-control mb-2"
                                value={editData.description || ""}
                                onChange={(e) =>
                                    setEditData({ ...editData, description: e.target.value })
                                }
                            />

                            {/* Buttons */}
                            <div className="d-flex justify-content-end">
                                <button
                                    className="btn btn-secondary me-2"
                                    onClick={() => setShowModal(false)}
                                >
                                    Cancel
                                </button>

                                <button
                                    className="btn btn-success"
                                    onClick={handleUpdate}
                                    disabled={loading}
                                >
                                    Update
                                </button>
                            </div>

                        </div>
                    </div>
                </div>
            )}

        </div>
    );
}

export default ProductUpdate;