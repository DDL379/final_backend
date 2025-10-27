import { authService } from "../../services/auth.service.js";

export const authController = {
  // GET USER
  async getUser(req, res) {
    console.log(req.user);
    const data = await authService.getUser(req.user.userid);
    return res.status(200).json({
      status: "sucess",
      ...data,
    });
  },
  // GET DOCTOR
  async getDoctor(req, res) {
    const data = await authService.getDoctor(req.docter.userid);
    return res.status(200).json({
      status: "sucess",
      ...data,
    });
  },

  // LOGIN USER
  async loginUser(req, res) {
    const data = await authService.loginUser(req.body);
    return res.status(200).json({
      status: "sucess",
      ...data,
    });
  },

  // LOGIN DOCTOR
  async loginDoctor(req, res) {
    const data = await authService.loginDoctor(req.body);
    return res.status(200).json({
      status: "sucess",
      ...data,
    });
  },

  // REGISTER USER
  async registerUser(req, res) {
    const data = await authService.registerUser(req.body);
    return res.status(201).json({
      status: "sucess",
      ...data,
    });
  },

  // RESGISTER DOCTOR
  async registerDoctor(req, res) {
    const data = await authService.registerDoctor(req.body);
    return res.status(201).json({
      status: "sucess",
      ...data,
    });
  },
};
