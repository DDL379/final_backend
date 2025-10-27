import createHttpError from "http-errors";
import { prisma } from "../configs/prisma.config.js";
import { compareHash } from "../utils/hash.util.js";
import { signToken } from "../utils/jwt.util.js";
import { hashString } from "../utils/hash.util.js";

export const authService = {
  // get User Profile
  async getUser(userId) {
    console.log(userId);
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) throw new createHttpError.NotFound(" User Not Found");

    delete user.password;
    return { user };
  },
  // get Doctor Profile
  async getDoctor(userId) {
    const doctor = await prisma.doctor.findUnique({
      where: { id: userId },
    });

    if (!doctor) throw new createHttpError.NotFound(" User Not Found");

    delete doctor.password;
    return { doctor };
  },

  // login User
  async loginUser(data) {
    const user = await prisma.user.findUnique({
      where: { username: data.username },
    });
    if (!user) throw new createHttpError.Unauthorized("Invaild credentials");

    const isPasswordValid = await compareHash(data.password, user.password);
    if (!isPasswordValid)
      throw new createHttpError.Unauthorized("Invaild credentials");

    const token = signToken({ userid: user.id });
    delete user.password;
    return { token, user };
  },

  // login Doctor
  async loginDoctor(data) {
    const doctor = await prisma.doctor.findUnique({
      where: { username: data.username },
    });
    if (!doctor) throw new createHttpError.Unauthorized("Invaild credentials");

    const isPasswordValid = await compareHash(data.password, doctor.password);
    if (!isPasswordValid)
      throw new createHttpError.Unauthorized("Invaild credentials");

    const token = signToken({ userid: doctor.id });
    delete doctor.password;
    return { token, doctor };
  },
  // register User
  async registerUser(userData) {
    userData.password = await hashString(userData.password);
    const user = await prisma.user.create({
      data: userData,
    });
    delete user.password;
    return { user };
  },
  // register doctor
  async registerDoctor(userData) {
    userData.password = await hashString(userData.password);

    const doctor = await prisma.doctor.create({
      data: userData,
    });
    delete doctor.password;
    return { doctor };
  },
};
