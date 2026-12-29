import https from 'node:https';
import fs from 'node:fs';

const DOCO_CD_WEBHOOK_PATH = '/v1/webhook';

const certificates = {
	key: fs.readFileSync('/certificates/origin.key'),
	cert: fs.readFileSync('/certificates/origin.pem'),
};

https
	.createServer(certificates, (/** @type {Request} */request, /** @type {Response}*/ response) => {
		const url = new URL(request.url ?? '/', `https://${request.headers.host ?? `localhost`}`);

		if (url.pathname === DOCO_CD_WEBHOOK_PATH) {
			if (response.method === 'POST') {
			} else {
				response.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8' });
				response.end("Method Not Allowed");
			}
		} else {
			response.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
			response.end(":o");
		}
	})
	.listen(3000, '0.0.0.0');
