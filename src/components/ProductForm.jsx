import { useState } from "react";

function ProductForm() {
  const [formData,setFormData] = useState({name:"",image:"",price:"",description:"",email:""})
  const [invalidForm,setInvalidForm] = useState({name:"",image:"",price:"",description:"",email:""})

  function handleChange(event) {
    setFormData({...formData,[event.target.name]:event.target.value})
    console.log(formData)
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }
  

  function isValidForm () {
    let errors = {}
    let isValid = true

    if (!formData.name) {
      errors.name = "Name is required."
      isValid = false
    }

    if (!formData.image) {
      errors.image = "Image is required."
      isValid = false
    }

    if (!formData.price) {
      errors.price = "Price is required."
      isValid = false
    } else if (formData.price < 0) {
      errors.price = "Price cannot be less than 0."
      isValid = false
    }

    if (!formData.description) {
      errors.description = "Description is required."
      isValid = false
    }

    if (!formData.email) {
      errors.email = "Email is required"
      isValid = false
    } else if (!isValidEmail(formData.email)) {
      errors.email = "Invalid email format."
      isValid = false
    }

    setInvalidForm(errors)
    return isValid
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (!isValidForm()) {
      return;
    }

    alert(JSON.stringify(formData))
  }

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
            value={formData.name}
            onChange={handleChange}
          />
          {invalidForm.name && <div className="errorText">{invalidForm.name}</div>}
        </label>
      </div>
      <div className="input-container">
        <label>
          Image Url
          <input
            id="image"
            name="image"
            type="text"
            placeholder="Enter image url here"
            value={formData.image}
            onChange={handleChange}
          />
        </label>
        {invalidForm.image && <div className="errorText">{invalidForm.image}</div>}
      </div>
      <div className="input-container">
        <label>
          Price
          <input
            id="price"
            name="price"
            type="number"
            placeholder="Enter price here"
            value={formData.price}
            onChange={handleChange}
          />
        </label>
        {invalidForm.price && <div className="errorText">{invalidForm.price}</div>}
      </div>
      <div className="input-container">
        <label>
          Description
          <textarea
            id="description"
            name="description"
            type="text"
            placeholder="Enter description here"
            value={formData.description}
            onChange={handleChange}
            rows={4}
            cols={30}
          />
        </label>
        {invalidForm.description && <div className="errorText">{invalidForm.description}</div>}
      </div>
      <div className="input-container">
        <label>
          User's email
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter your email here"
            value={formData.email}
            onChange={handleChange}
          />
        </label>
        {invalidForm.email && <div className="errorText">{invalidForm.email}</div>}
      </div>
      <div className="form-actions">
        <button type="submit">Create</button>
      </div>
    </form>
  );
}

export default ProductForm;
