/* Suggerimenti e punti, uguali per scrivi.html e allenati.html.
   La prima volta è un giro per imparare: suggerimenti liberi, niente punti.
   Dalla seconda ogni risposta vale 2 punti e un suggerimento ne toglie 1. */
const Giro={impara:true,pt:0,mx:0,k:'',s:null,salva:null,
  inizia(s,salva,k,fatta){if(!s.p||typeof s.p!='object')s.p={};Object.assign(this,{s,salva,k,impara:!fatta,pt:0,mx:0})},
  conta(p,m=2){if(!this.impara){this.pt+=Math.max(0,p);this.mx+=m}},
  riga(){return this.impara?'<p class="giro"><b>Giro per imparare.</b> I suggerimenti sono liberi.</p>':`<p class="giro"><b>Giro con i punti.</b> Un suggerimento toglie 1 punto.</p>${this.mx?'':'<button class="go no" data-impara>Prima un altro giro per imparare</button>'}`},
  tasto(){return `<button class="go no" data-sug>💡 Un suggerimento${this.impara?'':' (−1 punto)'}</button>`},
  fine(){if(this.impara||!this.mx)return '<p class="giro">Era un giro per imparare. La prossima volta si contano i punti.</p>';
    const v=this.s.p[this.k],r=`<p class="giro"><b>Punti: ${this.pt} su ${this.mx}.</b>${v?` L’altra volta: ${v[0]} su ${v[1]}.${this.pt/this.mx>v[0]/v[1]?' Sei migliorato.':''}`:''}</p>`;this.s.p[this.k]=[this.pt,this.mx];this.salva();return r}};
document.head.insertAdjacentHTML('beforeend','<style>.giro{background:#f1f5f9;border-radius:10px;padding:8px 12px;margin:10px 0}.sug{border:2px solid #b45309;background:#fff8e6;border-radius:14px;padding:10px 14px;margin:12px 0}</style>');
