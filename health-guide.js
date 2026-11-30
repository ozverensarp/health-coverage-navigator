// Suggest catalogue services for confirmation; never diagnose or calculate prices here.
module.exports = function guide(message, detect) {
 const q=message.slice(0,1200).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 if(/chest pain|chest pressure|dor no peito|can.?t breathe|cannot breathe|difficulty breathing|falta de ar/.test(q))return {urgent:true,services:[],source:'local'};
 const known=detect(q);
 return {source:'local',services:/\b(arm|shoulder|wrist|elbow|braco|ombro|cotovelo)\b/.test(q)?['orthopedics','gp']:/\b(flu|gripe)\b/.test(q)?['gp']:known?[known]:[]};
};
