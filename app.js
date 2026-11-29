import https from 'node:https';
import fs from 'node:fs';

const certificates = {
	key: fs.readFileSync('/certificates/origin.key'),
	cert: fs.readFileSync('/certificates/origin.pem'),
};

https
	.createServer(certificates, (req, res) => {
		res.writeHead(200, { 'Content-Type': 'text/plain' });
		res.end(':)');
	})
	.listen(3000, '0.0.0.0');
