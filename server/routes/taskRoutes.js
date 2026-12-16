const express = require("express");
const { body, param, validationResult } = require("express-validator");
const {
  getTasks,
  createTask,
  updateTask,
  deleteTask
} = require("../controllers/taskController");

const router = express.Router();

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: "Please correct the submitted data",
      errors: errors.array().map((item) => item.msg)
    });
  }
  next();
};

const taskRules = [
  body("title").trim().isLength({ min: 3, max: 100 })
    .withMessage("Title must be between 3 and 100 characters"),
  body("description").optional().isString().isLength({ max: 500 })
    .withMessage("Description cannot exceed 500 characters"),
  body("priority").optional().isIn(["Low", "Medium", "High"])
    .withMessage("Priority must be Low, Medium or High"),
  body("status").optional().isIn(["Pending", "In Progress", "Completed"])
    .withMessage("Status must be Pending, In Progress or Completed"),
  body("dueDate").optional({ nullable: true, checkFalsy: true }).isISO8601()
    .withMessage("Due date must be a valid date")
];

router.get("/", getTasks);
router.post("/", taskRules, validate, createTask);
router.put("/:id", [
  param("id").isMongoId().withMessage("Invalid task ID"),
  body("title").optional().trim().isLength({ min: 3, max: 100 })
    .withMessage("Title must be between 3 and 100 characters"),
  body("description").optional().isString().isLength({ max: 500 })
    .withMessage("Description cannot exceed 500 characters"),
  body("priority").optional().isIn(["Low", "Medium", "High"])
    .withMessage("Priority must be Low, Medium or High"),
  body("status").optional().isIn(["Pending", "In Progress", "Completed"])
    .withMessage("Invalid task status"),
  body("dueDate").optional({ nullable: true, checkFalsy: true }).isISO8601()
    .withMessage("Due date must be a valid date")
], validate, updateTask);
router.delete("/:id", [
  param("id").isMongoId().withMessage("Invalid task ID")
], validate, deleteTask);

module.exports = router;
