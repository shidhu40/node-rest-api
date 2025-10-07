const { client } = require('@elastic/elasicsearch');

let elasticConfiguration = {
	node : "",
	auth : {
		username: 'fdfdf',
		password: 'dsff'
	},
	ssl : {
		ca : fs.readFileSync(path.resolve(__dirname, config.elasticcrtfilepath)),
		rejectUnauthorized: false
	},
	maxRetries : 5,
	requestTimeout: 60000
}

const client = new client(elasticConfiguration);

module.exports = client;
