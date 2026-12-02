/* Charity Card — вікно оплати: вкладки UAH / USD / EUR.
   UAH — платіжний QR НБУ, кнопка банку на телефоні, реквізити.
   USD / EUR — реквізити для SWIFT-переказу з іноземного банку.
   Нативний <dialog>; відкриття, вкладки й копіювання — у donate-dialog.js, без React,
   тож кнопки data-donate працюють ще до гідратації. */
function DonateRow({ label, value, copy, t }) {
  const text = copy || value.replace(/^UA[\d ]+$/, (v) => v.replace(/ /g, ''));
  return (
    <div className="cc-pay-row">
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 13, color: 'var(--cc-text-3)' }}>{label}</div>
        <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--cc-text)', overflowWrap: 'anywhere' }}>{value}</div>
      </div>
      <button type="button" className="cc-copy" data-copy={text} aria-label={t.copy + ': ' + label}>{t.copy}</button>
    </div>
  );
}

function DonateUah({ data, t }) {
  const pay = data.payment;
  return (
    <div>
      <a className="cc-bank" href={pay.qrLink}>{t.openBank}</a>
      <div className="cc-qr">
        <img src={window.ccRes('qrDonate', 'assets/qr-donate.jpg')} alt={t.qrAlt} loading="lazy" width="500" height="500"
          style={{ display: 'block', width: '100%', height: 'auto', borderRadius: 8 }} />
      </div>
      <p className="cc-qr-hint">{t.qrHint}</p>
      <div style={{ marginTop: 14 }}>
        <DonateRow t={t} label={t.recipient} value={pay.recipient} />
        <DonateRow t={t} label="IBAN" value={pay.iban} />
        <DonateRow t={t} label={t.edrpou} value={data.fund.edrpou} />
        <DonateRow t={t} label={t.purpose} value={pay.purpose} />
      </div>
    </div>
  );
}

function DonateSwift({ data, t, cur }) {
  const f = data.payment.foreign;
  const acc = f.accounts[cur];
  return (
    <div>
      {window.CC_QR && window.CC_QR[cur] ? (
        <div>
          <div className="cc-qr" dangerouslySetInnerHTML={{ __html: window.CC_QR[cur] }} />
          <p className="cc-qr-hint">{t.qrLinkHint}</p>
        </div>
      ) : null}
      <p className="cc-pay-note">{t.foreignHint}</p>
      <DonateRow t={t} label={t.beneficiary} value={f.beneficiary} />
      <DonateRow t={t} label={'IBAN (' + cur.toUpperCase() + ')'} value={acc.iban} />
      <DonateRow t={t} label={t.address} value={f.address} />
      <DonateRow t={t} label={t.bank} value={f.bank} />
      <DonateRow t={t} label={t.swift} value={f.swift} />
      {acc.intermediaries.map((m, i) => (
        <DonateRow key={m.swift} t={t} label={i === 0 ? t.intermediary : t.intermediaryAlt}
          value={m.bank + ' · SWIFT ' + m.swift} copy={m.swift} />
      ))}
      <DonateRow t={t} label={t.purpose} value={f.purpose} />
    </div>
  );
}

function DonateDialog({ data }) {
  const t = data.ui.pay;
  return (
    <dialog id="cc-donate" className="cc-donate" aria-labelledby="cc-donate-title"
      data-copy-label={t.copy} data-copied={t.copied} data-copy-failed={t.copyFailed}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <h2 id="cc-donate-title" className="cc-overline" style={{ margin: 0 }}>{t.title}</h2>
        <button type="button" data-donate-close="" aria-label={t.close} style={{ background: 'var(--cc-n100)', border: 'none', borderRadius: 99,
          width: 44, height: 44, display: 'grid', placeItems: 'center', cursor: 'pointer', color: 'var(--cc-text-2)', flex: 'none' }}><IconX size={18} /></button>
      </div>
      <div className="cc-tabs" role="tablist" aria-label={t.tabsLabel}>
        {t.tabs.map((cur, i) => (
          <button key={cur} type="button" role="tab" id={'cc-tab-' + cur} data-tab={cur}
            aria-selected={i === 0 ? 'true' : 'false'} aria-controls={'cc-panel-' + cur}>{t.tabNames[cur]}</button>
        ))}
      </div>
      {t.tabs.map((cur, i) => (
        <div key={cur} role="tabpanel" id={'cc-panel-' + cur} data-panel={cur} aria-labelledby={'cc-tab-' + cur} hidden={i !== 0}>
          {cur === 'uah' ? <DonateUah data={data} t={t} /> : <DonateSwift data={data} t={t} cur={cur} />}
        </div>
      ))}
      <p style={{ margin: '14px 0 0', fontSize: 14, lineHeight: 1.5, color: 'var(--cc-text-2)' }}>
        {t.thanks}
      </p>
    </dialog>
  );
}
Object.assign(window, { DonateDialog });
