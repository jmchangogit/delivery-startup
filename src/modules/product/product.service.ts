import prisma from "../../config/prisma";
import { AppError } from "../../utils/AppError";

export class ProductService {
  async create(data: any, user: any) {
    return prisma.product.create({
      data: {
        ...data,
        restaurantId: user.restaurantId,
      },
    });
  }

  async findAll(user: any) {
    return prisma.product.findMany({
      where: {
        restaurantId: user.restaurantId,
      },
    });
  }

  async findOne(id: number, user: any) {
    const product = await prisma.product.findFirst({
      where: {
        id,
        restaurantId: user.restaurantId,
      },
    });

    if (!product) {
      throw new AppError("Producto no encontrado", 404);
    }

    return product;
  }

  async update(id: number, data: any, user: any) {
    const updated = await prisma.product.updateMany({
      where: {
        id,
        restaurantId: user.restaurantId,
      },
      data,
    });

    if (updated.count === 0) {
      throw new AppError("Producto no encontrado", 404);
    }

    return this.findOne(id, user);
  }

  async delete(id: number, user: any) {
    const deleted = await prisma.product.deleteMany({
      where: {
        id,
        restaurantId: user.restaurantId,
      },
    });

    if (deleted.count === 0) {
      throw new AppError("Producto no encontrado", 404);
    }

    return { message: "Producto eliminado correctamente" };
  }
}

export const productService = new ProductService();