/* Install and update deliberately; never reload an active game automatically. */
(()=>{
 const status=document.getElementById('pwa-status'),button=document.getElementById('pwa-install'),help=document.getElementById('pwa-help'),updateButton=document.getElementById('pwa-update');
 let promptEvent=null,registration=null,reloading=false,updateAccepted=false;
 const installed=()=>window.matchMedia?.('(display-mode: standalone)').matches||navigator.standalone===true;
 function updateInstall(){if(installed()){button.hidden=true;help.hidden=true;}}
 function updateReady(){if(registration?.waiting&&navigator.serviceWorker.controller){updateButton.hidden=false;status.textContent='更新版の準備ができました。好きなタイミングで適用できます。';}}
 updateInstall();
 window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();promptEvent=event;button.hidden=false;});
 window.addEventListener('appinstalled',()=>{promptEvent=null;updateInstall();});
 button.addEventListener('click',async()=>{if(!promptEvent){help.hidden=!help.hidden;return;}try{await promptEvent.prompt();await promptEvent.userChoice;}catch{}finally{promptEvent=null;updateInstall();}});
 if(!window.isSecureContext||!('serviceWorker' in navigator)||location.protocol==='file:'){status.textContent='アプリとして追加するには、公開先のHTTPSアドレスから開いてください。';return;}
 updateButton.addEventListener('click',()=>{
  if(!registration?.waiting)return;
  if(draftDirty||[...draftCache.values()].some(x=>x.dirty)){toast('更新前に、編集中のデッキを保存してください');return;}
  const apply=()=>{const worker=registration?.waiting;if(!worker){updateButton.hidden=true;toast('更新状況が変わりました。次に開いたときに確認します');return;}if(!saveProfile()){toast('セーブを保存できません。先にデータを書き出してください');return;}updateAccepted=true;worker.postMessage({type:'SKIP_WAITING'});};
  if(battle&&battle.phase!=='done')modal('更新版を適用しますか？','<p>育成・所持カード・保存デッキを引き継いで再読み込みします。進行中の対戦は終了します。</p>',[{label:'対戦を続ける'},{label:'更新する',primary:true,run:apply}]);else apply();
 });
 navigator.serviceWorker.addEventListener('controllerchange',()=>{if(updateAccepted&&!reloading){reloading=true;location.reload();}});
 navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>{
  registration=reg;updateReady();
  reg.addEventListener('updatefound',()=>{const worker=reg.installing;worker?.addEventListener('statechange',()=>{if(worker.state==='installed')updateReady();});});
  return navigator.serviceWorker.ready;
 }).then(()=>{if(!registration.waiting)status.textContent='オフライン起動の準備完了';updateReady();}).catch(()=>{status.textContent='オフライン準備ができませんでした。通信中にもう一度開いてください。';});
 window.addEventListener('online',()=>registration?.update().catch(()=>{}));
})();
