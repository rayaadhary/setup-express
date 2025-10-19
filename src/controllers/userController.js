const userService = require("../services/userService");
const asyncHandler = require("../middleware/asyncHandler");

exports.getAll = asyncHandler(async (req, res) => {
  const users = await userService.getAll()
  res.json(users)
})

exports.getById = asyncHandler(async (req, res) => {
  const user = await userService.getById(parseInt(req.params.id));
  if (!user) {
    const err = new Error("User not found");
    err.status = 404;
    throw err;
  }
  res.json(user);
});

exports.create = asyncHandler(async (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    const err = new Error("Name & email required");
    err.status = 400;
    throw err;
  }
  const newUser = await userService.create({ name, email });
  res.status(201).json(newUser);
});

exports.update = asyncHandler(async (req, res) => {
  const updated = await userService.update(parseInt(req.params.id), req.body);
  if (!updated) {
    const err = new Error("User not found");
    err.status = 404;
    throw err;
  }
  res.json(updated);
});

exports.delete = asyncHandler(async (req, res) => {
  const deleted = await userService.delete(parseInt(req.params.id));
  if (!deleted) {
    const err = new Error("User not found");
    err.status = 404;
    throw err;
  }
  res.json({ message: "User deleted" });
});
