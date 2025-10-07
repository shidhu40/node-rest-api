'use strict';
const User = require('../models/users');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
require("dotenv").config();

module.exports = {
    login: async (req, res) => {
        try{
            const {username, password} = req.body;
            const user = await User.findOne({username: username});
            if(!user){   
                return res.status(401).json({message: 'Invalid Credentials'});
            } 
            
            const passwordMatch = await bcrypt.compare(password, user.password);
            if (!passwordMatch) {
                return res.status(401).json({ message: 'Invalid credentials' });
            }
			
			// Authenticate user with jwt
			const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
				expiresIn: "30d"
			});
	   
			res.status(200).send({
				id: user.id,
				name: user.name,
				email: user.email,
				accessToken: token,
			});
		
        } catch (err) {
            return res.status(500).json({error : err, message: 'Error Message in get Event'});
        }
    },
    createUsers: async (req, res) => {      
        try{                
			const { first_name, last_name, email, username, password } = req.body;
			// Check if the email exists
			const userExists = await User.findOne({
				where: {email}
			});
			if (userExists) {
				return res.status(400).json({ message: 'Email is already associated with an account'});
			}
			await User.create({
				first_name, last_name,
				email, username,
				password: await bcrypt.hash(password, 15),
			});
			return res.status(200).json({ message:'Registration successful'});
			
        } catch (err) {
			console.log(err);
			return res.status(500).json({error : err, message: 'Error in registering user'});
        }   
    },
	dashboard: async (req, res) => {
		try {
			return res.status(200).json({ message: 'Token validated successfully' });
		}
		catch (err) {
			return res.status(500).json({ error: err, message: 'Error in accessing dashboard' });
		}	
	}	
}