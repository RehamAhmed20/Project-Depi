// MEMBER 5 - places suggested by normal users.
// The status is ALWAYS "pending" here: the user can never choose it.
// Only the admin (dashboard) can change it to approved / rejected.
import api from "./api";

export const getMySubmissions = (userId) =>
  api.get("/places", { params: { submittedBy: userId } }).then((r) => r.data);

export const submitPlace = (data, userId) =>
  api
    .post("/places", {
      ...data,
      status: "pending",
      submittedBy: userId,
      rating: null,
      reviewCount: 0,
    })
    .then((r) => r.data);
