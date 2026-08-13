const fs = require("fs");
const path = require("path");
const asyncHandler = require("./asyncHandler");

const uploadsDir = path.join(__dirname, "..", "uploads");

const removeFile = (filePath) => {
  if (!filePath) return;
  // filePath is stored like "/uploads/xyz.jpg"
  const fileName = path.basename(filePath);
  const fullPath = path.join(uploadsDir, fileName);
  fs.unlink(fullPath, (err) => {
    if (err && err.code !== "ENOENT") {
      console.warn(`Could not remove file ${fullPath}:`, err.message);
    }
  });
};

/**
 * Builds a standard set of CRUD controllers for a simple Sequelize model.
 *
 * @param {Model} model - Sequelize model
 * @param {Object} options
 * @param {string[]} options.imageFields - field names on the model that store an uploaded image path
 * @param {string[]} options.requiredFields - field names required on create
 * @param {[string, string][]} options.order - Sequelize order clause, default [["id", "DESC"]]
 */
function buildCrudController(model, options = {}) {
  const imageFields = options.imageFields || [];
  const requiredFields = options.requiredFields || [];
  const order = options.order || [["id", "DESC"]];

  const applyUploadedFiles = (body, files) => {
    if (!files) return body;
    imageFields.forEach((field) => {
      if (files[field] && files[field][0]) {
        body[field] = `/uploads/${files[field][0].filename}`;
      }
    });
    return body;
  };

  const getAll = asyncHandler(async (req, res) => {
    const items = await model.findAll({ order });
    res.json({ success: true, count: items.length, data: items });
  });

  const getOne = asyncHandler(async (req, res) => {
    const item = await model.findByPk(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Record not found" });
    }
    res.json({ success: true, data: item });
  });

  const create = asyncHandler(async (req, res) => {
    const missing = requiredFields.filter((f) => !req.body[f] && !(req.files && req.files[f]));
    if (missing.length) {
      return res.status(400).json({
        success: false,
        message: `Missing required field(s): ${missing.join(", ")}`,
      });
    }

    const body = applyUploadedFiles({ ...req.body }, req.files);
    const item = await model.create(body);
    res.status(201).json({ success: true, message: "Created successfully", data: item });
  });

  const update = asyncHandler(async (req, res) => {
    const item = await model.findByPk(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Record not found" });
    }

    // Remove old images that are being replaced
    if (req.files) {
      imageFields.forEach((field) => {
        if (req.files[field] && req.files[field][0] && item[field]) {
          removeFile(item[field]);
        }
      });
    }

    const body = applyUploadedFiles({ ...req.body }, req.files);
    await item.update(body);
    res.json({ success: true, message: "Updated successfully", data: item });
  });

  const remove = asyncHandler(async (req, res) => {
    const item = await model.findByPk(req.params.id);
    if (!item) {
      return res.status(404).json({ success: false, message: "Record not found" });
    }

    imageFields.forEach((field) => {
      if (item[field]) removeFile(item[field]);
    });

    await item.destroy();
    res.json({ success: true, message: "Deleted successfully" });
  });

  return { getAll, getOne, create, update, remove };
}

module.exports = { buildCrudController, removeFile };
