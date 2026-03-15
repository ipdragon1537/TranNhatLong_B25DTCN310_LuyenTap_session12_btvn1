let students = [
  {
    id: "SV001",
    name: "Nguyễn Văn An",
    age: 20,
    gpa: 8.5,
    status: "active",
    createdAt: Date.now(),
    updatedAt: Date.now(),
    deletedAt: null,
  },
  {
    id: "SV002",
    name: "Trần Thị Bình",
    age: 22,
    gpa: 6.2,
    status: "active",
    createdAt: Date.now(),
    updatedAt: Date.now(),
    deletedAt: null,
  },
  {
    id: "SV003",
    name: "Lê Hoàng Nam",
    age: 19,
    gpa: 9.1,
    status: "active",
    createdAt: Date.now(),
    updatedAt: Date.now(),
    deletedAt: null,
  },
  {
    id: "SV004",
    name: "Phạm Gia Huy",
    age: 25,
    gpa: 2.8,
    status: "inactive",
    createdAt: Date.now(),
    updatedAt: Date.now(),
    deletedAt: Date.now(),
  },
  {
    id: "SV005",
    name: "Đỗ Minh Quân",
    age: 18,
    gpa: 0.0,
    status: "active",
    createdAt: Date.now(),
    updatedAt: Date.now(),
    deletedAt: null,
  },
  {
    id: "SV006",
    name: "Hoàng Thị Mai",
    age: 23,
    gpa: 7.4,
    status: "inactive",
    createdAt: Date.now(),
    updatedAt: Date.now(),
    deletedAt: Date.now(),
  },
  {
    id: "SV007",
    name: "Bùi Thanh Đạt",
    age: 21,
    gpa: 3.5,
    status: "active",
    createdAt: Date.now(),
    updatedAt: Date.now(),
    deletedAt: null,
  },
  {
    id: "SV008",
    name: "Võ Anh Tuấn",
    age: 24,
    gpa: 5.9,
    status: "active",
    createdAt: Date.now(),
    updatedAt: Date.now(),
    deletedAt: null,
  },
];
function isEmpty(value) {
  return value == null || String(value).trim() === "";
}
function normalizeName(name) {
  return name
    .trim()
    .toLowerCase()
    .split(" ")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}
function inputField({
  message,
  type = "string",
  required = true,
  min = -Infinity,
  max = Infinity,
}) {
  while (true) {
    let value = prompt(message);
    if (value === null) return null;
    value = value.trim();
    if (required && value === "") {
      alert("Không được để trống!");
      continue;
    }
    if (!required && value === "") return null;
    if (type === "number") {
      const num = Number(value);
      if (isNaN(num) || num < min || num > max) {
        alert(`Nhập số từ ${min} đến ${max}`);
        continue;
      }
      return num;
    }
    if (type === "status") {
      value = value.toLowerCase();
      if (value === "active" || value === "inactive") return value;
      alert("Chỉ được nhập active hoặc inactive!");
      continue;
    }
    return value;
  }
}
function createStudent() {
  let id = inputField({ message: "Nhập ID:" });
  if (!id) return;
  id = id.toUpperCase();

  if (students.some((s) => s.id === id)) {
    alert("ID đã tồn tại!");
    return;
  }

  let name = inputField({ message: "Nhập họ tên:" });
  name = normalizeName(name);

  const age = inputField({
    message: "Nhập tuổi (16-60):",
    type: "number",
    min: 16,
    max: 60,
  });
  if (age == null) return;

  const gpa = inputField({
    message: "Nhập GPA (0-10):",
    type: "number",
    min: 0,
    max: 10,
  });
  if (gpa == null) return;

  const status = inputField({
    message: "Status (active/inactive):",
    type: "status",
  });
  if (!status) return;

  const now = Date.now();

  students.push({
    id,
    name,
    age,
    gpa,
    status,
    createdAt: now,
    updatedAt: now,
    deletedAt: status === "inactive" ? now : null,
  });

  alert("Thêm thành công!");
}

