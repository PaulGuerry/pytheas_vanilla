// PFIC infographic: where each PFIC protein acts and what fails without it (the ten types of the release's
// PFIC aliases). A schematic drawn by hand, every element taken from the papers listed in REFS; proteins of
// the query's genes are highlighted ("mechanism PFIC2", "mechanism MYO5B").
import { esc, T } from './common.js';
import { qlink } from '../ui/pages.js';

const LOW = { stroke: '#1f6fb2', fill: '#dceaf7' };     // serum GGT normal or low
const HIGH = { stroke: '#b45309', fill: '#fde4cc' };    // serum GGT high
const INK = '#1f2328', MUTED = '#5f6368', CELL = '#fbf6ec', CELL_LINE = '#c9b48f', BILE = '#f1edc4';
const FONT = 'font-family="Inter, system-ui, -apple-system, Segoe UI, Roboto, sans-serif"';

// Papers behind the figure and table. read: false = checked against the abstract only (shown as "not read in full").
export const REFS = {
  bull1998: { cite: 'Bull et al. 1998', doi: '10.1038/ng0398-219', read: false },
  strautnieks1998: { cite: 'Strautnieks et al. 1998', doi: '10.1038/3034', read: false },
  devree1998: { cite: 'de Vree et al. 1998', doi: '10.1073/pnas.95.1.282', read: true },
  paulusma2006: { cite: 'Paulusma et al. 2006', doi: '10.1002/hep.21212', read: true },
  sambrotta2014: { cite: 'Sambrotta et al. 2014', doi: '10.1038/ng.2918', read: true },
  kazmierczak2015: { cite: 'Kazmierczak et al. 2015', doi: '10.1523/JNEUROSCI.1965-15.2015', read: true },
  gomezospina2016: { cite: 'Gomez-Ospina et al. 2016', doi: '10.1038/ncomms10713', read: true },
  gonzales2017: { cite: 'Gonzales et al. 2017', doi: '10.1002/hep.28779', read: false },
  qiu2017: { cite: 'Qiu et al. 2017', doi: '10.1002/hep.29020', read: true },
  maddirevula2019: { cite: 'Maddirevula et al. 2019', doi: '10.1038/s41436-018-0288-x', read: true },
  unlusoy2019: { cite: 'Ünlüsoy Aksu et al. 2019', doi: '10.1002/hep4.1320', read: true },
  gao2020: { cite: 'Gao et al. 2020', doi: '10.1002/hep.31087', read: true },
  zhang2020: { cite: 'Zhang et al. 2020', doi: '10.1111/liv.14422', read: false },
  luan2020: { cite: 'Luan et al. 2020', doi: '10.1136/jmedgenet-2019-106706', read: false },
  mandato2021: { cite: 'Mandato et al. 2021', doi: '10.1186/s13023-021-01775-8', read: true },
};

