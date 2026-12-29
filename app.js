import http from 'node:http';
import https from 'node:https';
import fs from 'node:fs';

const DOCO_CD_WEBHOOK_PATH = '/v1/webhook';
const DOCO_CD_WEBHOOK_PORT = 80;

const certificates = {
	key: fs.readFileSync('/certificates/origin.key'),
	cert: fs.readFileSync('/certificates/origin.pem'),
};

function writeToResponse(response, code, message) {
	if(!response.headersSent) {
		response.writeHead(code, {'Content-Type': 'text/plain; charset=utf-8'});
	}
	response.end(message);
}

https
	.createServer(certificates, (/** @type {Request} */request, /** @type {Response}*/ response) => {
		const url = new URL(request.url ?? '/', `https://${request.headers.host ?? `localhost`}`);

		if (url.pathname === DOCO_CD_WEBHOOK_PATH) {
			if (request.method === 'POST') {
				const forwardedRequest = http.request(
					{
						host: 'localhost',
						port: DOCO_CD_WEBHOOK_PORT,
						path: request.url,
						method: request.method,
						headers: {
							...request.headers,
							host: `localhost:${DOCO_CD_WEBHOOK_PORT}`,
							'x-forwarded-for': request.socket.remoteAddress ?? '',
							'x-forwarded-proto': 'https',
						},
					},
					(forwardedResponse) => {
						response.writeHead(forwardedResponse.statusCode ?? 502, forwardedResponse.headers);
						forwardedResponse.pipe(response);
					}
				).on('error', _ => {
					writeToResponse(response, 502, "Bad Gateway");
				});

				request.pipe(forwardedRequest);
			} else {
				writeToResponse(response, 405, "Method Not Allowed");
			}
		} else {
			writeToResponse(response, 200, ":o");
		}
	})
	.listen(3000, '0.0.0.0');
