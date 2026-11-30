export default async function handler(req,res){
  if(req.method!=='POST') return res.status(405).json({error:'Method not allowed'});
  try{
    const body=req.body||{};
    const clean=v=>String(v??'').trim().slice(0,2000);
    const name=clean(body.name).slice(0,120);
    const email=clean(body.email).slice(0,200);
    const date=clean(body.date).slice(0,40);
    const event=clean(body.event).slice(0,80);
    const location=clean(body.location).slice(0,160);
    const message=clean(body.message);
    if(!name||!email) return res.status(400).json({error:'Name and email are required.'});

    const key=process.env.RESEND_API_KEY;
    const to=process.env.ENQUIRY_TO_EMAIL;
    const from=process.env.RESEND_FROM_EMAIL;
    if(!key||!to||!from) return res.status(503).json({error:'Enquiry service is not configured.'});

    const escape=v=>v.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
    const html=[
      '<h2>New photography enquiry</h2>',
      '<p><strong>Name:</strong> '+escape(name)+'</p>',
      '<p><strong>Email:</strong> '+escape(email)+'</p>',
      '<p><strong>Date:</strong> '+escape(date||'Not specified')+'</p>',
      '<p><strong>Event:</strong> '+escape(event||'Not specified')+'</p>',
      '<p><strong>Location:</strong> '+escape(location||'Not specified')+'</p>',
      '<p><strong>Message:</strong><br>'+escape(message||'No message')+'</p>'
    ].join('');

    const r=await fetch('https://api.resend.com/emails',{
      method:'POST',
      headers:{Authorization:'Bearer '+key,'Content-Type':'application/json'},
      body:JSON.stringify({from,to:[to],reply_to:email,subject:'New photography enquiry — '+name,html})
    });
    if(!r.ok) return res.status(502).json({error:'Email provider rejected the enquiry.'});
    return res.status(200).json({ok:true});
  }catch{
    return res.status(400).json({error:'Invalid request.'});
  }
}
