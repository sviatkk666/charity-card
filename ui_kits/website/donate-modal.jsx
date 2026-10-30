/* Charity Card — вікно оплати: платіжний QR НБУ, кнопка банку на телефоні, реквізити.
   Нативний <dialog>; відкриття й копіювання — у donate-dialog.js, без React,
   тож кнопки data-donate працюють ще до гідратації. */
function DonateRow({ label, value }) {
  return (
    <div className="cc-pay-row">
      <div style={{ minWidth: 0 }}>
        <div style={{ fontSize: 13, color: 'var(--cc-text-3)' }}>{label}</div>
        <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--cc-text)', overflowWrap: 'anywhere' }}>{value}</div>
      </div>
      <button type="button" className="cc-copy" data-copy={value.replace(/^UA[\d ]+$/, (v) => v.replace(/ /g, ''))} aria-label={'Скопіювати: ' + label}>Скопіювати</button>
    </div>
  );
}

function DonateDialog({ data }) {
  const pay = data.payment;
  return (
    <dialog id="cc-donate" className="cc-donate" aria-labelledby="cc-donate-title">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <h2 id="cc-donate-title" className="cc-overline" style={{ margin: 0 }}>Підтримати збір</h2>
        <button type="button" data-donate-close="" aria-label="Закрити" style={{ background: 'var(--cc-n100)', border: 'none', borderRadius: 99,
          width: 44, height: 44, display: 'grid', placeItems: 'center', cursor: 'pointer', color: 'var(--cc-text-2)', flex: 'none' }}><IconX size={18} /></button>
      </div>
      <a className="cc-bank" href={pay.qrLink}>Відкрити в застосунку банку</a>
      <div className="cc-qr">
        <img src={window.ccRes('qrDonate', 'assets/qr-donate.jpg')} alt="QR-код для благодійного внеску" loading="lazy" width="500" height="500"
          style={{ display: 'block', width: '100%', height: 'auto', borderRadius: 8 }} />
      </div>
      <p className="cc-qr-hint">Відскануйте QR камерою або в застосунку свого банку.</p>
      <div style={{ marginTop: 14 }}>
        <DonateRow label="Одержувач" value={pay.recipient} />
        <DonateRow label="IBAN" value={pay.iban} />
        <DonateRow label="ЄДРПОУ" value={data.fund.edrpou} />
        <DonateRow label="Призначення платежу" value={pay.purpose} />
      </div>
      <p style={{ margin: '14px 0 0', fontSize: 14, lineHeight: 1.5, color: 'var(--cc-text-2)' }}>
        Дякуємо за підтримку!
      </p>
    </dialog>
  );
}
Object.assign(window, { DonateDialog });
