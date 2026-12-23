import { useState } from 'react';

// غيّر الرقم التالي إلى رقم واتساب المنشأة بصيغة دولية بدون +
const WHATSAPP_NUMBER = '966500000000';
const services = ['عيادة / كشف طبي', 'صالون / عناية', 'استشارة', 'خدمة أخرى'];
const times = ['10:00 صباحاً', '12:00 ظهراً', '2:00 عصراً', '4:00 عصراً', '6:00 مساءً', '8:00 مساءً'];

export default function App() {
  const [form, setForm] = useState({ name: '', phone: '', service: services[0], date: '', time: times[0], notes: '' });
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = (e) => {
    e.preventDefault();
    const text = ['طلب حجز جديد', `الاسم: ${form.name}`, `الجوال: ${form.phone}`, `الخدمة: ${form.service}`, `التاريخ: ${form.date}`, `الوقت: ${form.time}`, form.notes && `ملاحظات: ${form.notes}`].filter(Boolean).join('\n');
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, '_blank');
  };
  return (
    <main className="page">
      <section className="hero reveal">
        <span className="badge">حجز سريع عبر واتساب</span>
        <h1>احجز موعدك في دقيقة</h1>
        <p>للعيادات والصالونات والاستشارات — املأ البيانات وسيصل طلبك جاهزاً إلى واتساب المنشأة.</p>
      </section>
      <form className="card reveal" onSubmit={submit}>
        <label>الاسم الكامل<input name="name" required value={form.name} onChange={update} placeholder="مثال: محمد عبدالله" /></label>
        <label>رقم الجوال<input name="phone" required inputMode="tel" value={form.phone} onChange={update} placeholder="05xxxxxxxx" /></label>
        <label>الخدمة<select name="service" value={form.service} onChange={update}>{services.map(s => <option key={s}>{s}</option>)}</select></label>
        <div className="row">
          <label>التاريخ<input type="date" name="date" required value={form.date} onChange={update} /></label>
          <label>الوقت<select name="time" value={form.time} onChange={update}>{times.map(t => <option key={t}>{t}</option>)}</select></label>
        </div>
        <label>ملاحظات (اختياري)<textarea name="notes" rows="3" value={form.notes} onChange={update} placeholder="أي تفاصيل تود إضافتها" /></label>
        <button type="submit">إرسال الحجز عبر واتساب 💬</button>
      </form>
    </main>
  );
}
