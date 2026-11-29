const { Resolver } = require('node:dns').promises;
const { domainToASCII } = require('node:url');

const hostname = /^(?=.{1,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/i;

async function checkMailDomain(domain) {
  const dns = new Resolver({ timeout: 650, tries: 1 });
  try {
    const records = await dns.resolveMx(domain);
    return records.some(record => record.exchange.replace(/\.$/, '')) ? 'accepts-mail' : 'no-mail';
  } catch (error) {
    if (error.code === 'ENOTFOUND') return 'no-mail';
    if (error.code !== 'ENODATA') return 'unknown';
  }

  // Domains without MX can receive mail at their A or AAAA address.
  const addresses = await Promise.allSettled([dns.resolve4(domain), dns.resolve6(domain)]);
  if (addresses.some(result => result.status === 'fulfilled' && result.value.length)) {
    return 'accepts-mail';
  }
  return addresses.every(result => result.status === 'rejected'
    && ['ENODATA', 'ENOTFOUND'].includes(result.reason.code)) ? 'no-mail' : 'unknown';
}

module.exports = async function emailDomain(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ status: 'unknown' });
  }
  const input = req.query.domain;
  const domain = typeof input === 'string' && input.length <= 253 && !/[@/:\\\s#?%]/.test(input)
    ? domainToASCII(input).toLowerCase() : '';
  if (!hostname.test(domain)) return res.status(400).json({ status: 'no-mail' });
  const status = await checkMailDomain(domain);
  res.setHeader('Cache-Control', status === 'unknown' ? 'no-store' : 'public, max-age=0, s-maxage=300');
  return res.status(200).json({ status });
};
