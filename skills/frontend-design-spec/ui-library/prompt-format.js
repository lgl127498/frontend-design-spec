// Build plain text from the same selected design as the optional Skill command.
(()=>{
 const picker=document.getElementById('promptFormat');
 const hint=document.getElementById('formatHint');
 const help={
  plain:'无需安装。复制到 AI 对话中，按需附上脱敏后的截图或代码。',
  dollar:'适用于已安装 Skill 且以 $ 调用的助手，例如 Codex。',
  slash:'适用于已安装 Skill 且以 / 调用的助手，例如 Claude Code。'
 };
 function format(command,items=[]){
  hint.textContent=help[picker.value];
  if(!command)return '';
  if(picker.value==='dollar')return command;
  if(picker.value==='slash')return command.replace(/^\$/,'/');
  const edit=command.startsWith('$frontend-design-spec edit ');
  const task=edit?'请按以下要求修改现有页面，保留未提及的内容和交互状态。':'请根据以下要求设计一个可交互的前端页面。';
  const content=command.replace(/^\$frontend-design-spec (edit|full) /,'');
  const details=items.map(item=>{
   const values=Object.entries(item.parameters||{}).map(([k,v])=>k+' '+v).join('，');
   return [item.name,values,item.mobile].filter(Boolean).join(' · ');
  });
  const result=edit?'请给出具体改法和验收步骤。若缺少原页面信息，请先说明需要哪些截图或代码。':'请给出可运行的 HTML、修改指引和设计规格。无法创建文件时，请在回复中给出完整内容。';
  return [task,content,...details,'编号仅供索引，请依据文字描述与实际参数设计。',result].join('\n');
 }
 window.PromptFormat={format,onChange(fn){picker.addEventListener('change',fn)}};
})();
