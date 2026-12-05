// ملف الإعداد المشترك لـ Axios.
// كل ملفات الـ services في المشروع بتستورد منه، فعنوان السيرفر بيتكتب في مكان واحد بس.
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3001", // عنوان JSON Server
  timeout: 8000, // لو السيرفر ماردش في 8 ثواني الطلب بيفشل
});

export default api;