module.exports = {
    "mongoDBUrl":"mongodb://127.0.0.1:27017/event_db",
    "mongoDBTestUrl":"mongodb://127.0.0.1:27017/test_db",
    "dbOption":{
        connectTimeoutMS: 10000,
    },
	"elkIndices":['kafka-movies', 'kafka-shows', 'kafka-channels'],
	"elkSearchIndices":['kafka-movies', 'kafka-shows', 'kafka-channels'],
	"elkfuzzy": false,
	"elkSearchHistoryResponseSize": 5,
	"searchPrefix":'',
	"estype":"vod_data"
};