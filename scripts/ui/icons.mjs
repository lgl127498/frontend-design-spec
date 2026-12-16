import {readFileSync} from 'node:fs';

// Embed the same vector in standalone samples so they can be copied without assets.
const source=readFileSync(new URL('../../skills/frontend-design-spec/assets/lgl.svg',import.meta.url),'utf8').trim();
export const favicon='<link rel="icon" type="image/svg+xml" href="data:image/svg+xml;base64,'+Buffer.from(source).toString('base64')+'">';
const mark=source.replace(' xmlns="http://www.w3.org/2000/svg"','').replace('role="img"','class="lgl" role="img"');
export const studioName='Tomorrow Wksp';
export const drawerBrand='<b class="drawer-brand">'+mark.replaceAll('lgl-gradient','lgl-drawer-gradient')+studioName+'</b>';

const paths={
 home:'M3 10 12 3l9 7v11h-7v-7h-4v7H3z',
 grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
 folder:'M2 6a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z M3 10h18',
 chart:'M3 3v18h18 M8 16v-4 M13 16V6 M18 16V9',
 file:'M5 3h9l5 5v13H5z M14 3v6h5 M9 13h6 M9 17h5',
 user:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0 M4 21v-2c0-6 16-6 16 0v2',
 clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 6v6l4 2',
 menu:'M3 6h18 M3 12h18 M3 18h18',down:'M6 9l6 6 6-6',right:'M9 6l6 6-6 6',close:'M6 6l12 12M6 18 18 6',
 rail:'M3 4h18v16H3z M9 4v16 M13 9l3 3-3 3',check:'M4 12l5 5L20 6',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 11v6 M12 7v.5',
 archive:'M3 4h18v5H3z M5 9v11h14V9 M10 13h4',
 trash:'M3 6h18 M9 6V3h6v3 M5 6l1 15h12l1-15 M10 10v7 M14 10v7',
 new:'M12 4v16 M4 12h16',copy:'M9 9h12v12H9z M15 6V3H3v12h3',
 export:'M12 3v12 M7 10l5 5 5-5 M4 15v6h16v-6',search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l6 6'
};
export function icon(name){
 if(name==='logo')return mark;
 if(!paths[name])throw Error(name);
 return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>';
}