function updateStudent() {
  const id = inputField({ message: "Nhập ID cần cập nhật:" });
  if (!id) return;

  const student = students.find((s) => s.id === id.toUpperCase());
  if (!student) return alert("Không tìm thấy!");
  if (student.deletedAt !== null)
    return alert("Không thể cập nhật sinh viên đã xóa mềm!");

  let name = inputField({
    message: `Tên mới (${student.name}) - Enter bỏ qua:`,
    required: false,
  });

  if (name !== null) {
    student.name = normalizeName(name);
  }

  let age = inputField({
    message: `Tuổi mới (${student.age}) - Enter bỏ qua:`,
    type: "number",
    min: 16,
    max: 60,
    required: false,
  });
  if (age !== null) student.age = age;

  let gpa = inputField({
    message: `GPA mới (${student.gpa}) - Enter bỏ qua:`,
    type: "number",
    min: 0,
    max: 10,
    required: false,
  });
  if (gpa !== null) student.gpa = gpa;

  let status = inputField({
    message: `Status mới (${student.status}) - Enter bỏ qua:`,
    type: "status",
    required: false,
  });

  if (status !== null) {
    student.status = status;
    student.deletedAt = status === "inactive" ? Date.now() : null;
  }

  student.updatedAt = Date.now();
  alert("Cập nhật thành công!");
}

function softDelete() {
  const id = inputField({ message: "Nhập ID cần xóa mềm:" });
  if (!id) return;

  const student = students.find((s) => s.id === id.toUpperCase());
  if (!student) return alert("Không tìm thấy!");
  if (student.deletedAt !== null) return alert("Sinh viên đã bị xóa!");

  student.status = "inactive";
  student.deletedAt = Date.now();
  student.updatedAt = Date.now();

  alert("Đã xóa mềm!");
}

function restoreStudent() {
  const id = inputField({ message: "Nhập ID cần khôi phục:" });
  if (!id) return;

  const student = students.find((s) => s.id === id.toUpperCase());
  if (!student) return alert("Không tìm thấy!");
  if (student.deletedAt === null) return alert("Sinh viên đang active!");
  student.status = "active";
  student.deletedAt = null;
  student.updatedAt = Date.now(); 
  alert("Khôi phục thành công!");
}

function viewStudents() {
  let data = students.slice();

  const keyword = inputField({
    message: "Tìm tên (Enter bỏ qua):",
    required: false,
  });
  if (keyword)
    data = data.filter((s) =>
      s.name.toLowerCase().includes(keyword.toLowerCase()),
    );
  const statusFilter = inputField({
    message: "Lọc status (active/inactive - Enter bỏ qua):",
    required: false,
  });

  if (statusFilter === "active" || statusFilter === "inactive")
    data = data.filter((s) => s.status === statusFilter);

  const sort = inputField({
    message: "Sort GPA (asc/desc - Enter bỏ qua):",
    required: false,
  });

  if (sort === "asc") data.sort((a, b) => a.gpa - b.gpa);
  if (sort === "desc") data.sort((a, b) => b.gpa - a.gpa);

  console.table(data);
}

function analytics() {
  const active = students.filter((s) => s.status === "active");

  const avg =
    active.length > 0
      ? active.reduce((sum, s) => sum + s.gpa, 0) / active.length
      : 0;

  console.log("Tổng:", students.length);
  console.log("Active:", active.length);
  console.log("Inactive:", students.length - active.length);
  console.log("GPA TB:", avg.toFixed(2));

  console.log("Top 5 GPA:");
  console.table(
    students
      .slice()
      .sort((a, b) => b.gpa - a.gpa)
      .slice(0, 5),
  );
}

function showMenu() {
  return prompt(`
1. Thêm
2. Sửa
3. Xóa mềm
4. Khôi phục
5. Xem
6. Thống kê
7. Thoát
Chọn:
`);
}

let choice;
do {
  choice = showMenu();

  switch (choice) {
    case "1":
      createStudent();
      break;
    case "2":
      updateStudent();
      break;
    case "3":
      softDelete();
      break;
    case "4":
      restoreStudent();
      break;
    case "5":
      viewStudents();
      break;
    case "6":
      analytics();
      break;
    case "7":
      alert("Tạm biệt!");
      break;
    default:
      alert("Sai lựa chọn!");
  }
} while (choice !== "7");
