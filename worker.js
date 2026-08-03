
const PRODUCTS = {
  "promise": {name:"Promise", price:3200},
  "still-waters": {name:"Still Waters", price:3000},
  "morning-mercy": {name:"Morning Mercy", price:3000},
  "abide": {name:"Abide", price:3400},
  "lion-of-judah": {name:"Lion of Judah", price:3400},
  "joy-comes": {name:"Joy Comes", price:3000},
  "refuge": {name:"Refuge", price:3200},
  "flourish": {name:"Flourish", price:3200}
};
export default {
 async fetch(request, env) {
  const url = new URL(request.url);
  if (url.pathname === "/api/create-checkout" && request.method === "POST") {
   if (!env.STRIPE_SECRET_KEY) return Response.json({error:"Stripe is not configured yet. Add STRIPE_SECRET_KEY in Cloudflare Settings → Variables and Secrets."},{status:503});
   try {
    const {items=[]}=await request.json();
    if(!Array.isArray(items)||!items.length) return Response.json({error:"Your bag is empty."},{status:400});
    const params=new URLSearchParams({
      mode:"payment",
      success_url:`${url.origin}/success.html?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url:`${url.origin}/cancel.html`,
      "shipping_address_collection[allowed_countries][0]":"US",
      "phone_number_collection[enabled]":"true",
      allow_promotion_codes:"true"
    });
    let i=0;
    for(const item of items){
      const p=PRODUCTS[item.id], q=Math.max(1,Math.min(20,Number(item.quantity)||1));
      if(!p) continue;
      params.set(`line_items[${i}][quantity]`,String(q));
      params.set(`line_items[${i}][price_data][currency]`,"usd");
      params.set(`line_items[${i}][price_data][unit_amount]`,String(p.price));
      params.set(`line_items[${i}][price_data][product_data][name]`,`YahLume — ${p.name}`);
      i++;
    }
    if(!i) return Response.json({error:"No valid products found."},{status:400});
    const stripe=await fetch("https://api.stripe.com/v1/checkout/sessions",{method:"POST",headers:{Authorization:`Bearer ${env.STRIPE_SECRET_KEY}`,"Content-Type":"application/x-www-form-urlencoded"},body:params});
    const data=await stripe.json();
    if(!stripe.ok) return Response.json({error:data.error?.message||"Stripe checkout could not be created."},{status:stripe.status});
    return Response.json({url:data.url});
   } catch(e){return Response.json({error:"Checkout could not be prepared."},{status:500})}
  }
  return env.ASSETS.fetch(request);
 }
};