// The ten types. ggt: serum GGT in the disease. Texts: [English, French].
export const TYPES = [
  { type: 'PFIC1', gene: 'ATP8B1', protein: 'FIC1', ggt: 'low', refs: ['bull1998', 'paulusma2006', 'gomezospina2016'],
    where: ['Canalicular membrane', 'Membrane canaliculaire'],
    role: ['Aminophospholipid flippase that keeps phosphatidylserine on the inner leaflet of the canalicular membrane. In Atp8b1-deficient mice phosphatidylserine reached the bile, the membrane resisted hydrophobic bile salts less, and their transport into bile was impaired although BSEP was in place.',
      'Flippase d’aminophospholipides qui maintient la phosphatidylsérine sur le feuillet interne de la membrane canaliculaire. Chez la souris déficiente en Atp8b1, la phosphatidylsérine passait dans la bile, la membrane résistait moins aux sels biliaires hydrophobes, et leur transport vers la bile était altéré alors que BSEP était en place.'] },
  { type: 'PFIC2', gene: 'ABCB11', protein: 'BSEP', ggt: 'low', refs: ['strautnieks1998', 'gomezospina2016'],
    where: ['Canalicular membrane', 'Membrane canaliculaire'],
    role: ['Bile salt export pump: pumps bile salts from the hepatocyte into the bile canaliculus.', 'Pompe d’export des sels biliaires : les pompe de l’hépatocyte vers le canalicule biliaire.'] },
  { type: 'PFIC3', gene: 'ABCB4', protein: 'MDR3', ggt: 'high', refs: ['devree1998'],
    where: ['Canalicular membrane', 'Membrane canaliculaire'],
    role: ['Translocates phosphatidylcholine into bile; MDR3 was absent from the canaliculi of patients’ livers. Mice without its homologue secrete no biliary phospholipid and develop bile-duct proliferation and fibrosis.',
      'Transloque la phosphatidylcholine dans la bile ; MDR3 était absente des canalicules dans le foie des patients. Les souris sans son homologue ne sécrètent pas de phospholipides biliaires et développent une prolifération des canaux biliaires et une fibrose.'] },
  { type: 'PFIC4', gene: 'TJP2', protein: 'ZO-2', ggt: 'low', refs: ['sambrotta2014'],
    where: ['Tight junctions', 'Jonctions serrées'],
    role: ['Scaffold of the tight junctions that seal the canaliculus; without it claudin-1 fails to localise and the junctions are disrupted.', 'Charpente des jonctions serrées qui scellent le canalicule ; sans elle, la claudine-1 ne se localise pas et les jonctions sont désorganisées.'] },
  { type: 'PFIC5', gene: 'NR1H4', protein: 'FXR', ggt: 'low', refs: ['gomezospina2016'],
    where: ['Nucleus (liver and intestine)', 'Noyau (foie et intestin)'],
    role: ['Bile acid-activated nuclear receptor; patients had no detectable BSEP at the canaliculi. In the intestine FXR regulates FGF19, which represses bile acid synthesis (CYP7A1) in the liver.',
      'Récepteur nucléaire activé par les acides biliaires ; chez les patients, BSEP était indétectable aux canalicules. Dans l’intestin, FXR régule FGF19, qui réprime la synthèse des acides biliaires (CYP7A1) dans le foie.'] },
  { type: 'PFIC6', gene: 'SLC51A', protein: 'OSTα', ggt: 'high', refs: ['gao2020'],
    where: ['Basolateral membrane of the enterocyte', 'Membrane basolatérale de l’entérocyte'],
    role: ['With OSTβ, exports bile acids from the intestinal cell into the portal blood (enterohepatic circulation); deficiency gave cholestasis, liver fibrosis and congenital diarrhoea.',
      'Avec OSTβ, exporte les acides biliaires de la cellule intestinale vers le sang porte (cycle entérohépatique) ; le déficit a donné une cholestase, une fibrose hépatique et une diarrhée congénitale.'] },
  { type: 'PFIC7', gene: 'USP53', protein: 'USP53', ggt: 'low', refs: ['kazmierczak2015', 'maddirevula2019', 'zhang2020'],
    where: ['Tight junctions', 'Jonctions serrées'],
    role: ['Binds the tight-junction scaffolds TJP1 and TJP2 through its C-terminal tail; cholestasis with low GGT, with or without hearing loss.', 'Se lie aux protéines de charpente des jonctions serrées TJP1 et TJP2 par sa queue C-terminale ; cholestase à GGT basse, avec ou sans surdité.'] },
  { type: 'PFIC8', gene: 'KIF12', protein: 'KIF12', ggt: 'high', refs: ['unlusoy2019', 'maddirevula2019'],
    where: ['Microtubules (place in the liver not settled)', 'Microtubules (place dans le foie non établie)'],
    role: ['Kinesin, a microtubule motor protein; cholestasis with high GGT, sclerosing cholangitis in some families.', 'Kinésine, moteur moléculaire des microtubules ; cholestase à GGT élevée, cholangite sclérosante dans certaines familles.'] },
  { type: 'PFIC9', gene: 'ZFYVE19', protein: 'ZFYVE19', ggt: 'high', refs: ['luan2020', 'mandato2021'],
    where: ['Centrioles and primary cilia', 'Centrioles et cils primaires'],
    role: ['Regulator of abscission at the end of cell division; patients’ cells have abnormal centrioles and cilia; congenital hepatic fibrosis and sclerosing cholangiopathy.',
      'Régulateur de l’abscission en fin de division cellulaire ; les cellules des patients ont des centrioles et des cils anormaux ; fibrose hépatique congénitale et cholangiopathie sclérosante.'] },
  { type: 'PFIC10', gene: 'MYO5B', protein: 'MYO5B', ggt: 'low', refs: ['qiu2017', 'gonzales2017'],
    where: ['Recycling endosomes, apical side', 'Endosomes de recyclage, pôle apical'],
    role: ['Motor protein that, with RAB11A, targets BSEP to the canalicular membrane; in patients BSEP staining at the canaliculi was weak or displaced.',
      'Moteur moléculaire qui, avec RAB11A, adresse BSEP à la membrane canaliculaire ; chez les patients, le marquage de BSEP aux canalicules était faible ou déplacé.'] },
];
const BY_GENE = new Map(TYPES.map((t) => [t.gene, t]));

