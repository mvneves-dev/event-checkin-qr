import QRCode from 'qrcode'
import { baixarArquivo } from './nucleo'
const cache=new Map<string,string>()
export function montarPayloadQR(eventoId:string,codigoIngresso:string):string{return`NVXEVT|${eventoId.trim()}|${codigoIngresso.trim().toUpperCase()}`}
export function extrairEventoDoPayload(textoLido:string):string|null{const parts=textoLido.trim().split('|');return parts.length===3&&parts[0].toUpperCase()==='NVXEVT'?parts[1].trim():null}
export function extrairCodigoDoPayload(textoLido:string):string|null{const value=textoLido.trim().toUpperCase();if(value.startsWith('NVXEVT|')){const parts=value.split('|');return parts.length===3&&parts[2].startsWith('EVT-')?parts[2]:null}return/^EVT-[A-Z0-9-]+$/.test(value)?value:null}
export async function gerarQRDataUrl(payload:string,largura=320):Promise<string>{const key=`${largura}:${payload}`;const cached=cache.get(key);if(cached)return cached;const url=await QRCode.toDataURL(payload,{width:largura,errorCorrectionLevel:'M',margin:2,color:{dark:'#0D0E11',light:'#FFFFFF'}});cache.set(key,url);return url}
export async function baixarQRComoPng(payload:string,nomeArquivo:string):Promise<void>{const url=await gerarQRDataUrl(payload,640);const response=await fetch(url);const blob=await response.blob();baixarArquivo(blob,nomeArquivo.endsWith('.png')?nomeArquivo:`${nomeArquivo}.png`)}
