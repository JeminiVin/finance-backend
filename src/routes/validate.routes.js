import validate from "../middleware/validate.middleware.js";
import { recordSchema } from "../validators/record.validator.js";

router.post(
  "/",
  authMiddleware,
  allowRoles("admin", "analyst"),
  validate(recordSchema),
  createRecord
);
export default router;