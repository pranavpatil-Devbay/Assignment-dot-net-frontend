import { useState, useEffect } from "react";
import axios from "axios";


const BASE_URL = "https://localhost:5000/api/product";


function ProductManagement() {
    const [products, setProducts] = useState([]);
    const [product, setProduct] = useState({ id: 0, name: "", price: 0 });


    useEffect(() => {
        loadProducts();
    }, [])

    // for get Product
    const loadProducts = async () => {
        const res = await axios.get(`${BASE_URL}`);
        setProducts(res.data);
    }

    //Dropdown change
    const productChanged = async (id) => {
        if (!id) {
            clearForm();
            return;
        }
        const res = await axios.get(`${BASE_URL}/${id}`);
        setProduct(res.data);
    }

    //Insert/Update
    const save = async () => {
        if (product.id && product.id > 0) {
            //update
            await axios.put(`${BASE_URL}`, product);
        }
        else {
            //Insert
            await axios.post(`${BASE_URL}`, product);
        }

        clearForm();
        loadProducts();
    }

    //Delete
    const deleteProduct = async (id) => {
        await axios.delete(`${BASE_URL}/${id}`);
        loadProducts();
    }

    const clearForm = () => {
        setProduct({ id: 0, name: "", price: 0 });
    }

    return (
        <div className="container-fluid mt-4 px-5">
            <h2 className="text-primary mb-4 ms-2">Product Management</h2>

            <div className="row">
                <div className="col-12">

                    <div className="card mb-4 shadow-sm">
                        <div className="card-body">
                            <h6 className="fw-bold mb-3">Select Product</h6>
                            <select
                                className="form-select w-50"
                                value={product.id || ""}
                                onChange={(e) => productChanged(e.target.value)}
                            >
                                <option value="">-- Select Product --</option>
                                {products.map((p) => (
                                    <option key={p.id} value={p.id}>
                                        {p.name}
                                    </option>
                                ))}
                            </select>
                        </div>
                    </div>

                    <div className="card mb-4 shadow-sm">
                        <div className="card-header fw-bold bg-light">Product Details</div>
                        <div className="card-body">
                            <div className="row mb-4">
                                <div className="col-md-6">
                                    <label className="fw-bold mb-2">Product Name</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Enter Product Name"
                                        value={product.name || ""}
                                        onChange={(e) =>
                                            setProduct({ ...product, name: e.target.value })
                                        }
                                    />
                                </div>

                                <div className="col-md-6">
                                    <label className="fw-bold mb-2">Price</label>
                                    <input
                                        type="number"
                                        className="form-control"
                                        placeholder="Enter Price"
                                        value={product.price || ""}
                                        onChange={(e) =>
                                            setProduct({ ...product, price: Number(e.target.value) })
                                        }
                                    />
                                </div>
                            </div>
                            <div className="d-flex">
                                <button className="btn btn-success px-4 me-2" onClick={save}>
                                    Save
                                </button>
                                <button className="btn btn-secondary px-4" onClick={clearForm}>
                                    Clear
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="card shadow-sm">
                        <div className="card-header fw-bold bg-light">Product List</div>
                        <div className="card-body p-0">
                            <div className="table-responsive">
                                <table className="table table-bordered table-striped mb-0 align-middle">
                                    <thead className="table-dark">
                                        <tr>
                                            <th>Id</th>
                                            <th>Name</th>
                                            <th>Price</th>
                                            <th style={{ width: "180px" }}>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {products.map((p) => (
                                            <tr key={p.id}>
                                                <td className="ps-3">{p.id}</td>
                                                <td>{p.name}</td>
                                                <td>{p.price}</td>
                                                <td>
                                                    <button
                                                        className="btn btn-warning btn-sm me-2 px-3"
                                                        onClick={() => setProduct(p)}
                                                    >
                                                        Edit
                                                    </button>
                                                    <button
                                                        className="btn btn-danger btn-sm px-3"
                                                        onClick={() => deleteProduct(p.id)}
                                                    >
                                                        Delete
                                                    </button>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );


}
export default ProductManagement;
