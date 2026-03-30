import { useState } from 'react'

const Form = ({ formData, onInputChange, onSubmit, isEditing }) => {
  return (
    <div className="form_section">
      <form onSubmit={onSubmit} className="char_form">
        <div className="inputs">
          <input
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={onInputChange}
          />
          <input
            name="age"
            type="number"
            placeholder="Age"
            value={formData.age}
            onChange={onInputChange}
          />
          <input
            name="job"
            placeholder="Job"
            value={formData.job}
            onChange={onInputChange}
          />
          <button type="submit" className="submit_btn">{isEditing? "Update" : "Add"}
          </button>
        </div>
        <input
          name="img"
          className="image_input"
          placeholder="Image URL"
          value={formData.img}
          onChange={onInputChange}
        />
      </form>
    </div>
  );
};

export default Form;