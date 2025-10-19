const prisma = require("../prisma");

exports.getAll = async () => {
  return await prisma.user.findMany();
};

exports.getById = async (id) => {
  return await prisma.user.findUnique({
    where: { id },
  });
};

exports.create = async (data) => {
  return await prisma.user.create({ data });
};

exports.update = async (id, data) => {
  return await prisma.user.update({
    where: { id },
    data,
  });
};

exports.delete = async (id) => {
  return await prisma.user.delete({
    where: { id },
  });
};
