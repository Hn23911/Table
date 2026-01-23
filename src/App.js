import "./App.css";
// import "bootstrap/dist/css/bootstrap.min.css";
import { useDispatch, useSelector } from "react-redux";
import React, { useState } from "react";
import { Trash2, Edit, Save, X } from "lucide-react";
import {
  addStudent,
  updateStudent,
  deleteStudent,
  deleteAllStudents,
  setEditingStudent,
} from "./redux/studentSlice";
import { parse } from "postcss";
// import { fireEvent } from "@testing-library/dom";

function App() {
  //lay ham dispatch de gui action den store
  const dispatch = useDispatch();
  const allStudents = useSelector((state) => state.students.list); //lay danh sach students tu store
  const editingStudent = useSelector((state) => state.students.editingStudent); //lay student dang chinh sua tu store
  const [selectedStudent, setSelectedStudent] = useState([]);
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    gradYear: new Date().getFullYear(),
    image: "",
  });

  const handleAddStudent = (newStudent) => {
    dispatch(addStudent(newStudent));
    setIsAdding(false);
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      gradYear: new Date().getFullYear(),
      image: "",
    });
  };

  const handleEditStudent = (updatedStudent) => {
    dispatch(updateStudent(updatedStudent));
    setEditingId(null);
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      gradYear: new Date().getFullYear(),
      image: "",
    });
  };

  const handleCardClick = (student) => {
    setEditingId(student.id);
    setIsAdding(false);
    setFormData({
      firstName: student.firstName,
      lastName: student.lastName,
      email: student.email,
      gradYear: student.gradYear,
      image: student.image,
    });
  };

  const handleDeleteStudent = (studentId) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      dispatch(deleteStudent(studentId));
    }
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedStudent(allStudents.map((s) => s.id));
    } else {
      setSelectedStudent([]);
    }
  };

  const handleSelectStudent = (studentId) => {
    if (selectedStudent.includes(studentId)) {
      setSelectedStudent(selectedStudent.filter((id) => id !== studentId));
    } else {
      setSelectedStudent([...selectedStudent, studentId]);
    }
  };

  const handleSaveRow = (studentId) => {
    if (
      !formData.firstName.trim() ||
      !formData.lastName.trim() ||
      !formData.email.trim()
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    if (!/\S+@\S+\.\S+/.test(formData.email)) {
      alert("Invalid email format");
      return;
    }

    if (isAdding) {
      handleAddStudent(formData);
    } else {
      handleEditStudent({ ...formData, id: studentId });
    }
  };

  const handleCancelRow = () => {
    setIsAdding(false);
    setEditingId(null);
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      gradYear: new Date().getFullYear(),
      image: "",
    });
  };

  const handleAddNewRow = () => {
    setIsAdding(true);
    setEditingId(null);
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      gradYear: new Date().getFullYear(),
      image: "",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="p-6 border-b border-gray-200 flex justify-between items-center">
            <h1 className="text-3xl font-bold text-gray-800">
              Student Management
            </h1>
            <div className="flex gap-3">
              <button
                onClick={handleAddNewRow}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                <Edit size={20} />
                Add New Student
              </button>
              <button
                onClick={() => {
                  if (
                    window.confirm("Are yousure you want to delete all data?")
                  ) {
                    dispatch(deleteAllStudents());
                  }
                }}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
              >
                <Trash2 size={20} />
                Delete All
              </button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-gray-700 border-collapse">
              <thead className="bg-gray-100">
                <tr className="hover:bg-gray-50 transition">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                    <input
                      type="checkbox"
                      onChange={handleSelectAll}
                      className="w-4 h-4 cursor-pointer"
                      checked={
                        selectedStudent.length === allStudents.length &&
                        allStudents.length > 0
                      }
                    />
                  </th>
                  <th className="w-16 px-4 py-3 border-b border-r border-gray-200">
                    ID
                  </th>
                  <th className="px-4 py-3 border-b border-r border-gray-200">
                    Full Name
                  </th>
                  <th className="px-4 py-3 border-b border-r border-gray-200">
                    Email
                  </th>
                  <th className="w-20 text-center px-4 py-3 border-b border-r border-gray-200">
                    Image
                  </th>
                  <th className="w-28 px-4 py-3 border-b border-r border-gray-200">
                    Graduation
                  </th>
                  <th className="w-28 text-center px-4 py-3 border-b border-gray-200">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {isAdding && ( //id button nen de vao table
                  <tr className="hover:bg-gray-50 transition">
                    <td className="px-4 py-3 text-center border-b">
                      <input
                        type="checkbox"
                        disabled
                        className="w-4 h-4"
                      />
                    </td>
                    <td className="px-4 py-3 border-b">New</td>
                    <td className="px-4 py-3 border-b font-medium">
                      <input
                        type="text"
                        placeholder="First Last"
                        value={`${formData.firstName} ${formData.lastName}`}
                        onChange={(e) => {
                          const parts = e.target.value.split(" ");
                          setFormData({
                            ...formData,
                            firstName: parts[0] || "",
                            lastName: parts.slice(1).join(" ") || "",
                          });
                        }}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                      />
                    </td>
                    <td className="px-4 py-3 border-b text-gray-600">
                      <input
                        type="email"
                        placeholder="Email"
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                      />
                    </td>
                    <td className="px-4 py-3 border-r border-gray-200">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => {
                          const file = e.target.files[0];
                          if (file) {
                            const reader = new FileReader();
                            reader.onloadend = () => {
                              setFormData({
                                ...formData,
                                image: reader.result,
                              });
                            };
                            reader.readAsDataURL(file);
                          }
                        }}
                        className="w-full text-xs"
                      />
                      {formData.image && (
                        <img
                          src={formData.image}
                          alt={`${formData.firstName} ${formData.lastName}`}
                          className="w-10 h-10 object-cover mt-2 rounded-full"
                          style={{ maxHeight: "100px", maxWidth: "100px" }}
                        />
                      )}
                    </td>
                    <td className="px-4 py-3 border-r border-gray-200">
                      <input
                        type="number"
                        value={formData.gradYear ?? ""}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            gradYear: parseInt(e.target.value) || new Date().getFullYear(),
                          })
                        }
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                      />
                    </td>
                    <td className="px-4 py-3 border-b">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => handleSaveRow(null)}
                          className="p-2 bg-red-400 text-white rounded-lg hover:bg-red-500"
                          title="Save Student"
                        >
                          <Save size={20} />
                        </button>
                        <button
                          onClick={handleCancelRow}
                          className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                          title="Cancel"
                        >
                          <X size={20} />
                        </button>
                      </div>
                    </td>
                  </tr>
                )}

                {allStudents.length === 0 && !isAdding ? (
                  <tr>
                    <td
                      colSpan="9"
                      className="px-6 py-4 text-center text-gray-500"
                    >
                      No students available.
                    </td>
                  </tr>
                ) : (
                  allStudents.map((student) =>
                    editingId === student.id ? (
                      <tr key={student.id} className="bg-yellow-50">
                        <td className="px-6 py-4">
                          <input
                            type="checkbox"
                            disabled
                            className="w-4 h-4 opacity-50"
                          />
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">
                          {student.id}
                        </td>
                        <td className="px-6 py-4 border-r border-gray-200">
                          <input
                            type="text"
                            value={`${formData.firstName} ${formData.lastName}`}
                            onChange={(e) => {
                              const parts = e.target.value.split(" ");
                              setFormData({
                                ...formData,
                                firstName: parts[0] || "",
                                lastName: parts.slice(1).join(" ") || "",
                              });
                            }}
                            className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                          />
                        </td>
                        <td className="px-6 py-4">
                          <input
                            type="email"
                            value={formData.email}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                email: e.target.value,
                              })
                            }
                            className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                          />
                        </td>
                        <td className="px-6 py-4 border-r border-gray-200">
                          <input
                            type="file"
                            // value={formData.image}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                image: e.target.files[0],
                              })
                            }
                            className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                          />
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">
                          <input
                            type="number"
                            value={formData.gradYear ?? ""}
                            onChange={(e) =>
                              setFormData({
                                ...formData,
                                gradYear: parseInt(e.target.value) || new Date().getFullYear(),
                              })
                            }
                            className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                          />
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2 justify-center">
                            <button
                              onClick={() => handleSaveRow(student.id)}
                              className="px-3 py-1.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                              title="Save Student"
                            >
                              <Save size={18} />
                            </button>
                            <button
                              onClick={handleCancelRow}
                              className="px-3 py-1.5 bg-gray-400 text-white rounded-lg hover:bg-gray-500 transition"
                              title="Cancel"
                            >
                              <X size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ) : (
                      <tr
                        key={student.id}
                        className="hover:bg-gray-50 transition"
                      >
                        <td className="px-6 py-4">
                          <input
                            type="checkbox"
                            checked={selectedStudent.includes(student.id)}
                            onChange={() => handleSelectStudent(student.id)}
                            className="w-4 h-4 cursor-pointer"
                          />
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">
                          {student.id}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">
                          {student.firstName} {student.lastName}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {student.email}
                        </td>
                        <td className="px-6 py-4">
                          <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                            <img
                              src={student.image}
                              alt={`${student.firstName} ${student.lastName}`}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.target.style.display = "none";
                                e.target.parentElement.innerHTML = `<span class="text-gray-500 text-xs">${student.firstName[0]}${student.lastName[0]}</span>`;
                              }}
                            />
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">
                          {student.gradYear}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex gap-2 justify-center">
                            <button
                              onClick={() => handleCardClick(student)}
                              className="p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                              title="Edit Student"
                            >
                              <Edit size={18} />
                            </button>
                            <button
                              onClick={() => handleDeleteStudent(student.id)}
                              className="p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
                              title="Delete Student"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ),
                  )
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
export default App;
