// Sample contract data + risk-screening definitions for ClauseLens.
// In production this would come from an API after real document parsing.

export const CONTRACTS = [
  {
    id: 'msa', kind: 'SaaS · Master Services Agreement', title: 'CloudSuite Master Services Agreement',
    cp: 'Between Acme Corp. and Northwind Labs, Inc.', effective: 'June 1, 2026', term: '12 months',
    clauses: [
      { id: '§ 2.1', title: 'Term & Renewal', type: 'renewal', risk: 'high',
        text: 'This Agreement renews automatically for successive 12-month terms unless either party gives written notice at least 60 days before the end of the then-current term.',
        plain: 'The contract auto-renews for another 12 months. To stop it, you must give written notice at least 60 days before the term ends (by April 1, 2027 for the first term).',
        kw: ['renew','renewal','auto','automatic','term','extend','expire','cancel'] },
      { id: '§ 7.2', title: 'Limitation of Liability', type: 'liability', risk: 'medium',
        text: 'Each party\u2019s aggregate liability shall not exceed the total fees paid in the 12 months preceding the claim; neither party is liable for indirect or consequential damages.',
        plain: 'Total liability is capped at the fees paid in the last 12 months. Indirect and consequential damages are excluded for both sides.',
        kw: ['liability','liable','cap','damages','limit','consequential','indirect'] },
      { id: '§ 8.1', title: 'Indemnification', type: 'indemnity', risk: 'medium',
        text: 'Each party shall indemnify the other against third-party claims arising from its breach or from infringement of intellectual-property rights.',
        plain: 'Indemnification is mutual. Each side covers third-party claims caused by its own breach or IP infringement.',
        kw: ['indemnify','indemnification','indemnity','defend','third','party','claim','infringement'] },
      { id: '§ 11.3', title: 'Termination for Convenience', type: 'termination', risk: 'low',
        text: 'Either party may terminate this Agreement for convenience upon 30 days\u2019 written notice.',
        plain: 'Either party can end the contract for any reason with 30 days\u2019 written notice.',
        kw: ['terminate','termination','cancel','end','notice','convenience','exit'] },
      { id: '§ 9.1', title: 'Intellectual Property', type: 'ip', risk: 'low',
        text: 'Customer retains all rights to Customer Data. Vendor retains all rights to the Platform and any improvements thereto.',
        plain: 'You keep ownership of your data. The vendor keeps ownership of its platform and any improvements.',
        kw: ['ip','intellectual','property','own','ownership','data','rights','license'] },
      { id: '§ 10.2', title: 'Confidentiality & Data Protection', type: 'confidentiality', risk: 'medium',
        text: 'Confidentiality obligations survive for three years after termination. Personal data is processed under the attached GDPR Data Processing Addendum.',
        plain: 'Confidentiality lasts 3 years after the contract ends. Personal data is handled under an attached GDPR addendum.',
        kw: ['confidential','confidentiality','data','privacy','gdpr','secret','disclose','protection'] },
      { id: '§ 4.1', title: 'Fees & Payment', type: 'other', risk: 'low',
        text: 'Fees are due net 30 days from invoice date. Late amounts accrue interest at 1.5% per month.',
        plain: 'Invoices are due within 30 days. Late payments accrue 1.5% monthly interest.',
        kw: ['fee','fees','payment','pay','invoice','net','price','cost','billing','late'] },
    ],
    dates: [
      { ic: 'cal', l: 'Effective date', v: 'Jun 1, 2026' },
      { ic: 'clock', l: 'Initial term ends', v: 'May 31, 2027' },
      { ic: 'clock', l: 'Renewal-notice deadline', v: 'Apr 1, 2027' },
      { ic: 'money', l: 'Payment terms', v: 'Net 30' },
    ],
    obs: [
      { who: 'Customer', t: 'Pay each invoice within 30 days of the invoice date.' },
      { who: 'Vendor', t: 'Maintain 99.9% monthly uptime for the Platform.' },
      { who: 'Both', t: 'Give written notice of a material breach within 10 days of discovery.' },
    ],
    suggest: ['When does this contract auto-renew?', 'What is the liability cap?', 'How do we terminate early?', 'What are the payment terms?'],
  },
  {
    id: 'nda', kind: 'Mutual Non-Disclosure Agreement', title: 'Mutual Non-Disclosure Agreement',
    cp: 'Between Acme Corp. and Vertex Ventures', effective: 'March 15, 2026', term: '2 years',
    clauses: [
      { id: '§ 1.2', title: 'Confidential Information', type: 'confidentiality', risk: 'low',
        text: 'Confidential Information includes all non-public business, technical, and financial information disclosed by either party, whether oral or written.',
        plain: 'Almost anything non-public shared by either side counts as confidential \u2014 spoken or written.',
        kw: ['confidential','confidentiality','information','secret','disclose','data','protect'] },
      { id: '§ 3.1', title: 'Term', type: 'termination', risk: 'medium',
        text: 'This Agreement remains in effect for two years; confidentiality obligations survive for three years after disclosure.',
        plain: 'The NDA lasts 2 years, but the duty to keep information secret continues for 3 years after it was shared.',
        kw: ['term','terminate','termination','end','duration','expire','survive','notice'] },
      { id: '§ 4.1', title: 'Return of Materials', type: 'other', risk: 'low',
        text: 'Upon request, each party shall promptly return or destroy all Confidential Information in its possession.',
        plain: 'If asked, each side must quickly return or destroy the other\u2019s confidential materials.',
        kw: ['return','destroy','materials','copies','request'] },
    ],
    dates: [
      { ic: 'cal', l: 'Effective date', v: 'Mar 15, 2026' },
      { ic: 'clock', l: 'Agreement term', v: '2 years' },
      { ic: 'shield', l: 'Confidentiality survives', v: '3 years' },
    ],
    obs: [
      { who: 'Both', t: 'Use the other party\u2019s information only to evaluate the potential deal.' },
      { who: 'Both', t: 'Return or destroy confidential materials on request.' },
    ],
    suggest: ['How long does confidentiality last?', 'What counts as confidential information?', 'Is there a liability cap?', 'When does this NDA expire?'],
  },
  {
    id: 'consult', kind: 'Independent Consulting Agreement', title: 'Independent Consulting Agreement',
    cp: 'Between Acme Corp. and J. Okafor Consulting LLC', effective: 'February 1, 2026', term: 'Month-to-month',
    clauses: [
      { id: '§ 5.1', title: 'Intellectual Property Assignment', type: 'ip', risk: 'high',
        text: 'Consultant hereby assigns to Client all right, title, and interest in all work product created under this Agreement as a work made for hire.',
        plain: 'The consultant gives the client full ownership of everything they create \u2014 a broad work-for-hire assignment worth confirming is intended.',
        kw: ['ip','intellectual','property','assign','assignment','own','ownership','work','product','hire'] },
      { id: '§ 6.1', title: 'Auto-Renewal', type: 'renewal', risk: 'high',
        text: 'This Agreement renews on a month-to-month basis automatically unless terminated by either party.',
        plain: 'The engagement rolls over month to month automatically until someone cancels it.',
        kw: ['renew','renewal','auto','automatic','month','extend','term','expire'] },
      { id: '§ 8.1', title: 'Limitation of Liability', type: 'liability', risk: 'medium',
        text: 'Consultant\u2019s liability shall not exceed the total fees paid under this Agreement.',
        plain: 'The consultant\u2019s liability is capped at the fees you\u2019ve paid them \u2014 a low ceiling for the client.',
        kw: ['liability','liable','cap','damages','limit'] },
      { id: '§ 9.1', title: 'Indemnification', type: 'indemnity', risk: 'high',
        text: 'Consultant shall indemnify, defend, and hold Client harmless from any and all claims arising out of the services.',
        plain: 'Indemnification is one-sided: the consultant covers the client, but the client gives no protection back.',
        kw: ['indemnify','indemnification','indemnity','defend','hold','harmless','claim'] },
      { id: '§ 10.1', title: 'Termination', type: 'termination', risk: 'low',
        text: 'Either party may terminate this Agreement upon 14 days\u2019 written notice.',
        plain: 'Either side can end the agreement with 14 days\u2019 written notice.',
        kw: ['terminate','termination','cancel','end','notice','exit'] },
      { id: '§ 7.1', title: 'Confidentiality', type: 'confidentiality', risk: 'low',
        text: 'Consultant shall keep all Client information confidential during and after the engagement.',
        plain: 'The consultant must keep your information private, both during and after the work.',
        kw: ['confidential','confidentiality','information','secret','disclose'] },
      { id: '§ 3.1', title: 'Fees', type: 'other', risk: 'low',
        text: 'Consultant shall be paid at $150 per hour, invoiced monthly, net 15 days.',
        plain: 'Pay is $150/hour, billed monthly and due within 15 days.',
        kw: ['fee','fees','payment','pay','rate','invoice','net','hour','cost'] },
    ],
    dates: [
      { ic: 'cal', l: 'Effective date', v: 'Feb 1, 2026' },
      { ic: 'clock', l: 'Termination notice', v: '14 days' },
      { ic: 'money', l: 'Payment terms', v: '$150/hr · Net 15' },
    ],
    obs: [
      { who: 'Consultant', t: 'Assign all work product to the client as work-for-hire.' },
      { who: 'Consultant', t: 'Indemnify and defend the client against claims from the services.' },
      { who: 'Client', t: 'Pay monthly invoices within 15 days.' },
    ],
    suggest: ['Who owns the work product?', 'Is the indemnification one-sided?', 'How do we terminate?', 'What is the hourly rate?'],
  },
];

