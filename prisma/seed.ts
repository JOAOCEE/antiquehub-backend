import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  await prisma.product.create({
    data: {
      name: "Relógio de Bolso Vintage 1920",
      description: "Funcional, caixa de metal dourado desgastado pelo tempo.",
      price: 450.00,
      stock: 1,
      images: ["https://res.cloudinary.com/demo/image/upload/v1710000000/antique1.jpg"]
    }
  })
  console.log('✅ Produto criado com sucesso!')
}

main()
  .then(async () => await prisma.$disconnect())
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })