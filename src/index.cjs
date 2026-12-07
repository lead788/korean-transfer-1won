'use strict';

const { ApickError, request, pollUntilDone } = require('./client.cjs');

const OPS = {
	requestTransfer1won: { path: "/rest/transfer_1won", method: "POST" },
};

/** 1원 인증 요청 */
function requestTransfer1won(input, options) {
	return request(OPS.requestTransfer1won, input, options);
}

function createClient(defaults) {
	const base = defaults || {};
	function bind(fn) { return function (input, options) { return fn(input, Object.assign({}, base, options)); }; }
	return {
		requestTransfer1won: bind(requestTransfer1won),
	};
}

module.exports = requestTransfer1won;
module.exports.default = requestTransfer1won;
Object.assign(module.exports, { requestTransfer1won, createClient, ApickError });
