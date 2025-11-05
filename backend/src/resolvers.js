// backend/src/resolvers.js
import jwt from 'jsonwebtoken';
import { GraphQLError } from 'graphql';

function requireAdmin(user) {
  if (!user || user.role !== 'ADMIN') {
    throw new GraphQLError('Unauthorized', { extensions: { code: 'UNAUTHORIZED' } });
  }
}

function haversine(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1 * Math.PI / 180) *
      Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

export const resolvers = {
  ATM: {
    services: (parent) => parent.services ? parent.services.split(',') : []
  },
  Report: {
    atm: (parent, args, { prisma }) =>
      prisma.aTM.findUnique({ where: { id: parent.atmId } })
  },
  Query: {
    atms: async (_, { filter }, { prisma }) => {
      const where = {};
      if (filter?.bank) where.bank = filter.bank;
      if (filter?.status) where.status = filter.status;
      // layanan filter di handle di front-end pakai includes
      const list = await prisma.aTM.findMany({ where, orderBy: { name: 'asc' } });
      if (filter?.layanan) {
        return list.filter(a => a.services?.split(',').includes(filter.layanan));
      }
      return list;
    },
    atm: (_, { id }, { prisma }) =>
      prisma.aTM.findUnique({ where: { id: Number(id) } }),
    nearestAtms: async (_, { lat, lng, radiusKm }, { prisma }) => {
      const atms = await prisma.aTM.findMany();
      return atms.filter(a => haversine(lat, lng, a.latitude, a.longitude) <= radiusKm);
    },
    reports: (_, __, { prisma }) =>
      prisma.report.findMany({ orderBy: { createdAt: 'desc' } }),
    dashboardStats: async (_, __, { prisma }) => {
      const totalAtm = await prisma.aTM.count();
      const aktif = await prisma.aTM.count({ where: { status: 'AKTIF' } });
      const gangguan = await prisma.aTM.count({ where: { status: 'GANGGUAN' } });
      const uangHabis = await prisma.aTM.count({ where: { status: 'UANG_HABIS' } });
      const perBankRaw = await prisma.aTM.groupBy({
        by: ['bank'],
        _count: { bank: true }
      });
      const totalReport = await prisma.report.count();

      return {
        totalAtm,
        aktif,
        gangguan,
        uangHabis,
        perBank: perBankRaw.map(b => ({ bank: b.bank, count: b._count.bank })),
        totalReport
      };
    }
  },
  Mutation: {
    adminLogin: async (_, { username, password }) => {
      if (
        username === process.env.ADMIN_USERNAME &&
        password === process.env.ADMIN_PASSWORD
      ) {
        const token = jwt.sign(
          { username, role: 'ADMIN' },
          process.env.JWT_SECRET,
          { expiresIn: '8h' }
        );
        return { token, username };
      }
      throw new GraphQLError('Username / password salah', {
        extensions: { code: 'BAD_USER_INPUT' }
      });
    },
    createAtm: async (_, { data }, { prisma, user }) => {
      requireAdmin(user);
      return prisma.aTM.create({
        data: {
          name: data.name,
          bank: data.bank,
          address: data.address,
          latitude: data.latitude,
          longitude: data.longitude,
          services: data.services.join(','),
          is24h: data.is24h,
          status: data.status,
          cashStatus: data.cashStatus
        }
      });
    },
    updateAtm: async (_, { id, data }, { prisma, user }) => {
      requireAdmin(user);
      return prisma.aTM.update({
        where: { id: Number(id) },
        data: {
          name: data.name,
          bank: data.bank,
          address: data.address,
          latitude: data.latitude,
          longitude: data.longitude,
          services: data.services.join(','),
          is24h: data.is24h,
          status: data.status,
          cashStatus: data.cashStatus
        }
      });
    },
    deleteAtm: async (_, { id }, { prisma, user }) => {
      requireAdmin(user);
      await prisma.aTM.delete({ where: { id: Number(id) } });
      return true;
    },
    createReport: async (_, { atmId, description }, { prisma }) => {
      return prisma.report.create({
        data: {
          atmId: Number(atmId),
          description,
          status: "DILAPORKAN"
        }
      });
    },
    updateReportStatus: async (_, { id, status }, { prisma, user }) => {
      requireAdmin(user);
      return prisma.report.update({
        where: { id: Number(id) },
        data: { status }
      });
    }
  }
};
