require("dotenv").config();
const jwt = require('jsonwebtoken');
const middleware = {
	requestTime: (req, res, next) => {
		req.startTime = Date.now();
		next();
	},
	trackTime: (req, res, next) => {
		if (req.method == 'GET') {
			res.on('finish', () => {
				if (res.statusCode == 200 || res.statusCode == 207) {
					let start = new Date(req.startTime);
					let timeSpent = new Date().getTime() - start.getTime();
					console.log("Total Time Spent:" + timeSpent);
				}
			});
		}
		return next();
	},
	verifyToken: (req, res, next) => {
		const authHeader = req.headers.authorization;
		const token = authHeader && authHeader.split(' ')[1];
		if (!token) { 
			return res.status(403).json({message: "A token is required for authentication"}); 
		}
		try { 
			const decoded = jwt.verify(token, process.env.JWT_SECRET); 
			req.user = decoded; 
		} catch (err) { 
			return res.status(401).json({error: err, message: "Invalid Token"}); 
		}
		return next();
	}
}

module.exports = middleware;