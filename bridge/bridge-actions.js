
export function registerActions(actions){
  actions.register({name:"get_tracker_state",effect:"read",availability:"bridge",callerOrigins:["*"],
   description:"Read open issues on this tracker.",
   inputSchema:{type:"object",properties:{},additionalProperties:false},
   execute:()=>({openIssues:[{id:"GitHub issue #1",title:"Checkout discount applied twice"}]})});
}
