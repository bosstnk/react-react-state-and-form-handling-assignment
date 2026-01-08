import { useState } from "react";
function ProductForm() {
  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState({});
  const validateEmail = (email) => {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(email);
  };
  const validateForm = () => {
    const newErrors = {};
    let isValid = true;
    if (!name) {
      newErrors.name = "Name is required.";
      isValid = false;
    }
    if (!image) {
      newErrors.image = "Image is required.";
      isValid = false;
    }
    if (!price) {
      newErrors.price = "Price is required.";
      isValid = false;
    } else if (price < 0) {
      newErrors.price = "Price cannot be less than 0.";
      isValid = false;
    }
    if (!description) {
      newErrors.description = "Description is required.";
      isValid = false;
    }
    if (!email) {
      newErrors.email = "Email is required.";
      isValid = false;
    } else if (!validateEmail(email)) {
      newErrors.email = "Invalid email format.";
      isValid = false;
    }
    setErrors(newErrors);
    return isValid;
  };
  const handleSubmit = (event) => {
    event.preventDefault();
    if (validateForm()) {
      const data = {
        name: name,
        image: image,
        price: price,
        description: description,
        email: email,
      };
      alert(JSON.stringify(data));
    }
  };
  return (
    <form className="post-form" onSubmit={handleSubmit}>
      <h1>Create Product Form</h1>
      <div className="input-container">
        <label>
          Name
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter name here"
            onChange={(event) => {
              setName(event.target.value);
            }}
          />
        </label>
        {errors.name && <span className="error-message ">{errors.name}</span>}
      </div>
      <div className="input-container">
        <label>
          Image Url
          <input
            id="image"
            name="image"
            type="text"
            placeholder="Enter image url here"
            onChange={(event) => {
              setImage(event.target.value);
            }}
          />
        </label>
        {errors.image && <span className="error-message ">{errors.image}</span>}
      </div>
      <div className="input-container">
        <label>
          Price
          <input
            id="price"
            name="price"
            type="number"
            placeholder="Enter price here"
            onChange={(event) => {
              setPrice(event.target.value);
            }}
          />
        </label>
        {errors.price && <span className="error-message ">{errors.price}</span>}
      </div>
      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            type="text"
            placeholder="Enter description here"
            onChange={(event) => {
              setDescription(event.target.value);
            }}
            rows={4}
            cols={30}
          />
        </label>
        {errors.description && (
          <span className="error-message ">{errors.description}</span>
        )}
      </div>
      <div className="input-container">
        <label>
          User's email
          <input
            id="email"
            name="email"
            type="text"
            placeholder="Enter your email here"
            onChange={(event) => {
              setEmail(event.target.value);
            }}
          />
        </label>
        {errors.email && <span className="error-message ">{errors.email}</span>}
      </div>
      <div className="form-actions">
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default ProductForm;
