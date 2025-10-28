const fetch = require('node-fetch');

exports.handler = async function (event, context) {
  try {
    const params = event.queryStringParameters || {};
    const target = params.url;
    if (!target) {
      return { statusCode: 400, body: JSON.stringify({ error: 'Missing url= parameter' }) };
    }

    const response = await fetch(target, { redirect: 'follow' });
    const contentType = response.headers.get('content-type') || '';
    const body = await response.text();

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ url: target, contentType, body })
    };
  } catch (err) {
    return { statusCode: 500, body: JSON.stringify({ error: String(err) }) };
  }
};
