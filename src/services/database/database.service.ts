import prisma from "./prisma.client";
type PrismaClientType = typeof prisma;

type BaseParams = {
  objectType: keyof PrismaClientType;
  client?: PrismaClientType;
};

const getModel = (client: PrismaClientType,objectType: keyof PrismaClientType) => {
  const model = client[objectType] as any;
  if (!model) {
    throw new Error(`Prisma Object "${String(objectType)}" does not exist`);
  }
  return model;
};

// ---------------------------------------------
  // GET ONE
  // ---------------------------------------------
export const getRecordById = async ({
  objectType,
  id,
  select = {},
  client = prisma,
}: any) => {
  const model = getModel(client, objectType);

  return model.findUnique({
    where: { id: Number(id) },
    ...(Object.keys(select).length && { select }),
  });
};

// ---------------------------------------------
// GET MANY
// ---------------------------------------------
export const getRecords = async ({
    objectType,
    select = {},
    where = {},
    orderBy = { id: "asc" },
    limit = 100,
    skip = 0,
    client = prisma,
  }:any) => {
    const model = getModel(client, objectType);
    if (!model) throw new Error(`Prisma model "${objectType}" does not exist`);

    return model.findMany({
      where,
      orderBy,
      take: limit,
      skip,
      ...(Object.keys(select).length && { select }),
    });
  };

  // ---------------------------------------------
  // CREATE
  // ---------------------------------------------
  export const createRecord = async ({ objectType, data, client = prisma }: any) => {
    const model = getModel(client, objectType);
    if (!model) throw new Error(`Prisma model "${objectType}" does not exist`);

    return model.create({ data });
  };

  // ---------------------------------------------
  // DELETE
  // ---------------------------------------------
  export const deleteRecord = async ({ objectType, id, client = prisma }: any) => {
    const model = getModel(client, objectType);
    if (!model) throw new Error(`Prisma model "${objectType}" does not exist`);

    return model.delete({
      where: { id: Number(id) },
    });
  };

  // ---------------------------------------------
  // UPDATE
  // ---------------------------------------------
  export const updateRecord = async ({ objectType, data,id, client = prisma }: any) => {
    const model = getModel(client, objectType);
    if (!model) throw new Error(`Prisma model "${objectType}" does not exist`);

    return model.update({
      where: { id: Number(id) },
      data,
    });
  };