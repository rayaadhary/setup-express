const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

async function main() {
  await prisma.user.deleteMany();

  const users = [
    { name: "Ray", email: "ray@example.com" },
    { name: "Aldo", email: "aldo@example.com" },
    { name: "Nia", email: "nia@example.com" },
    { name: "Sinta", email: "sinta@example.com" },
  ];

  await prisma.user.createMany({ data: users });

  console.log("Users created");
}

main()
  .catch((e) => {
    console.error("error :", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