const tw = (s, px, bold = false) => [...s].length * px * (bold ? 0.6 : 0.55);
const text = (x, y, s, { size = 11, anchor = 'start', fill = INK, weight = 400, italic = false, rotate = null } = {}) =>
  `<text x="${x}" y="${y}" font-size="${size}" text-anchor="${anchor}" fill="${fill}"${weight !== 400 ? ` font-weight="${weight}"` : ''}${italic ? ' font-style="italic"' : ''}${rotate != null ? ` transform="rotate(${rotate} ${x} ${y})"` : ''}>${esc(s)}</text>`;
const arrowDefs = `<defs>
  <marker id="mx-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${MUTED}"/></marker>
</defs>`;
const arrow = (x1, y1, x2, y2, { dash = false, width = 1.4, both = false } = {}) =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${MUTED}" stroke-width="${width}"${dash ? ' stroke-dasharray="4 3"' : ''} marker-end="url(#mx-arrow)"${both ? ' marker-start="url(#mx-arrow)"' : ''}/>`;

/** A protein: rounded box with its name and "PFICn · GENE", coloured by serum GGT; cx, cy = centre. */
function protein(gene, cx, cy, hl, label = null) {
  const t = BY_GENE.get(gene);
  const c = t.ggt === 'high' ? HIGH : LOW;
  const on = hl.size && hl.has(gene);
  const off = hl.size && !hl.has(gene);
  const name = label || t.protein;
  const w = Math.max(tw(name, 12, true), tw(`${t.type} · ${gene}`, 10)) + 16, h = 34;
  return `<g opacity="${off ? 0.35 : 1}"><title>${esc(`${t.type}: ${gene} (${t.protein})`)}</title>
    <rect x="${(cx - w / 2).toFixed(1)}" y="${cy - h / 2}" width="${w.toFixed(1)}" height="${h}" rx="8" fill="${on ? c.stroke : c.fill}" stroke="${c.stroke}" stroke-width="${on ? 2.5 : 1.4}"/>
    <text x="${cx}" y="${cy - 3}" font-size="12" font-weight="700" text-anchor="middle" fill="${on ? '#fff' : INK}">${esc(name)}</text>
    <text x="${cx}" y="${cy + 11}" font-size="10" text-anchor="middle" fill="${on ? '#fff' : MUTED}">${esc(t.type)} · <tspan font-style="italic">${esc(gene)}</tspan></text></g>`;
}

/** The infographic, 880 × 560. hl: genes to highlight (empty: none). */
export function pficInfographic(hl = new Set()) {
  const W = 880, H = 560;
  let s = '';
  // legend
  s += `<rect x="10" y="8" width="14" height="11" rx="3" fill="${LOW.fill}" stroke="${LOW.stroke}"/>` + text(30, 18, T('serum GGT normal or low', 'GGT sérique normale ou basse'), { size: 10 });
  s += `<rect x="190" y="8" width="14" height="11" rx="3" fill="${HIGH.fill}" stroke="${HIGH.stroke}"/>` + text(210, 18, T('serum GGT high', 'GGT sérique élevée'), { size: 10 });
  s += text(W - 10, 18, T('Schematic, not to scale', 'Schéma, sans échelle'), { size: 10, anchor: 'end', fill: MUTED });

  // blood, two hepatocytes, canaliculus
  s += `<rect x="10" y="36" width="44" height="514" rx="6" fill="#f3dede"/>` + text(36, 293, T('Blood (sinusoid)', 'Sang (sinusoïde)'), { size: 11, anchor: 'middle', rotate: -90, fill: MUTED });
  s += `<rect x="62" y="36" width="410" height="514" rx="26" fill="${CELL}" stroke="${CELL_LINE}" stroke-width="1.5"/>`;
  s += `<rect x="472" y="36" width="140" height="514" rx="26" fill="${CELL}" stroke="${CELL_LINE}" stroke-width="1.5"/>`;
  s += text(78, 58, T('Hepatocyte', 'Hépatocyte'), { size: 12, weight: 700 });
  s += text(542, 58, T('Hepatocyte', 'Hépatocyte'), { size: 12, weight: 700, anchor: 'middle' });
  s += `<rect x="436" y="210" width="72" height="180" rx="30" fill="${BILE}" stroke="${CELL_LINE}" stroke-width="1.5"/>`;
  s += text(516, 296, T('bile', 'canalicule'), { size: 10, fill: MUTED }) + text(516, 309, T('canaliculus', 'biliaire'), { size: 10, fill: MUTED });
  // tight junctions where the two cells meet above and below the canaliculus
  for (const y of [204, 396]) s += `<rect x="463" y="${y - 7}" width="18" height="14" rx="4" fill="#6b5b45"/>`;
  s += text(516, 228, T('tight junction', 'jonction serrée'), { size: 10, fill: MUTED }) + `<line x1="514" y1="224" x2="483" y2="207" stroke="${MUTED}" stroke-width="1"/>`;
  s += text(516, 380, T('tight junction', 'jonction serrée'), { size: 10, fill: MUTED }) + `<line x1="514" y1="376" x2="483" y2="393" stroke="${MUTED}" stroke-width="1"/>`;

  // uptake from blood, FXR in the nucleus
  s += arrow(48, 112, 132, 112) + text(66, 102, T('bile salts', 'sels biliaires'), { size: 10, fill: MUTED });
  s += `<ellipse cx="200" cy="452" rx="118" ry="70" fill="#efe5d1" stroke="#b59f78" stroke-width="1.3"/>` + text(200, 402, T('Nucleus', 'Noyau'), { size: 10, anchor: 'middle', fill: MUTED });
  s += protein('NR1H4', 150, 446, hl);
  s += text(198, 442, T('bile salts activate FXR,', 'sels biliaires → FXR,'), { size: 10, fill: MUTED });
  s += text(198, 455, T('which drives BSEP', 'qui induit'), { size: 10, fill: MUTED });
  s += text(198, 468, T('expression', 'l’expression de BSEP'), { size: 10, fill: MUTED });
  s += arrow(100, 126, 118, 426, { dash: true });
  s += arrow(150, 410, 150, 174, { dash: true });

  // MYO5B carries BSEP to the canalicular membrane
  s += `<circle cx="150" cy="150" r="20" fill="#fff" stroke="${LOW.stroke}" stroke-width="1.2"/>` + text(150, 154, 'BSEP', { size: 10, anchor: 'middle', fill: LOW.stroke, weight: 700 });
  s += `<line x1="170" y1="150" x2="203" y2="150" stroke="${MUTED}" stroke-width="1.4"/>`;
  s += protein('MYO5B', 262, 150, hl, 'MYO5B + RAB11A');
  s += arrow(322, 160, 432, 226);
  s += text(262, 182, T('carry BSEP to the', 'adressent BSEP à la'), { size: 10, anchor: 'middle', fill: MUTED }) + text(262, 195, T('canalicular membrane', 'membrane canaliculaire'), { size: 10, anchor: 'middle', fill: MUTED });

  // canalicular transporters
  const canal = [['ABCB11', 252, T('bile salts → bile', 'sels biliaires → bile'), 'out'], ['ABCB4', 304, T('phosphatidylcholine → bile', 'phosphatidylcholine → bile'), 'out'],
    ['ATP8B1', 356, T('phosphatidylserine flipped in', 'phosphatidylsérine ramenée'), 'in']];
  for (const [g, y, lab, dir] of canal) {
    s += protein(g, 382, y, hl);
    s += dir === 'out' ? arrow(433, y, 468, y) : arrow(468, y, 433, y);
    s += text(326, y + 4, lab, { size: 10, anchor: 'end', fill: MUTED });
  }

  // tight-junction proteins in the neighbouring hepatocyte, with leaders to the junctions
  s += protein('TJP2', 542, 132, hl, 'ZO-2 (TJP2)') + `<line x1="499" y1="149" x2="476" y2="197" stroke="${MUTED}" stroke-width="1"/>`;
  s += text(542, 164, T('with claudin-1', 'avec claudine-1'), { size: 10, anchor: 'middle', fill: MUTED });
  s += protein('USP53', 542, 452, hl) + `<line x1="520" y1="435" x2="476" y2="403" stroke="${MUTED}" stroke-width="1"/>`;
  s += text(542, 484, T('binds TJP1/TJP2', 'lie TJP1/TJP2'), { size: 10, anchor: 'middle', fill: MUTED });

  // inset: bile duct
  s += `<rect x="626" y="36" width="244" height="250" rx="12" fill="#fff" stroke="#d9d9d9"/>` + text(638, 58, T('Bile duct', 'Canal biliaire'), { size: 12, weight: 700 });
  s += text(748, 80, T('cholangiocytes, primary cilia', 'cholangiocytes, cils primaires'), { size: 10, anchor: 'middle', fill: MUTED });
  s += `<ellipse cx="748" cy="150" rx="96" ry="58" fill="${CELL}" stroke="${CELL_LINE}" stroke-width="1.3"/><ellipse cx="748" cy="150" rx="42" ry="24" fill="${BILE}" stroke="${CELL_LINE}"/>`;
  for (const a of [200, 240, 300, 340, 20, 60, 120, 160]) {
    const r = (a * Math.PI) / 180, x0 = 748 + 42 * Math.cos(r), y0 = 150 + 24 * Math.sin(r);
    s += `<line x1="${x0.toFixed(1)}" y1="${y0.toFixed(1)}" x2="${(748 + 30 * Math.cos(r)).toFixed(1)}" y2="${(150 + 14 * Math.sin(r)).toFixed(1)}" stroke="#6b5b45" stroke-width="1.6"/>`;
  }
  s += protein('ZFYVE19', 692, 236, hl) + text(692, 266, T('centrioles, cilia', 'centrioles, cils'), { size: 10, anchor: 'middle', fill: MUTED });
  s += protein('KIF12', 806, 236, hl) + text(806, 266, T('kinesin motor', 'kinésine'), { size: 10, anchor: 'middle', fill: MUTED });
  s += `<line x1="704" y1="219" x2="720" y2="196" stroke="${MUTED}" stroke-width="1"/>`;

  // inset: ileum
  s += `<rect x="626" y="300" width="244" height="250" rx="12" fill="#fff" stroke="#d9d9d9"/>` + text(638, 322, T('Ileum', 'Iléon'), { size: 12, weight: 700 });
  s += text(748, 342, T('gut lumen: bile salts reabsorbed', 'lumière : sels biliaires réabsorbés'), { size: 10, anchor: 'middle', fill: MUTED });
  let mv = '';
  for (let x = 668; x < 828; x += 10) mv += `<rect x="${x}" y="350" width="5" height="12" rx="2.5" fill="${CELL}" stroke="${CELL_LINE}" stroke-width="0.8"/>`;
  s += mv + `<rect x="664" y="360" width="168" height="98" rx="10" fill="${CELL}" stroke="${CELL_LINE}" stroke-width="1.3"/>` + text(676, 378, T('Enterocyte', 'Entérocyte'), { size: 10, fill: MUTED });
  s += protein('SLC51A', 748, 448, hl, 'OSTα/β');
  s += arrow(748, 464, 748, 500);
  s += `<rect x="638" y="502" width="220" height="38" rx="6" fill="#f3dede"/>` + text(748, 525, T('portal blood → liver', 'sang porte → foie'), { size: 10, anchor: 'middle', fill: MUTED });
  s += text(748, 396, T('FXR also acts here:', 'FXR agit aussi ici :'), { size: 10, anchor: 'middle', fill: MUTED });
  s += text(748, 409, T('FGF19 tells the liver', 'FGF19 réduit la synthèse'), { size: 10, anchor: 'middle', fill: MUTED });
  s += text(748, 422, T('to make less bile acid', 'des acides biliaires du foie'), { size: 10, anchor: 'middle', fill: MUTED });

  const title = T('Proteins of PFIC types 1–10', 'Protéines des PFIC de type 1 à 10');
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${esc(title)}" ${FONT}>
<title>${esc(title)}</title>${arrowDefs}<rect width="${W}" height="${H}" fill="#fff"/>${s}</svg>`;
}

const refLink = (k) => {
  const r = REFS[k];
  return `<a href="https://doi.org/${esc(r.doi)}" target="_blank" rel="noopener">${esc(r.cite)}</a>${r.read ? '' : ` <span class="muted">${T('(not read in full)', '(non lu en entier)')}</span>`}`;
};

export const mechanism = {
  run(q) {
    const { ast, ctx, L } = q;
    const asked = new Set([...ast.cohorts.flatMap((c) => c.filters), ...ast.among].filter((f) => f.field === 'gene').flatMap((f) => f.values));
    const hl = new Set([...asked].filter((g) => BY_GENE.has(g)));
    const other = [...asked].filter((g) => !BY_GENE.has(g));
    const n = new Map(TYPES.map((t) => [t.gene, ctx.prepped.filter((pp) => (pp.p.dis || []).includes('PFIC') && (pp.p.gene || []).includes(t.gene)).length]));
    const lang = T(0, 1);
    const rows = TYPES.map((t) => {
      const c = t.ggt === 'high' ? HIGH : LOW;
      return `<tr${hl.size && !hl.has(t.gene) ? ' class="faded"' : ''}><td><span class="swatch" style="background:${c.fill};border:1px solid ${c.stroke}"></span>${qlink(t.type, L, t.type)}</td>
        <td><i>${esc(t.gene)}</i> (${esc(t.protein)})</td><td>${esc(t.where[lang])}</td><td>${esc(t.role[lang])}</td>
        <td>${t.ggt === 'high' ? T('high', 'élevée') : T('normal or low', 'normale ou basse')}</td><td class="num">${n.get(t.gene)}</td>
        <td>${t.refs.map(refLink).join('; ')}</td></tr>`;
    }).join('');
    const head = [T('Type', 'Type'), T('Gene (protein)', 'Gène (protéine)'), T('Where it acts', 'Où elle agit'), T('Role, and what fails', 'Rôle, et ce qui fait défaut'),
      T('Serum GGT', 'GGT sérique'), T('Patients in PytheasDB', 'Patients dans PytheasDB'), T('Sources', 'Sources')];
    const table = `<div class="table-wrap"><table class="data mechanism"><thead><tr>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows}</tbody></table></div>`;
    const name = hl.size ? [...hl].map((g) => BY_GENE.get(g).type).join('_') : 'all';
    const notes = [
      T('Each protein is drawn where it acts; colours give serum GGT in the disease. A gene named in the query is highlighted (mechanism PFIC2, mechanism MYO5B).',
        'Chaque protéine est dessinée là où elle agit ; les couleurs indiquent la GGT sérique dans la maladie. Un gène nommé dans la requête est mis en évidence (mécanisme PFIC2, mécanisme MYO5B).'),
      T('Patients: records with the disease label PFIC and the gene of the type, in this release.', 'Patients : fiches avec le libellé de maladie PFIC et le gène du type, dans cette version.'),
      ...(other.length ? [T(`Not among the PFIC types 1–10: ${other.join(', ')}.`, `Hors des PFIC de type 1 à 10 : ${other.join(', ')}.`)] : []),
      ...(Object.values(REFS).some((r) => !r.read) ? [T('(not read in full): checked against the abstract only.', '(non lu en entier) : vérifié sur le résumé seulement.')] : []),
    ];
    return { figures: [{ name: `pfic_mechanism_${name}`, svg: pficInfographic(hl) }], html: table,
      csv: { name: 'pfic_mechanism', rows: TYPES.map((t) => ({ type: t.type, gene: t.gene, protein: t.protein, where: t.where[0], role: t.role[0], serum_ggt: t.ggt,
        patients: n.get(t.gene), sources: t.refs.map((k) => `${REFS[k].cite} doi:${REFS[k].doi}`).join('; ') })) }, notes };
  },
};
