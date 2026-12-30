const test=require('node:test')
const assert=require('node:assert/strict')
const compare=require('./engine')
const model=(pass=50)=>({input:100000,output:200000,inRate:2,outRate:4,time:2,pass})
const run=opts=>compare({solo:model(),plan:model(),worker:model(),rescue:model(100),seconds:1,check:1,retries:1,budget:7,...opts})
test('entrada + salida + pruebas y reintento ponderado',()=>{
 assert.deepEqual(run()[0],{cost:3,success:.75,tests:1.5,time:4.5,unit:4,extra:.5,blocked:0,escalated:0})
})
test('plan una vez, rescate condicional y equilibrio',()=>{
 const [,t,r]=run()
 assert.equal(t.cost,4)
 assert.equal(t.margin,-1)
 assert.equal(r.success,1)
 assert.equal(r.escalated,.25)
 assert.equal(r.time,7.25)
 assert.equal(r.margin,-.5)
})
test('presupuesto exacto permite segundo intento pero corta rescate',()=>{
 const r=run({budget:5})[2]
 assert.equal(r.blocked,.25)
 assert.equal(r.escalated,0)
 assert.equal(r.success,.75)
})
test('sin presupuesto ni éxito no hay división por cero',()=>{
 for(const r of run({budget:0})) {
  assert.equal(r.unit,null)
  assert.equal(r.cost,0)
  assert.equal(r.blocked,1)
 }
 assert.equal(run({solo:model(0)})[1].margin,null)
})
test('sin reintentos se permite rescate y se paga el fallo',()=>{
 const r=run({retries:0,worker:model(0)})[2]
 assert.equal(r.cost,5)
 assert.equal(r.success,1)
})
test('éxito inmediato evita todos los pasos restantes',()=>{
 assert.equal(run({worker:model(100)})[2].tests,1)
})
