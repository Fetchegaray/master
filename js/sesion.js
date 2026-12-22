"use strict";
/* Ingreso: el mismo usuario, contraseña y segundo factor de las apps. La base solo responde a un superadministrador (app.only_platform).
   La sesión vive en la pestaña: al cerrarla hay que volver a entrar. A los 30 minutos sin uso se cierra sola. */
const Sesion=(()=>{
  const $=s=>document.querySelector(s), X={c:null}; let factor=null, idle=null;
  const err=e=>{ const m=String((e&&e.message)||e||''); if(/Invalid login/i.test(m)) return 'Correo o contraseña incorrectos.'; if(/banned/i.test(m)) return 'Ese usuario está bloqueado.'; if(/TOTP|invalid.*code|expired/i.test(m)) return 'El código no es válido o venció.'; if(/rate limit|too many/i.test(m)) return 'Demasiados intentos: esperá unos minutos.'; if(/PGRST202|could not find the function|schema cache/i.test((e&&e.code||'')+m)) return 'Falta ejecutar 020_master_bpcal_meteo.sql en Supabase.'; if(/fetch|network/i.test(m)) return 'No hay conexión con la base.'; return m; };
  X.err=err; const msg=t=>{ $('#auMsg').textContent=t||''; }, ver=w=>{ $('#login').hidden=false; $('#auCred').hidden=w!=='auCred'; $('#auMfa').hidden=w!=='auMfa'; msg(''); $('#'+w+' input').focus(); };
  X.rpc=async(f,a)=>{ const {data,error}=await X.c.rpc(f,a||{}); if(error) throw error; return data; };
  const reloj=()=>{ clearTimeout(idle); idle=setTimeout(X.salir,30*6e4); };
  async function seguir(){ const {data:a,error}=await X.c.auth.mfa.getAuthenticatorAssuranceLevel(); if(error) throw error;
    if(a.currentLevel!=='aal2'){ const {data:f}=await X.c.auth.mfa.listFactors(), t=f&&(f.totp||[]).find(x=>x.status==='verified'); if(!t) throw new Error('Primero activá el segundo factor entrando a una de las apps.'); factor=t.id; ver('auMfa'); return; }
    await X.listo(); $('#login').hidden=true; reloj(); ['pointerdown','keydown'].forEach(v=>document.addEventListener(v,reloj,{passive:true})); }
  X.salir=async()=>{ try{ await X.c.auth.signOut({scope:'local'}); }catch(e){} location.reload(); };
  X.iniciar=async()=>{ if(window.top!==window.self){ document.body.textContent='Esta página no se puede abrir dentro de otra.'; return; } X.c=window.supabase.createClient('https://hhyiekkwjxtomrpmrdeb.supabase.co','sb_publishable_YLVLTaq4YZasMmQT0dtcuQ_bDxzpStm',{auth:{storage:sessionStorage,storageKey:'master-sesion',persistSession:true,autoRefreshToken:true,detectSessionInUrl:false}});
    $('#auCred').addEventListener('submit',async e=>{ e.preventDefault(); $('#auGo').disabled=true; msg('Verificando…'); try{ const {error}=await X.c.auth.signInWithPassword({email:$('#auEmail').value.trim(),password:$('#auPw').value}); if(error) throw error; $('#auPw').value=''; await seguir(); }catch(x){ msg(err(x)); } $('#auGo').disabled=false; });
    $('#auMfa').addEventListener('submit',async e=>{ e.preventDefault(); msg('Verificando…'); try{ const {error}=await X.c.auth.mfa.challengeAndVerify({factorId:factor,code:$('#auCode').value.replace(/\D/g,'')}); if(error) throw error; $('#auCode').value=''; await seguir(); }catch(x){ msg(err(x)); } });
    const {data}=await X.c.auth.getSession(); if(data&&data.session) try{ await seguir(); return; }catch(x){ ver('auCred'); msg(err(x)); return; } ver('auCred'); };
  return X; })();
