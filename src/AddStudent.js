import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { cancelEdit } from "../redux/studentSlice";
import { Save, X } from "lucide-react";
import "./App.js";

export default function AddStudent({ addStudent, editStudent }) {
  const dispatch = useDispatch();
  const editingStudent = useSelector((state) => state.students.editingStudent);
  
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState("");
  const [gradYear, setGradYear] = useState(new Date().getFullYear());
  const [image, setImage] = useState("");

  const validateEmail = (value) => {
    const emailPattern = /\S+@\S+\.\S+/;
    return emailPattern.test(value);
  };

  const onSubmit = (e) => {
    e.preventDefault();

    if (!firstName.trim()) {
      alert("First name is required");
      return;
    }
    if (!lastName.trim()) {
      alert("Last name is required");
      return;
    }
    if (!email.trim()) {
      setEmailError("Email is required");
      return;
    }
    if (!validateEmail(email)) {
      setEmailError("Invalid email format");
      return;
    }

    const studentData = {
      firstName,
      lastName,
      email,
      gradYear: parseInt(gradYear),
      image: image || "images/default.jpg",
    };

    if (editingStudent) {
      editStudent({ ...studentData, id: editingStudent.id });
    } else {
      addStudent(studentData);
    }
    
    // Reset form
    setFirstName("");
    setLastName("");
    setEmail("");
    setEmailError("");
    setGradYear(new Date().getFullYear());
    setImage("");
  };

  useEffect(() => {
    if (editingStudent) {
      setFirstName(editingStudent.firstName);
      setLastName(editingStudent.lastName);
      setEmail(editingStudent.email);
      setGradYear(editingStudent.gradYear);
      setImage(editingStudent.image);
      setEmailError("");
    } else {
      setFirstName("");
      setLastName("");
      setEmail("");
      setGradYear(new Date().getFullYear());
      setImage("");
      setEmailError("");
    }
  }, [editingStudent]);

  const handleCancel = () => {
    dispatch(cancelEdit());
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6 max-w-lg mx-auto">
      <h4 className="text-xl font-bold mb-6">
        {editingStudent ? "Edit Student" : "Add New Student"}
      </h4>
      <form onSubmit={onSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <input
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="First Name"
              className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <input
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Last Name"
              className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div>
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setEmailError("");
            }}
            placeholder="Email"
            className={`w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500 ${
              emailError ? 'border-red-500' : ''
            }`}
          />
          {emailError && <p className="text-red-500 text-xs mt-1">{emailError}</p>}
        </div>

        <div>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files[0];
              if (file) {
                const reader = new FileReader();
                reader.onloadend = () => {
                  setImage(reader.result);
                };
                reader.readAsDataURL(file);
              }
            }}
            className="w-full px-3 py-2 border rounded"
          />
          {image && (
            <img
              src={image}
              alt="Preview"
              className="mt-2 rounded"
              style={{ maxHeight: "100px", maxWidth: "100px" }}
            />
          )}
        </div>

        <div>
          <input
            type="number"
            value={gradYear}
            onChange={(e) => setGradYear(e.target.value)}
            placeholder="Graduation Year"
            className="w-full px-3 py-2 border rounded focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex gap-4 pt-4">
          <button
            type="submit"
            className="flex-1 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 flex items-center justify-center gap-2"
          >
            <Save size={18} />
            {editingStudent ? "Update" : "Add Student"}
          </button>
          {editingStudent && (
            <button
              type="button"
              onClick={handleCancel}
              className="flex-1 px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 flex items-center justify-center gap-2"
            >
              <X size={18} />
              Cancel
            </button>
          )}
        </div>
      </form>
    </div>
  );
}