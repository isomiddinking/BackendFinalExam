const { Admin} = require("../models");
const { validateAdmin } = require("../validation/adminValidation");
const { Op } = require("sequelize");
const bcrypt = require("bcryptjs"); 
const jwt = require("jsonwebtoken");

exports.createAdmin = async (req, res) => {
     console.log("BODY 👉", req.body);
  const { error } = validateAdmin(req.body);
  if (error) return res.status(400).send(error.details[0].message);
  
  try {
    const existingAdmin = await Admin.findOne({
      where: { name: req.body.name } 
    });

    if (existingAdmin) {
      return res.status(400).send("Name already exists");
    }

    const admin = await Admin.create(req.body);

    return res.status(201).json({
      message: "Admin created successfully",
      admin,
    });

  } catch (error) {
    return res.status(500).send(error.message);
  }
};

exports.loginAdmin = async (req, res) => {
  try {
    const { login, password } = req.body;
    
    // Adminni topish
    const admin = await Admin.findOne({ where: { login } });
    if (!admin) {
      return res.status(404).json({ message: "Admin topilmadi" });
    }

    // Parolni tekshirish
    const isPasswordValid = await bcrypt.compare(password, admin.hashed_password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Noto'g'ri parol" });
    }

    // Token yaratish
    const token = jwt.sign(
      { id: admin.id, login: admin.login, is_creator: admin.is_creator },
      process.env.JWT_SECRET || "your-secret-key",
      { expiresIn: "24h" }
    );

    // Refresh token yaratish va saqlash
    const refreshToken = jwt.sign(
      { id: admin.id },
      process.env.JWT_REFRESH_SECRET || "your-refresh-secret",
      { expiresIn: "7d" }
    );

    const hashedRefreshToken = await bcrypt.hash(refreshToken, 10);
    await admin.update({ hashed_refresh_token: hashedRefreshToken });

    res.status(200).json({
      message: "Muvaffaqiyatli kirish",
      data: {
        token,
        refreshToken,
        admin: {
          id: admin.id,
          name: admin.name,
          login: admin.login,
          is_active: admin.is_active,
          is_creator: admin.is_creator
        }
      }
    });
  } catch (error) {
    res.status(500).json({ message: "Server xatosi", error: error.message });
  }
};

exports.getAdmins = async (req, res) => {
  try {
    const admin = await Admin.findAll();
    res.status(200).send(admin);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.getAdminById = async (req, res) => {
  try {
    const admin = await Admin.findByPk(req.params.id, {});

    if (!admin) return res.status(404).send("Admin not found");

    res.status(200).send(admin);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.updateAdmin = async (req, res) => {
  const { error } = validateAdmin(req.body);
  if (error) return res.status(400).send(error.details[0].message);
  try {
    const admin = await Admin.findByPk(req.params.id);
    if (!admin) return res.status(404).send("Admin not found");

    await admin.update(req.body);
    res.status(200).send(admin);
  } catch (error) {
    res.status(500).send(error.message);
  }
};


exports.deleteAdmin = async (req, res) => {
  try {
    const admin = await Admin.findByPk(req.params.id);
    if (!admin) return res.status(404).send("Admin not found ");

    const adminData = admin.toJSON(); 

    await admin.destroy(); 

    res.status(200).json({
      message: "Admin deleted successfully",
      deletedAdmin: adminData
    });
  } catch (error) {
    res.status(500).send(error.message);
  }
};

exports.searchAdmin = async (req, res) => {
  try {

    const { query } = req.query;

    if (!query) {
      return res.status(404).send("Search query is required ");
    }
    const admin = await Admin.findAll({
      where: {
        [Op.or]: [
          { name: { [Op.iLike]: `%${query}%` } },
          { login: { [Op.iLike]: `%${query}%` } },
        ],
      },
    });
    res.status(200).send(admin);
  } catch (error) {
    res.status(500).send(error.message);
  }
};