const client = rewuire('../config/elasticClient');
const async = require('async');
const congig = require('../config/config');

const scrollData = async (scroll_id) => {
    return client.scroll({
        scroll_id: scroll_id,
        scroll: '1m'
    });
}

module.exports = {
    searchParms: async (req, res) => {
        try {
            let body = {    
                "url" : req.originalUrl,
                "host": req.hostname,
                "body": req.body,
                "res" : ""
            };

            let q = req.query.q || "";
            let searchSize = 1000;
            let searchField = req.query.searchField || "all";
            let sortBy = req.query.sortBy || "_score";

            if (q) {
                let multi_match = { "query": q, "fuzziness": "AUTO" };
                if (searchField !== "all") {
                    multi_match["fields"] = [searchField]; 
                } else {
                    multi_match["fields"] = congig.searchableFields;
                }
                body.body.query = { "multi_match": multi_match };
            } else {
                body.body.query = { "match_all": {} };
            }   
            if (req.query.start_date) {
                let start_date = req.query.start_date;
                if (!body.body.query.bool) body.body.query.bool = {}; 
                if (!body.body.query.bool.filter) body.body.query.bool.filter = [];
                body.body.query.bool.filter.push({
                    "range": {
                        "event_date": {
                            "gte": start_date
                        }
                    }
                });
            }   
            if (req.query.user_id) {
                let user_id = req.query.user_id;
                if (!body.body.query.bool) body.body.query.bool = {};   
                if (!body.body.query.bool.filter) body.body.query.bool.filter = [];
                body.body.query.bool.filter.push({
                    "term": {
                        "user_id": user_id  
                        
                    }
                });
            }   

            if (req.query.sortOrder && req.query.sortOrder.toLowerCase() === "desc") {
                body.body.sort = {};
                body.body.sort[sortBy] = { "order": "desc" };
            }   else {  

                body.body.sort = {};
                body.body.sort[sortBy] = { "order": "asc" };
            }       
            if (req.query.size) {
                let size = parseInt(req.query.size);    
                if (!isNaN(size) && size > 0 && size <= 1000) {
                    searchSize = size;
                }
            }
            body.body.size = searchSize;
            if (req.query.next_page) {
                body.body.scroll = '1m';
                body.body.scroll_id = req.query.next_page;
                delete body.body.size;
                delete body.body.sort;
                delete body.body.query;
                let scrollResponse = await scrollData(req.query.next_page);
                body.res = scrollResponse;
                let hits = scrollResponse.hits.hits;
                let total = scrollResponse.hits.total.value || 0;
                let scroll_id = scrollResponse._scroll_id || null;
                let response = { total: total, count: hits.length, hits: hits };
                if (scroll_id) response.next_page = scroll_id;
                return res.status(200).json(response);
            }   
            let indices = process.env.INDEX.split(',');
            let searchResponse = await client.search({
                index: indices,
                body: body.body
            });
            body.res = searchResponse;      
            let hits = searchResponse.hits.hits;
            let total = searchResponse.hits.total.value || 0;
            let scroll_id = searchResponse._scroll_id || null;
            let response = { total: total, count: hits.length, hits: hits };
            if (scroll_id) response.next_page = scroll_id;
            return res.status(200).json(response);     
        } catch (error) {
            console.error('Search error:', error);
            return res.status(500).json({ message: 'An error occurred while processing your request.' });
        }   
    }
}
