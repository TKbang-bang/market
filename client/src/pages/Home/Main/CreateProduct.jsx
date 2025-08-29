import React, { useState } from "react";
import "./main.css";
import { createProduct } from "../../../services/products.service";

function CreateProduct() {
  const [file, setFile] = useState(false);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (!file) throw new Error("Please add an image");
      if (!name) throw new Error("Please add a name");
      if (!price) throw new Error("Please add a price");
      if (!stock) throw new Error("Please add a stock");

      const formData = new FormData();
      formData.append("image", document.getElementById("file").files[0]);
      formData.append("name", name);
      formData.append("price", price);
      formData.append("stock", stock);

      const data = await createProduct(formData);
      if (!data.ok) throw new Error(data.message);

      alert(data.message);
      return window.location.reload();
    } catch (error) {
      console.log(error.response ? error.response.data : error);
    }
  };

  return (
    <main className="create">
      <form onSubmit={handleSubmit}>
        <div className="field_container file_container">
          <input
            type="file"
            id="file"
            onChange={(e) => setFile(URL.createObjectURL(e.target.files[0]))}
          />

          <article className="image_container">
            {file ? (
              <>
                <img src={file} alt="" />
                <div className="btns">
                  <label className="edit" htmlFor="file">
                    Edit
                  </label>
                  <label
                    className="del"
                    onClick={() => (
                      setFile(false),
                      (document.getElementById("file").value = "")
                    )}
                  >
                    Del
                  </label>
                </div>
              </>
            ) : (
              <label htmlFor="file">
                <span>+</span>
                <p>Add image</p>
              </label>
            )}
          </article>
        </div>

        <div className="field_container">
          <input
            type="text"
            id="name"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className="field_container">
          <input
            type="number"
            id="price"
            placeholder="Price"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </div>

        <div className="field_container">
          <input
            type="number"
            id="stock"
            placeholder="Stock"
            value={stock}
            onChange={(e) => setStock(e.target.value)}
          />
        </div>

        <button type="submit">Create product</button>
      </form>
    </main>
  );
}

export default CreateProduct;
