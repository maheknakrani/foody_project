import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import RestoreIcon from '@mui/icons-material/Restore';

import {
    productDelete,
    productHide,
    productRecover,
    productsGet,
    productShow
} from '../../../redux/Slice/ProductSlicer';

import { useNavigate } from 'react-router-dom';
import { ADMIN_ROUTE } from '../../../Constant/RouteConstant';

import Loader from '../../../Components/admin/Loader';
import Alert from '../../../Components/admin/Alert';   // ✅ FIXED
import NoData from '../../../Components/admin/NoData';

import { SLICE_NAME } from '../../../Constant/ActionConstant';

function ProductList() {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const { list = [], loading, error } = useSelector((state) => state.products);

    useEffect(() => {
        dispatch(productsGet());
    }, [dispatch]);

    return (
        <>
            {/* ✅ Loader */}
            {loading && <Loader />}

            {/* ✅ Error */}
            {!loading && error && <Alert error={error} />}

            {/* ✅ No Data */}
            {!loading && !error && list.length === 0 && (
                <NoData type={SLICE_NAME.PRODUCTS} />
            )}
            <div className="mb-4">
                <h4 className="fw-semibold text-dark">All Products</h4>
                <p className="text-muted small mb-0">
                    Manage all products in the system
                </p>
            </div>
            <div className="card border-0 shadow-sm rounded-4 bg-white">
            <div className="card-body">

            {/* ✅ Table */}
            {!loading && !error && list.length > 0 && (
                <div className='table-responsive'>
                    
                    <table className='table align-middle text-center'>
                        <thead className="bg-light">
                            <tr className='text-muted small'>
                                <th>Created At</th>
                                <th>Image</th>
                                <th>Name</th>
                                <th>Price</th>
                                <th>Category</th>
                                <th>Description</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {list.map((product, index) => (
                                <tr
                                    key={product.id || index}
                                    className={
                                        product.isDeleted
                                            ? "table-danger"
                                            : product.isVisible
                                                ? "table-success"
                                                : ""
                                    }
                                >
                                    <td>{product.createdAt || '-'}</td>

                                    <td>
                                        {product.image ? (
                                            <img
                                                src={product.image}
                                                alt="product"
                                                style={{ width: 36, height: 36 }}
                                                className='rounded-circle'
                                            />
                                        ) : '-'}
                                    </td>

                                    <td>{product.name || '-'}</td>
                                    <td>{product.price || '-'}</td>
                                    <td>{product.category || '-'}</td>

                                    <td style={{ maxWidth: 200 }}>
                                        {product.description || '-'}
                                    </td>

                                    <td>
                                        <div className='btn-group'>

                                            {/* ✏️ Edit */}
                                            {/* <button
                                                type='button'
                                                className='btn btn-sm btn-primary'
                                                onClick={() =>
                                                    navigate(`${ADMIN_ROUTE.PRODUCT_UPDATE}/${product.id}`)
                                                }
                                                disabled={product.isDeleted || product.isVisible}
                                            >
                                                <EditIcon fontSize='small' />
                                            </button> */}

                                            {/* 🗑 Delete / Restore */}
                                            {product.isDeleted ? (
                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-success"
                                                    onClick={() =>
                                                        dispatch(productRecover(product.id))
                                                    }
                                                >
                                                    <RestoreIcon fontSize="small" />
                                                </button>
                                            ) : (
                                                <button
                                                    type='button'
                                                    className='btn btn-sm btn-danger'
                                                    onClick={() =>
                                                        dispatch(productDelete(product.id))
                                                    }
                                                >
                                                    <DeleteIcon fontSize='small' />
                                                </button>
                                            )}

                                            {/* 👁 Show / Hide */}
                                            {product.isVisible ? (
                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-secondary"
                                                    onClick={() =>
                                                        dispatch(productHide(product.id))
                                                    }
                                                >
                                                    <VisibilityOffIcon fontSize="small" />
                                                </button>
                                            ) : (
                                                <button
                                                    type="button"
                                                    className="btn btn-sm btn-warning"
                                                    onClick={() =>
                                                        dispatch(productShow(product.id))
                                                    }
                                                    disabled={product.isDeleted}
                                                >
                                                    <VisibilityIcon fontSize="small" />
                                                </button>
                                            )}

                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
               
            )}
             </div>
             </div>
        </>
    );
}

export default ProductList;