// The six clause types ClauseLens screens for.
export const RISK_DEFS = [
  { type: 'renewal', label: 'Auto-renewal' },
  { type: 'liability', label: 'Liability cap' },
  { type: 'indemnity', label: 'Indemnification' },
  { type: 'termination', label: 'Termination rights' },
  { type: 'ip', label: 'IP / ownership' },
  { type: 'confidentiality', label: 'Confidentiality & data' },
];

export const MISSING_NOTE = {
  renewal: { status: 'OK', cls: 'b-ok', note: 'No auto-renewal clause found \u2014 the contract will not renew without a new agreement. Low risk.' },
  liability: { status: 'Missing', cls: 'b-risk', note: 'No limitation-of-liability clause found. Exposure is uncapped \u2014 consider adding a cap.' },
  indemnity: { status: 'Missing', cls: 'b-risk', note: 'No indemnification clause found. Neither party is protected against third-party claims.' },
  termination: { status: 'Missing', cls: 'b-review', note: 'No explicit termination clause found. Clarify how either party may exit.' },
  ip: { status: 'Missing', cls: 'b-review', note: 'No IP / ownership clause found. Confirm who owns work product and data.' },
  confidentiality: { status: 'Missing', cls: 'b-review', note: 'No confidentiality clause found. Consider adding one to protect shared information.' },
};

export function evalRisk(contract) {
  return RISK_DEFS.map(def => {
    const hits = contract.clauses.filter(c => c.type === def.type);
    if (!hits.length) {
      const m = MISSING_NOTE[def.type];
      return { label: def.label, status: m.status, cls: m.cls, note: m.note, ref: 'Not found' };
    }
    const c = hits[0];
    const map = { high: { s: 'Needs review', cls: 'b-risk' }, medium: { s: 'Review', cls: 'b-review' }, low: { s: 'OK', cls: 'b-ok' } }[c.risk];
    return { label: def.label, status: map.s, cls: map.cls, note: c.plain, ref: `${c.id} · ${c.title}` };
  });
}
