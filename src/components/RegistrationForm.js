
import React, { useState } from "react";

function RegistrationForm() {
  const [formData, setFormData] = useState({
    name: "",
    dob: "",
    email: "",
    phone: "",
    dept: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // simple demo validation
    if (!formData.name || !formData.email || !formData.dept) {
      alert("Please fill name, email and department.");
      return;
    }
    alert("Form submitted:\n" + JSON.stringify(formData, null, 2));
    // clear (optional)
    setFormData({ name: "", dob: "", email: "", phone: "", dept: "" });
  };

  return (
    <div className="container mt-4" style={{ maxWidth: 600 }}>
      <h3 className="mb-3">Registration Form</h3>
      <form onSubmit={handleSubmit} noValidate>
        <div className="mb-3">
          <label htmlFor="name" className="form-label">Name</label>
          <input id="name" name="name" value={formData.name}
                 onChange={handleChange} className="form-control" type="text" required />
        </div>

        <div className="mb-3">
          <label htmlFor="dob" className="form-label">Date of Birth</label>
          <input id="dob" name="dob" value={formData.dob}
                 onChange={handleChange} className="form-control" type="date" />
        </div>

        <div className="mb-3">
          <label htmlFor="email" className="form-label">Email</label>
          <input id="email" name="email" value={formData.email}
                 onChange={handleChange} className="form-control" type="email" required />
        </div>

        <div className="mb-3">
          <label htmlFor="phone" className="form-label">Phone Number</label>
          <input id="phone" name="phone" value={formData.phone}
                 onChange={handleChange} className="form-control" type="tel" />
        </div>

        <div className="mb-3">
          <label htmlFor="dept" className="form-label">Department</label>
          <select id="dept" name="dept" value={formData.dept}
                  onChange={handleChange} className="form-select" required>
            <option value="">-- Select Department --</option>
            <option value="CSE">Computer Science</option>
            <option value="ECE">Electronics</option>
            <option value="EEE">Electrical</option>
            <option value="MECH">Mechanical</option>
          </select>
        </div>

        <button type="submit" className="btn btn-primary">Register</button>
      </form>
    </div>
  );
}

export default RegistrationForm;
