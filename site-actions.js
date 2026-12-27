
import { App } from "./script.js";
export function registerActions(actions){
  actions.register({name:"get_tracker_state",effect:"read",
   description:"Read open issues on this tracker page. Call before answering about open bugs.",
   inputSchema:{type:"object",properties:{},additionalProperties:false},
   execute:()=>App.page.getState()});
}
