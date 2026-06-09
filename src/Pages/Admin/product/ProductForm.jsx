// import React, { useEffect, useState } from "react";
// import { useDispatch, useSelector } from "react-redux";
// import { useNavigate, useParams } from "react-router-dom";

// import { productAdd, productUpdate } from "../../../redux/Slice/ProductSlicer";
// import { generateUniqId } from "../../../helper/DataGeneratHelper";
// import { uploadImage } from "../../../helper/UploadImage";
// import { ADMIN_ROUTE } from "../../../Constant/RouteConstant";

// function ProductForm() {

//     const dispatch = useDispatch();
//     const navigate = useNavigate();
//     const { id } = useParams();

//     const isEdit = Boolean(id);

//     const products = useSelector((state) => state.products.list || []);

//     const [product, setProduct] = useState({
//         name: "",
//         price: "",
//         category: "",
//         description: "",
//         image: null
//     });

//     useEffect(() => {
//         if (isEdit) {
//             const existingProduct = products.find((p) => p.id === id);
//             if (existingProduct) {
//                 setProduct(existingProduct);
//             }
//         }
//     }, [id, products, isEdit]);

//     const handleChange = (e) => {
//         const { name, value, files } = e.target;

//         if (name === "image") {
//             setProduct({ ...product, image: files[0] });
//         } else {
//             setProduct({ ...product, [name]: value });
//         }
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();

//         let imageURL = product.image;

//         if (product.image && typeof product.image !== "string") {
//             imageURL = await uploadImage(product.image);
//         }

//         if (isEdit) {
//             // ✅ FIXED HERE
//             dispatch(productUpdate({
//                 product: { ...product, image: imageURL },
//                 id
//             }));
//         } else {
//             dispatch(productAdd({
//                 ...product,
//                 image: imageURL,
//                 id: generateUniqId()
//             }));
//         }

//         navigate(ADMIN_ROUTE.PRODUCT_LIST);
//     };

//     return (
//         <main>
//             <div className="row justify-content-center">
//                 <div className="col-md-8">

//                     <form onSubmit={handleSubmit}>
//                         <div className="card">

//                             <div className="card-header text-center p-3">
//                                 <h3>
//                                     {isEdit ? "Update Product" : "Add Product"}
//                                 </h3>
//                             </div>

//                             <div className="card-body">

//                                 {/* Name */}
//                                 <div className="mb-3">
//                                     <label className="form-label">Product Name</label>
//                                     <input
//                                         type="text"
//                                         name="name"
//                                         className="form-control"
//                                         value={product.name}
//                                         onChange={handleChange}
//                                     />
//                                 </div>

//                                 {/* Price */}
//                                 <div className="mb-3">
//                                     <label className="form-label">Price</label>
//                                     <input
//                                         type="number"
//                                         name="price"
//                                         className="form-control"
//                                         value={product.price}
//                                         onChange={handleChange}
//                                     />
//                                 </div>

//                                 {/* Category */}
//                                 <div className="mb-3">
//                                     <label className="form-label">Category</label>
//                                     <input
//                                         type="text"
//                                         name="category"
//                                         className="form-control"
//                                         value={product.category}
//                                         onChange={handleChange}
//                                     />
//                                 </div>

//                                 {/* Description */}
//                                 <div className="mb-3">
//                                     <label className="form-label">Description</label>
//                                     <textarea
//                                         name="description"
//                                         className="form-control"
//                                         rows="3"
//                                         value={product.description}
//                                         onChange={handleChange}
//                                     />
//                                 </div>

//                                 {/* Image */}
//                                 <div className="mb-3">
//                                     <label className="form-label">Product Image</label>

//                                     {typeof product.image === "string" && (
//                                         <div className="mb-2">
//                                             <img
//                                                 src={product.image}
//                                                 alt="product"
//                                                 style={{ width: "80px" }}
//                                             />
//                                         </div>
//                                     )}

//                                     <input
//                                         type="file"
//                                         name="image"
//                                         className="form-control"
//                                         onChange={handleChange}
//                                     />
//                                 </div>

//                             </div>

//                             <div className="card-footer text-center">
//                                 <button type="submit" className="btn btn-primary">
//                                     {isEdit ? "Update Product" : "Add Product"}
//                                 </button>
//                             </div>

//                         </div>
//                     </form>

//                 </div>
//             </div>
//         </main>
//     );
// }

// export default ProductForm;
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

import { productAdd, productUpdate } from "../../../redux/Slice/ProductSlicer";
import { generateUniqId } from "../../../helper/DataGeneratHelper";
import { uploadImage } from "../../../helper/UploadImage";
import { ADMIN_ROUTE } from "../../../Constant/RouteConstant";

