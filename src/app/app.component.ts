import { Component } from '@angular/core';
interface Product { id:string; name:string; category:string; sku:string; quantity:number; min:number; price:number; }
interface Movement { product:string; delta:number; date:string; }
const seed: Product[] = [
{id:'1',name:'Teclado inalámbrico',category:'Tecnología',sku:'TEC-001',quantity:48,min:10,price:129},
{id:'2',name:'Monitor 24 pulgadas',category:'Tecnología',sku:'TEC-002',quantity:12,min:5,price:549},
{id:'3',name:'Mouse ergonómico',category:'Tecnología',sku:'TEC-003',quantity:4,min:12,price:89},
{id:'4',name:'Silla de oficina',category:'Oficina',sku:'OFI-001',quantity:18,min:6,price:399},
{id:'5',name:'Cuaderno A5',category:'Papelería',sku:'PAP-001',quantity:160,min:25,price:18},
{id:'6',name:'Organizador de escritorio',category:'Oficina',sku:'OFI-002',quantity:0,min:8,price:55},
{id:'7',name:'Taza térmica',category:'Accesorios',sku:'ACC-001',quantity:32,min:10,price:45},
{id:'8',name:'Cable USB-C',category:'Tecnología',sku:'TEC-004',quantity:7,min:15,price:29},
{id:'9',name:'Marcadores de colores',category:'Papelería',sku:'PAP-002',quantity:65,min:20,price:22}
];
@Component({selector:'app-root',templateUrl:'./app.component.html'})
export class AppComponent {
  products=this.read<Product[]>('inventory.products',seed);
  movements=this.read<Movement[]>('inventory.movements',[]);
  categories=['Tecnología','Oficina','Papelería','Accesorios'];
  query='';category='Todos';filter='Todos';view:'stock'|'movements'='stock'; sort='name';
  form?:Product; adjustment?:Product; delta=1; message=''; error=''; confirm?:Product;
  get total(){return this.products.reduce((n,p)=>n+p.quantity,0);}
  get value(){return this.products.reduce((n,p)=>n+p.quantity*p.price,0);}
  get low(){return this.products.filter(p=>p.quantity>0&&p.quantity<=p.min).length;}
  get empty(){return this.products.filter(p=>p.quantity===0).length;}
  get visible(){const q=this.query.trim().toLowerCase();return this.products.filter(p=>(!q||[p.name,p.sku,p.category].some(s=>s.toLowerCase().includes(q)))&&(this.category==='Todos'||this.category===p.category)&&(this.filter==='Todos'||this.state(p)===this.filter)).slice().sort((a,b)=>this.sort==='quantity'?a.quantity-b.quantity:a.name.localeCompare(b.name));}
  state(p:Product){return p.quantity===0?'Agotado':p.quantity<=p.min?'Bajo':'Disponible';}
  money(n:number){return new Intl.NumberFormat('es-PE',{style:'currency',currency:'PEN'}).format(n);}
  read<T>(key:string,value:T):T{try{const saved=localStorage.getItem(key);return saved?JSON.parse(saved):value;}catch{return value;}}
  persist(){try{localStorage.setItem('inventory.products',JSON.stringify(this.products));localStorage.setItem('inventory.movements',JSON.stringify(this.movements));}catch{this.message='Cambios guardados en esta sesión, almacenamiento no disponible.';}}
  open(p?:Product){this.error='';this.form=p?{...p}:{id:'',name:'',sku:'',category:this.categories[0],quantity:0,min:5,price:0};}
  save(){const p=this.form;if(!p)return;p.name=p.name.trim();p.sku=p.sku.trim().toUpperCase();if(!p.name||!p.sku||!Number.isInteger(p.quantity)||p.quantity<0||!Number.isInteger(p.min)||p.min<0||!Number.isFinite(p.price)||p.price<0){this.error='Completa los campos con valores válidos.';return;}if(this.products.some(x=>x.sku===p.sku&&x.id!==p.id)){this.error='El SKU ya existe.';return;}const old=this.products.find(x=>x.id===p.id);if(old){this.products=this.products.map(x=>x.id===p.id?{...p}:x);if(p.quantity!==old.quantity)this.log(p,p.quantity-old.quantity);}else {p.id=Date.now().toString();this.products=[...this.products,{...p}];if(p.quantity)this.log(p,p.quantity);}this.form=undefined;this.message='Producto guardado';this.persist();}
  adjust(p:Product){this.adjustment=p;this.delta=1;this.error='';}
  saveAdjustment(){const p=this.adjustment;if(!p)return;if(!Number.isInteger(this.delta)||this.delta===0||p.quantity+this.delta<0){this.error='Ingresa una cantidad entera que no deje el stock negativo.';return;}this.products=this.products.map(x=>x.id===p.id?{...x,quantity:x.quantity+this.delta}:x);this.log(p,this.delta);this.adjustment=undefined;this.message='Existencias actualizadas';this.persist();}
  log(p:Product,delta:number){this.movements=[{product:p.name,delta,date:new Date().toISOString()},...this.movements];}
  remove(){if(!this.confirm)return;this.products=this.products.filter(p=>p.id!==this.confirm?.id);this.confirm=undefined;this.message='Producto eliminado';this.persist();}
  close(){this.form=undefined;this.adjustment=undefined;this.confirm=undefined;this.error='';}
  export(){const rows=[['SKU','Producto','Categoría','Existencias','Mínimo','Precio (PEN)'],...this.visible.map(p=>[p.sku,p.name,p.category,p.quantity,p.min,p.price])];const csv='\uFEFF'+rows.map(r=>r.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(',')).join('\r\n');const u=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=u;a.download='inventario.csv';a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);this.message='Inventario exportado';}
}
