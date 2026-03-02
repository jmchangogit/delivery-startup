import { Request, Response } from "express";
import { productService } from "./product.service";
import { createProductSchema, updateProductSchema } from "./product.schema";
import { AuthRequest } from "../../middlewares/auth.middleware";

export class ProductController {
  async create(req: AuthRequest, res: Response) {
    const data = createProductSchema.parse(req.body);

    const product = await productService.create(data, req.user!);

    res.status(201).json(product);
  }

  async findAll(req: AuthRequest, res: Response) {
    const products = await productService.findAll(req.user!);
    res.json(products);
  }

  async findOne(req: AuthRequest, res: Response) {
    const id = Number(req.params.id);

    const product = await productService.findOne(id, req.user!);

    res.json(product);
  }

  async update(req: AuthRequest, res: Response) {
    const id = Number(req.params.id);
    const data = updateProductSchema.parse(req.body);

    const product = await productService.update(id, data, req.user!);

    res.json(product);
  }

  async delete(req: AuthRequest, res: Response) {
    const id = Number(req.params.id);

    const result = await productService.delete(id, req.user!);

    res.json(result);
  }
}

export const productController = new ProductController();