function ProductForm() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { id } = useParams();

    const isEdit = Boolean(id);
    const products = useSelector((state) => state.products.list || []);

    const [product, setProduct] = useState({
        name: "",
        price: "",
        category: "",
        description: "",
        image: null
    });

    const [preview, setPreview] = useState(null);

    // Load product if edit
    useEffect(() => {
        if (isEdit) {
            const existingProduct = products.find((p) => p.id === id);
            if (existingProduct) {
                setProduct(existingProduct);
                setPreview(existingProduct.image);
            }
        }
    }, [id, products, isEdit]);

    // Handle input
    const handleChange = (e) => {
        const { name, value, files } = e.target;

        if (name === "image") {
            const file = files[0];
            setProduct({ ...product, image: file });

            if (file) {
                setPreview(URL.createObjectURL(file));
            }
        } else {
            setProduct({ ...product, [name]: value });
        }
    };

    // Submit
    const handleSubmit = async (e) => {
        e.preventDefault();

        let imageURL = product.image;

        if (product.image && typeof product.image !== "string") {
            imageURL = await uploadImage(product.image);
        }

        if (isEdit) {
            dispatch(
                productUpdate({
                    product: { ...product, image: imageURL },
                    id
                })
            );
        } else {
            dispatch(
                productAdd({
                    ...product,
                    image: imageURL,
                    id: generateUniqId()
                })
            );
        }

        navigate(ADMIN_ROUTE.PRODUCT_LIST);
    };

    return (
        <div style={styles.page}>
            <div style={styles.card}>

                {/* LEFT SIDE */}
                <div style={styles.left}>
                    <h2 style={styles.title}>
                        {isEdit ? "Update Product" : "Add Product"}
                    </h2>

                    <form onSubmit={handleSubmit}>

                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Product Name</label>
                            <input
                                type="text"
                                name="name"
                                value={product.name}
                                onChange={handleChange}
                                style={styles.input}
                                required
                            />
                        </div>

                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Price</label>
                            <input
                                type="number"
                                name="price"
                                value={product.price}
                                onChange={handleChange}
                                style={styles.input}
                                required
                            />
                        </div>

                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Category</label>
                            <input
                                type="text"
                                name="category"
                                value={product.category}
                                onChange={handleChange}
                                style={styles.input}
                            />
                        </div>

                        <div style={styles.inputGroup}>
                            <label style={styles.label}>Description</label>
                            <textarea
                                name="description"
                                value={product.description}
                                onChange={handleChange}
                                rows="3"
                                style={styles.input}
                            />
                        </div>

                        {/* <div style={styles.inputGroup}>
                            <label style={styles.label}>Product Image</label>
                            <input
                                type="file"
                                name="image"
                                onChange={handleChange}
                                style={styles.fileInput}
                            />
                        </div> */}

                        <button type="submit" style={styles.button}>
                            {isEdit ? "Update Product" : "Add Product"}
                        </button>
                    </form>
                </div>

                {/* RIGHT SIDE (PREVIEW) */}
                <div className="col-md-6 d-flex justify-content-center align-items-center">

<label
  className="position-relative border rounded overflow-hidden d-flex justify-content-center align-items-center"
  style={{ width: "100%", maxWidth: "400px", height: "550px" }}>

  {/* Image Preview */}
  {preview && (
    <img
      src={preview}
      alt="preview"
      className="w-100 h-100"
      style={{ objectFit: "cover" }}
    />
  )}

  {!preview && (
    <span className="position-absolute top-50 start-50 translate-middle fs-1 text-muted">
      +
    </span>
  )}

  {/* Hidden Input */}
  <input
    type="file"
    name="image"
    onChange={handleChange}
    className="d-none"
  />

</label>

</div>

            </div>
        </div>
    );
}

export default ProductForm;

/* 🎨 MINIMAL PREMIUM STYLES */
const styles = {
    page: {
        minHeight: "100vh",
        background: "linear-gradient(135deg, #dfe9f3, #cfd8dc)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        fontFamily: "Inter, sans-serif"
    },
    card: {
        display: "flex",
        width: "900px",
        borderRadius: "16px",
        background: "#ffffff",
        boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
        overflow: "hidden"
    },
    left: {
        flex: 1,
        padding: "40px"
    },
    right: {
        flex: 1,
        background: "#f5f7f8",
        display: "flex",
        justifyContent: "center",
        alignItems: "center"
    },
    title: {
        fontSize: "22px",
        fontWeight: "600",
        marginBottom: "30px",
        color: "#2c3e50"
    },
    inputGroup: {
        marginBottom: "22px"
    },
    label: {
        fontSize: "13px",
        color: "#6c757d",
        marginBottom: "6px",
        display: "block"
    },
    input: {
        width: "100%",
        padding: "12px",
        borderRadius: "8px",
        border: "1px solid #e0e0e0",
        background: "#fafafa",
        outline: "none",
        fontSize: "14px"
    },
    fileInput: {
        fontSize: "14px"
    },
    button: {
        width: "100%",
        padding: "12px",
        borderRadius: "10px",
        border: "none",
        background: "#2c3e50",
        color: "#fff",
        fontWeight: "500",
        cursor: "pointer",
        transition: "0.3s"
    },
    image: {
        width: "100%",
        height: "100%",
        objectFit: "cover"
    },
    placeholder: {
        color: "#999",
        fontSize: "14px"
    }
};