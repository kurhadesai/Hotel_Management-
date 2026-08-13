const express = require("express");
const { protect } = require("../middleware/auth");
const upload = require("../middleware/upload");
const { buildCrudController } = require("./crudFactory");

/**
 * Builds a standard router for a content model:
 *   GET    /            -> public, list all
 *   GET    /:id         -> public, get one
 *   POST   /            -> protected (admin), create
 *   PUT    /:id         -> protected (admin), update
 *   DELETE /:id         -> protected (admin), delete
 */
function buildCrudRouter(model, options = {}) {
  const router = express.Router();
  const controller = buildCrudController(model, options);
  const imageFields = options.imageFields || [];

  const uploadFields = imageFields.length
    ? upload.fields(imageFields.map((name) => ({ name, maxCount: 1 })))
    : (req, res, next) => next();

  router.get("/", controller.getAll);
  router.get("/:id", controller.getOne);
  router.post("/", protect, uploadFields, controller.create);
  router.put("/:id", protect, uploadFields, controller.update);
  router.delete("/:id", protect, controller.remove);

  return router;
}

module.exports = { buildCrudRouter };
