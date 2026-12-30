// Costes en USD. Cada paso se paga solo si se alcanza y cabe entero.
function compare({solo, plan, worker, rescue, retries, budget, check, seconds}) {
  function simulate(planner, steps) {
    let cost=0, time=0, reach=1, cap=0, tests=0, extra=0, escalated=0
    const price = m => (m.input*m.inRate + m.output*m.outRate)/1e6
    function spend(m, verify) {
      const charge=price(m)+(verify ? check : 0)
      if (cap+charge > budget*(1+1e-14)) return false
      cap+=charge
      cost+=reach*charge
      time+=reach*(m.time+(verify ? seconds : 0))
      return true
    }
    let blocked=0, success=0
    if (planner && !spend(planner,false)) blocked=1
    for (const [i,m] of steps.entries()) {
      if (!reach || blocked) break
      if (!spend(m,true)) { blocked=reach; break }
      tests+=reach
      if (i) extra+=reach
      if (planner && i>retries) escalated+=reach
      const passed=reach*m.pass/100
      success+=passed
      reach-=passed
    }
    return {cost,time,success,tests,extra,escalated,blocked,unit:success?cost/success:null}
  }
  const attempts=Array(retries+1)
  const base=simulate(null,attempts.fill(solo))
  const team=simulate(plan,attempts.fill(worker))
  const ladder=simulate(plan,[...attempts,rescue])
  for (const r of [team,ladder]) {
    r.margin=base.unit===null || !r.success ? null : base.unit*r.success-r.cost
  }
  return [base,team,ladder]
}
if (typeof module!=='undefined') module.exports=compare
