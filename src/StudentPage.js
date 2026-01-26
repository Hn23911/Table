import React, { useMemo, useState, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import "./App.css";
// import "bootstrap/dist/css/bootstrap.min.css";
import { Trash2, Edit, Save, X} from "lucide-react";
import {
  TablePagination,
} from '@mui/material'
import {
  addStudent,
  updateStudent,
  deleteStudent,
  deleteAllStudents,
  setEditingStudent,
} from "./redux/studentSlice";
// import { set } from "react-hook-form";

function StudentPage() {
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

  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(5)

  useEffect(() => {
    if (rowsPerPage === -1 ) {
      setPage(0)
      return
    }

    const maxPage = Math.max(
      0,
      Math.ceil(allStudents.length / rowsPerPage) -1
    )

    if (page > maxPage) {
      setPage(maxPage)
    }
  }, [allStudents.length, rowsPerPage, page])

  const handleChangePage = (event, newPage) => {
    setPage(newPage)
  }

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10))
    setPage(0)
  }

  const visibleRows = useMemo(() => {
    if (rowsPerPage === -1) return allStudents

    return allStudents.slice(
      page * rowsPerPage,
      page * rowsPerPage + rowsPerPage
    )
  }, [allStudents, page, rowsPerPage])

  // tinh toan so hang trong trang nhay layout
  const emptyRows = 
    rowsPerPage > 0
      ? Math.max(0, (1 + page) * rowsPerPage - allStudents.length)
      : 0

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
      setSelectedStudent(visibleRows.map((s) => s.id));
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
    <div className="w-screen min-h-screen">
      <div className="bg-white w-full min-h-screen">
        {/* header */}
        <div className="bg-white w-full border-8 border-blue-600">
          <div className="flex items-center justify-between px-6 py-4 border-b">
            <h1 className="text-2xl font-bold">
              Student Management
            </h1>
            <div className="flex justify-between items-center">
              <button
                onClick={handleAddNewRow}
                className="px-4 py-2 bg-blue-600 text-white rounded"
              >
                <Edit size={20} />
                Add New Student
              </button>
              <button
                onClick={() => {
                  if (
                    window.confirm("Are yousure you want to delete all data?")
                  ) {
                    dispatch(deleteAllStudents())
                  }
                }}
                className="px-4 py-2 bg-red-600 text-white rounded"
              >
                <Trash2 size={20} />
                Delete All
              </button>
            </div>
          </div>
          {/* table */}
          <div className="w-full overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr className="hover:bg-gray-50 transition">
                  <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700">
                    <input
                      type="checkbox"
                      onChange={handleSelectAll}
                      className="w-4 h-4 cursor-pointer"
                      checked={
                        visibleRows.length > 0 &&
                        selectedStudent.length === visibleRows.length 
                      }
                    />
                  </th>
                  <th className="w- px-4 py-3 border-b border-r border-gray-200">
                    ID
                  </th>
                  <th className="px- py-3 border-b border-r border-gray-200">
                    Full Name
                  </th>
                  <th className="px- py-3 border-b border-r border-gray-200">
                    Email
                  </th>
                  <th className="w-20 text-center px-4 py-3 border-b border-r border-gray-200">
                    Image
                  </th>
                  <th className="w- px-4 py-3 border-b border-r border-gray-200">
                    Graduation
                  </th>
                  <th className="w- text-center px-4 py-3 border-b border-gray-200">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {isAdding && ( //id button checkbox nen de vao table
                  <tr className="hover:bg-gray-50 transition">
                    <td className="px-4 py-3 text-center border-r border-gray-200">
                      <input
                        type="checkbox"
                        disabled
                        className="w-4 h-4"
                      />
                    </td>
                    <td className="px-4 py-3 border-r border-gray-200">New</td>
                    <td className="px-4 py-3 border-r border-gray-200">
                      <input
                        type="text"
                        placeholder="First Last"
                        value={`${formData.firstName} ${formData.lastName}`}
                        onChange={(e) => {
                          const parts = e.target.value.split(" ")
                          setFormData({
                            ...formData,
                            firstName: parts[0] || "",
                            lastName: parts.slice(1).join(" ") || "",
                          });
                        }}
                        className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                      />
                    </td>
                    <td className="px-4 py-3 border-r border-gray-200 text-gray-600">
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
                              })
                            }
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
                    <td className="px-4 py-3">
                      <div className="flex justify-center gap-2">
                        <button
                          onClick={() => handleSaveRow(null)}
                          className="p-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700"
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
                      colSpan={8}
                      className="px-6 py-4 text-center text-gray-500"
                    >
                      No students available.
                    </td>
                  </tr>
                ) : (
                  visibleRows.map((student) =>
                    editingId === student.id ? (
                      <tr key={student.id} className="bg-yellow-50">
                        <td className="px-6 py-4 border-r border-gray-200">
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
                              const parts = e.target.value.split(" ")
                              setFormData({
                                ...formData,
                                firstName: parts[0] || "",
                                lastName: parts.slice(1).join(" ") || "",
                              });
                            }}
                            className="w-full px-2 py-1 border border-gray-300 rounded text-sm"
                          />
                        </td>
                        <td className="px-6 py-4 border-r border-gray-200">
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
                            onChange={(e) => {
                              const file = e.target.files[0]
                              if (file) {
                                const reader = new FileReader()
                                reader.onloadend = () => {
                                  setFormData({
                                    ...formData,
                                    image: reader.result,
                                  })
                                }
                                reader.readAsDataURL(file)
                              }
                            }}
                            className="w-full text-xs"
                          />
                          {formData.image && (
                            <img
                              src={formData.image}
                              alt={`${formData.firstName} ${formData.lastName}`}
                              className="w-10 h-10 object-cover mt-2 rounded-full"
                              />
                          )}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900 border-r border-gray-200">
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
                        <td className="px-6 py-4 border-r border-gray-200">
                          <input
                            type="checkbox"
                            checked={selectedStudent.includes(student.id)}
                            onChange={() => handleSelectStudent(student.id)}
                            className="w-4 h-4 cursor-pointer"
                          />
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900 border-r border-gray-200">
                          {student.id}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900 border-r border-gray-200">
                          {student.firstName} {student.lastName}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600 border-r border-gray-200">
                          {student.email}
                        </td>
                        <td className="px-6 py-4 border-r border-gray-200">
                          <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center overflow-hidden">
                            <img
                              src={student.image}
                              alt={`${student.firstName} ${student.lastName}`}
                              className="w-full h-full object-cover"
                              onError={(e) => {
                                e.target.style.display = "none"
                                e.target.parentElement.innerHTML = `<span class="text-gray-500 text-xs">${student.firstName[0]}${student.lastName[0]}</span>`;
                              }}
                            />
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900 border-r border-gray-200">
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
            <div style={{ display: "flex", justifyContent: "flex-end"}}>
              <TablePagination
                rowsPerPageOptions={[2, 5, 10, 25]}
                count={allStudents.length}
                rowsPerPage={rowsPerPage}
                page={page}
                onPageChange={handleChangePage}
                onRowsPerPageChange={handleChangeRowsPerPage}/>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentPage
