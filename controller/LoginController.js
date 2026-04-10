const user = require('../models/usermodel');
const bcrypt = require('bcryptjs');

class LoginController {
    static registeruser = async (req, res) => {
        try {
            const data = req.body;

            const result = await user.findOne({
                username: data.username
            });
            if (result) {
                res.status(200).json({ msg: 'username already exists' });
            } else {
                const salt = bcrypt.genSaltSync(10);
                const hashPassword = bcrypt.hashSync(data.pwd, salt);
                const us = new user();
                us.name = data.name;
                us.phone = data.phone;
                us.address = data.address;
                us.username = data.username;
                us.pwd = hashPassword;
                const result2 = await us.save();
                res.status(200).json({ msg: 'registration success', info: result2 });
            }
        } catch (err) {
            res.status(400).json({ error: err.message });
        }
    }

    static loginuser = async (req, res) => {
        try {
            const data = req.body;

            const result = await user.findOne({ username: data.username });
            if (!result) {
                res.status(200).json({ msg: 'username is invalid' });
            } else {
                const isMatch = bcrypt.compareSync(data.pwd, result.pwd);
                if (!isMatch) {
                    res.status(200).json({ msg: 'password is invalid' });
                } else {
                    res.status(200).json({ msg: 'user login success', info: result.name });
                }
            }
        } catch (err) {
            res.status(404).json({ error: err.message });
        }
    }
}

module.exports = LoginController;