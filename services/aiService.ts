import {callAI} from '../aiClient';
import {CognitiveElement,SynthesisResult,DiagnosisResult,ChatMessage} from '../types';
export const synthesizeMolecule=(elements:CognitiveElement[])=>callAI<SynthesisResult>('ptce.synthesize',{symbols:elements.map(e=>e.symbol)});
export const diagnoseScenario=(scenario:string)=>callAI<DiagnosisResult>('ptce.analyze',{scenario});
export async function chatWithArchetype(history:ChatMessage[],archetype:SynthesisResult){
 const {name,formula,description,useCase,stability,type}=archetype;
 const result=await callAI<{reply:string}>('ptce.roleplay',{history:history.slice(-5).map(x=>({role:x.role,content:x.content.slice(0,1000)})),archetype:{name,formula,description,useCase,stability,type}});
 return result.reply;
}
