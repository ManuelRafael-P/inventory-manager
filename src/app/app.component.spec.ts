import { AppComponent } from './app.component';
describe('Inventory Manager',()=>{
 beforeEach(()=>{localStorage.removeItem('inventory.products');localStorage.removeItem('inventory.movements');});
 afterEach(()=>{localStorage.removeItem('inventory.products');localStorage.removeItem('inventory.movements');});
 it('filters low-stock products',()=>{const a=new AppComponent();a.filter='Bajo';expect(a.visible.length).toBe(2);});
 it('creates a product and prevents duplicate SKU',()=>{const a=new AppComponent();const total=a.products.length;a.open();Object.assign(a.form!,{name:'Demo',sku:'DEMO',quantity:2,price:10});a.save();expect(a.products.length).toBe(total+1);a.open();Object.assign(a.form!,{name:'Duplicate',sku:'DEMO'});a.save();expect(a.error).toContain('SKU');expect(a.products.length).toBe(total+1);});
 it('adjusts stock and rejects negative stock',()=>{const a=new AppComponent();const p=a.products[0];a.adjust(p);a.delta=-p.quantity-1;a.saveAdjustment();expect(a.error).toBeTruthy();a.delta=3;a.saveAdjustment();expect(a.products[0].quantity).toBe(p.quantity+3);expect(a.movements[0].delta).toBe(3);});
});
