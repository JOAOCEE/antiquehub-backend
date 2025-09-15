import { Controller, Get } from '@nestjs/common'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

@Controller('products')
export class ProductsController {
  @Get()
  async findAll() {
    return await prisma.product.findMany()
  }
}