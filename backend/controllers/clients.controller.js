import prisma from "../db/prisma.js";

export const getClients = async (req, res, next) => {
  try {
    const data = await prisma.clients.findMany({
      include: {
        user: {
          select: {
            username: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    return res.status(200).json(data);
  } catch (error) {
    next(error);
  }
};

export const addClient = async (req, res, next) => {
  const { name, status, server, platform } = req.body;

  try {
    const newClient = await prisma.clients.create({
      data: {
        name,
        status,
        server: [server],
        platform: platform,
        userId: req.user.id,
      },
    });

    return res.status(201).json(newClient);
  } catch (error) {
    next(error);
  }
};

export const editClientGet = async (req, res, next) => {
  const { id } = req.params;

  try {
    const client = await prisma.clients.findUnique({
      where: {
        id: id,
      },
    });

    return res.status(200).json(client);
  } catch (error) {
    next(error);
  }
};

export const editClientPost = async (req, res, next) => {
  const { id } = req.params;
  const { name, status, server, platform } = req.body;

  try {
    const data = {
      name,
      status,
      server: server ? [server] : undefined,
      platform,
    };
    await prisma.clients.update({
      where: {
        id: id,
      },
      data: data,
    });
    return res.status(200).json({ message: "client updated" });
  } catch (error) {
    next(error);
  }
};

export const activeClients = async (req, res, next) => {
  try {
    const activeClients = await prisma.clients.findMany({
      where: {
        status: "ACTIVE",
      },
      select: {
        id: true,
        name: true,
      },
    });

    return res.status(200).json(activeClients);
  } catch (error) {
    next(error);
  }
};
