const client = require('../config/elasticClient');

module.exports = {
    searchParms : (req, res, next) => {
        let allowParms = ["next_page", "q", "user_id", "searchField", "size", "sortBy", "sortOrder", "start_date"];
        let reqParms = Object.keys(req.query);
        let invalidParms = reqParms.filter(parm => !allowParms.includes(parm));
        if (invalidParms.length) {
            return res.status(400).json({ message: `Invalid query parameters: ${invalidParms.join(', ')}` });
        }       
        next();
    }
}