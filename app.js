import https from 'node:https';
import fs from 'node:fs';
import Stripe from 'stripe';

const certificates = {
	key: fs.readFileSync('/certificates/origin.key'),
	cert: fs.readFileSync('/certificates/origin.pem'),
};

const stripe = new Stripe(process.env.STRIPE_KEY)

https
	.createServer(certificates, async (/** @type {Request} */_, /** @type {Response}*/ res) => {
		res.writeHead(200, { 'Content-Type': 'text/plain' });
		let account;
		try {
			account = await stripe.accounts.retrieve();
		} catch (err) {
			res.end(`:( ${err.message}`);
			return;
		}
		res.end(`Stripe Account ID: ${account.id}\nCountry: ${account.country}`);
	})
	.listen(3000, '0.0.0.0');
