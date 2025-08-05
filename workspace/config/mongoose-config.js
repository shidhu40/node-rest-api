const config = require('./config');

module.exports = function(mongoose) {
    let db = mongoose.connection;
    let dbUrl = process.env.NODE_ENV === 'test' ? config.mongoDBTestUrl : config.mongoDBUrl;

    mongoose.set("strictQuery", false);
    
    db.on('connecting', function(){
        console.log('connecting to Mongodb');
    });

    db.on('error', function(error){
        console.log('connection error' + error);
        mongoose.disconnect();
    });

    db.on('connected', function() {
        console.log('connected to mongodb');
    });

    db.on('reconnected', function() {
        console.log('connected to reconnected');
    });

    db.on('disconnected', () => {
        console.log('MongoDB disconnected.');
        // Avoid stack overflow by delaying reconnect
        setTimeout(() => {
            console.log('Retrying MongoDB connection...');
            mongoose.connect(dbUrl, config.dbOption).catch(err => {
                console.error('Reconnection failed:', err.message);
            });
        }, 3000); // 3-second delay to avoid rapid recursion
    });

    mongoose.connect(dbUrl, config.dbOption).catch(err => {
        console.error('Initial MongoDB connection failed:', err.message);
    });

};