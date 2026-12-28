import {regions} from './core.js'
export let layout=0
export const eventNames=['日常','百廿校庆','国庆']
export function setLayout(index=0){
 layout=index
 for(let [key,group] of regions){
 if(key.startsWith('运动'))group.visible=layout!==1
 if(key.startsWith('百廿'))group.visible=layout===1
 if(key.startsWith('国庆'))group.visible=layout===2
 }
}
