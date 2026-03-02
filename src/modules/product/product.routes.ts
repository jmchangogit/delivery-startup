import { Router } from "express";
import { productController } from "./product.controller";
import { authenticate, authorize } from "../../middlewares/auth.middleware";

const router = Router();

router.use(authenticate);

// 🔒 Solo OWNER y MANAGER pueden crear
router.post("/", authorize("OWNER", "MANAGER"), productController.create);

// 🔒 Todos pueden ver productos del restaurante
router.get("/", authorize("OWNER", "MANAGER", "EMPLOYEE", "RIDER"), productController.findAll);

router.get("/:id", authorize("OWNER", "MANAGER", "EMPLOYEE", "RIDER"), productController.findOne);

// 🔒 Solo OWNER y MANAGER pueden actualizar
router.put("/:id", authorize("OWNER", "MANAGER"), productController.update);

// 🔒 Solo OWNER puede eliminar
router.delete("/:id", authorize("OWNER"), productController.delete);

export default router;