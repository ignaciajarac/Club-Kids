import { useState, useEffect } from "react";

const CSS_MAP = {
  ROSADO:"#FF8FAB", ROSADA:"#FF8FAB", ROSADOS:"#FF8FAB", ROSADAS:"#FF8FAB",
  FUCSIA:"#FF1493",
  CELESTE:"#87CEEB", CELESTES:"#87CEEB",
  AZUL:"#4169E1",   AZULES:"#4169E1",
  ROJO:"#E63946",   ROJA:"#E63946",   ROJOS:"#E63946",   ROJAS:"#E63946",
  VERDE:"#3CB371",  VERDES:"#3CB371",
  AMARILLO:"#FFD700", AMARILLA:"#FFD700", AMARILLOS:"#FFD700", AMARILLAS:"#FFD700",
  NARANJA:"#FF8C00",  NARANJAS:"#FF8C00",
  MORADO:"#7C3AED", MORADA:"#7C3AED", MORADOS:"#7C3AED", MORADAS:"#7C3AED",
  LILA:"#E9D5FF",   LILAS:"#E9D5FF",
  NEGRO:"#2C2C2C",  NEGRA:"#2C2C2C",  NEGROS:"#2C2C2C",  NEGRAS:"#2C2C2C",
  BLANCO:"#F5F5F5", BLANCA:"#F5F5F5", BLANCOS:"#F5F5F5", BLANCAS:"#F5F5F5",
  DORADO:"#DAA520", DORADA:"#DAA520", DORADOS:"#DAA520",
  TURQUESA:"#20B2AA",
};

const FEMENINO  = new Set(["ROSADO","ROSADA","ROSADOS","ROSADAS","FUCSIA","AMARILLO","AMARILLA","AMARILLOS","AMARILLAS","MORADO","MORADA","MORADOS","MORADAS","TURQUESA","LILA","LILAS"]);
const MASCULINO = new Set(["VERDE","VERDES","CELESTE","CELESTES","NEGRO","NEGRA","NEGROS","NEGRAS","AZUL","AZULES","NARANJA","NARANJAS"]);

function resolveColor(colorStr, genero) {
  if (!colorStr) return colorStr;
  const parts = colorStr.split("/").map(s => s.trim());
  if (parts.length === 1) return colorStr;
  const g = genero || "nina";
  if (g === "nina") {
    return parts.find(p => FEMENINO.has(p.toUpperCase()))
      || parts.find(p => !MASCULINO.has(p.toUpperCase()))
      || parts[0];
  } else {
    return parts.find(p => MASCULINO.has(p.toUpperCase()))
      || parts.find(p => !FEMENINO.has(p.toUpperCase()))
      || parts[1] || parts[0];
  }
}

function getCSS(str) {
  if (!str) return ["#ddd"];
  return str.split("/").map(s => CSS_MAP[s.trim().toUpperCase()] || "#ddd");
}

function ColorChip({ color, genero }) {
  const resolved = resolveColor(color, genero);
  if (!resolved) return <span style={{color:"#bbb",fontSize:11}}>—</span>;
  const cols = getCSS(resolved);
  const bg = cols.length > 1 ? `linear-gradient(135deg,${cols[0]} 50%,${cols[1]} 50%)` : cols[0];
  return (
    <div style={{display:"flex",alignItems:"center",gap:4}}>
      <div style={{width:14,height:14,borderRadius:3,flexShrink:0,border:"1px solid rgba(0,0,0,.12)",background:bg}}/>
      <span style={{fontSize:10,fontWeight:600,color:"#555",whiteSpace:"nowrap"}}>{resolved}</span>
    </div>
  );
}

const THEME_COLORS = {
  "Stitch y Angela":         { plato:"CELESTE",        vaso:"ROSADO",         servilleta:"ROSADA",        caja:"ROSADA" },
  "Lilo y Stitch":           { plato:"FUCSIA/CELESTE",  vaso:"TURQUESA/AZUL",  servilleta:"TURQUESA/AZUL", caja:"FUCSIA/CELESTE" },
  "Disney Princesas":        { plato:"ROSADO",          vaso:"FUCSIA",         servilleta:"FUCSIA",        caja:"ROSADA" },
  "Pokemon":                 { plato:"ROJO",            vaso:"AMARILLO",       servilleta:"NARANJA",       caja:"AMARILLA" },
  "Roblox":                  { plato:"CELESTE/ROSADO",  vaso:"AMARILLO/MORADO",servilleta:"CELESTE/MORADA",caja:"AZUL/ROSADA" },
  "Minecraft":               { plato:"VERDE/ROSADO",    vaso:"CELESTE",        servilleta:"VERDE/ROSADA",  caja:"VERDE/ROSADA" },
  "Capibara":                { plato:"FUCSIA/CELESTE",  vaso:"DORADO",         servilleta:"FUCSIA/CELESTE",caja:"BLANCA" },
  "Bluey":                   { plato:"CELESTE",         vaso:"DORADO",         servilleta:"CELESTE",       caja:"BLANCA" },
  "Cinnamorrol":             { plato:"CELESTE",         vaso:"ROSADO",         servilleta:"ROSADA",        caja:"ROSADA" },
  "Twice":                   { plato:"ROSADO",          vaso:"ROJO",           servilleta:"ROJA",          caja:"ROSADA" },
  "Black Pink":              { plato:"ROSADO",          vaso:"NEGRO",          servilleta:"NEGRA",         caja:"ROSADA" },
  "Barbie":                  { plato:"FUCSIA",          vaso:"CELESTE",        servilleta:"CELESTE",       caja:"FUCSIA" },
  "Hotel Hazbin":            { plato:"ROJO",            vaso:"NEGRO",          servilleta:"NEGRA",         caja:"ROJA" },
  "Hello Kitty":             { plato:"FUCSIA",          vaso:"TURQUESA",       servilleta:"TURQUESA",      caja:"FUCSIA" },
  "Mickey y Minnie":         { plato:"CELESTE",         vaso:"MORADO",         servilleta:"MORADO",        caja:"CELESTE" },
  "Hot Wheels":              { plato:"AZUL",            vaso:"AMARILLO",       servilleta:"NARANJA",       caja:"AZUL" },
  "Sonic":                   { plato:"AZUL",            vaso:"AMARILLO",       servilleta:"AMARILLO",      caja:"AZUL" },
  "Mario Bros":              { plato:"ROJO",            vaso:"AZUL",           servilleta:"ROJA",          caja:"AZUL" },
  "Messi":                   { plato:"ROSADO",          vaso:"BLANCO",         servilleta:"NEGRA",         caja:"BLANCA" },
  "Colo Colo":               { plato:"NEGRO",           vaso:"BLANCO",         servilleta:"NEGRA",         caja:"BLANCA/NEGRA" },
  "Cristiano Ronaldo":       { plato:"AZUL",            vaso:"NEGRO",          servilleta:"NEGRA",         caja:"AZUL" },
  "Dragon Ball":             { plato:"AZUL",            vaso:"VERDE",          servilleta:"AZUL",          caja:"AZUL" },
  "Fortnite":                { plato:"MORADO",          vaso:"NEGRO",          servilleta:"NEGRO",         caja:"NEGRA" },
  "Brawl Stars":             { plato:"AZUL",            vaso:"MORADO",         servilleta:"MORADO",        caja:"AZUL" },
  "Sirenita":                { plato:"ROJO",            vaso:"MORADO",         servilleta:"MORADO",        caja:"ROJO" },
  "Mulan":                   { plato:"ROJO",            vaso:"CELESTE",        servilleta:"CELESTE",       caja:"ROJO" },
  "Jazmin":                  { plato:"MORADO",          vaso:"TURQUESA",       servilleta:"TURQUESA",      caja:"MORADO" },
  "Plim Plim":               { plato:"AMARILLO",        vaso:"VERDE",          servilleta:"VERDE",         caja:"AMARILLO" },
  "La Granja de Zenon":      { plato:"CELESTE/ROSADO",  vaso:"VERDE",          servilleta:"VERDE",         caja:"CELESTE/ROSADO" },
  "Dinosaurios Bebes":       { plato:"VERDE",           vaso:"BLANCO",         servilleta:"VERDE",         caja:"VERDE" },
  "Peppa Pig":               { plato:"ROSADO",          vaso:"AZUL",           servilleta:"AZUL",          caja:"ROSADA" },
  "Patrulla Canina":         { plato:"AZUL/FUCSIA",     vaso:"CELESTE",        servilleta:"CELESTE",       caja:"AZUL/FUCSIA" },
  "Octonautas":              { plato:"VERDE",           vaso:"TURQUESA",       servilleta:"TURQUESA",      caja:"BLANCA" },
  "Spiderman":               { plato:"AZUL",            vaso:"ROJO",           servilleta:"ROJA",          caja:"AZUL" },
  "Toy Story":               { plato:"VERDE/ROSADO",    vaso:"CELESTE",        servilleta:"CELESTE",       caja:"VERDE/ROSADO" },
  "Iron Man":                { plato:"ROJO",            vaso:"AMARILLO",       servilleta:"AMARILLA",      caja:"ROJA" },
  "Baby Yoda":               { plato:"VERDE",           vaso:"NEGRO",          servilleta:"VERDE",         caja:"VERDE" },
  "Bob Esponja":             { plato:"AMARILLO",        vaso:"CELESTE",        servilleta:"CELESTE",       caja:"AMARILLO" },
  "Minions":                 { plato:"AMARILLO",        vaso:"AZUL",           servilleta:"AZUL",          caja:"AMARILLO" },
  "Nerf":                    { plato:"AZUL",            vaso:"ROJO",           servilleta:"ROJA",          caja:"AZUL" },
  "Lego Marvel":             { plato:"VERDE",           vaso:"AZUL",           servilleta:"AZUL",          caja:"VERDE" },
  "My Singing Monsters":     { plato:"VERDE",           vaso:"AMARILLO",       servilleta:"AMARILLO",      caja:"VERDE" },
  "Demon Slayer":            { plato:"NEGRO",           vaso:"ROSADO",         servilleta:"NEGRA",         caja:"ROSADA" },
  "One Piece":               { plato:"AMARILLO",        vaso:"ROJO",           servilleta:"ROJO",          caja:"AMARILLA" },
  "Geometry Dash":           { plato:"AZUL",            vaso:"VERDE",          servilleta:"VERDE",         caja:"AZUL" },
  "La Casa de Gaby":         { plato:"MORADO",          vaso:"FUCSIA",         servilleta:"FUCSIA",        caja:"MORADO" },
  "My Melody y Kuromi":      { plato:"FUCSIA",          vaso:"NEGRO",          servilleta:"NEGRO",         caja:"FUCSIA" },
  "My Melody":               { plato:"ROSADO",          vaso:"BLANCO",         servilleta:"FUCSIA",        caja:"ROSADO" },
  "Kirby":                   { plato:"ROSADO",          vaso:"FUCSIA",         servilleta:"FUCSIA",        caja:"ROSADA" },
  "Ladybug":                 { plato:"ROJO",            vaso:"NEGRO",          servilleta:"NEGRA",         caja:"ROJA" },
  "Monster High":            { plato:"FUCSIA",          vaso:"NEGRO",          servilleta:"NEGRA",         caja:"FUCSIA" },
  "Skibidi Toilet":          { plato:"MORADO",          vaso:"MORADO",         servilleta:"MORADA",        caja:"BLANCA" },
  "Steven Universe":         { plato:"CELESTE",         vaso:"MORADO",         servilleta:"MORADA",        caja:"CELESTE" },
  "Frozen":                  { plato:"CELESTE",         vaso:"MORADO",         servilleta:"MORADA",        caja:"CELESTE" },
  "Numberblocks":            { plato:"FUCSIA/CELESTE",  vaso:"TURQUESA",       servilleta:"TURQUESA",      caja:"FUCSIA/CELESTE" },
  "Cars":                    { plato:"ROJO",            vaso:"BLANCO",         servilleta:"NEGRA",         caja:"ROJA" },
  "Dino Ranch":              { plato:"ROJO",            vaso:"CELESTE",        servilleta:"CELESTE",       caja:"ROJA" },
  "Luca":                    { plato:"CELESTE",         vaso:"TURQUESA",       servilleta:"TURQUESA",      caja:"CELESTE" },
  "Kidd Voodoo/Katteyes":    { plato:"FUCSIA",          vaso:"FUCSIA",         servilleta:"NEGRA",         caja:"ROSADA" },
  "Jurassic World":          { plato:"VERDE",           vaso:"NEGRO",          servilleta:"VERDE",         caja:"VERDE" },
  "Five Nights at Freddy's": { plato:"NEGRO",           vaso:"ROJO",           servilleta:"ROJA",          caja:"NEGRA" },
  "PUBG Mobile":             { plato:"CELESTE",         vaso:"NEGRO",          servilleta:"NEGRO",         caja:"CELESTE" },
  "Stephen Curry":           { plato:"AZUL",            vaso:"AMARILLO",       servilleta:"AMARILLA",      caja:"AZUL" },
  "Bely y Beto":             { plato:"ROJO",            vaso:"AMARILLO",       servilleta:"NARANJA",       caja:"AMARILLA" },
  "Kimetsu no Yaiba":        { plato:"AZUL",            vaso:"NEGRO",          servilleta:"NEGRO",         caja:"AZUL" },
  "Anya SPY x FAMILY":       { plato:"ROSADO",          vaso:"AMARILLO",       servilleta:"AMARILLO",      caja:"ROSADO" },
  "Mike":                    { plato:"AMARILLO",        vaso:"VERDE",          servilleta:"VERDE",         caja:"AMARILLO" },
  "Capitan Tsubasa":         { plato:"AZUL",            vaso:"BLANCO",         servilleta:"AZUL",          caja:"AZUL" },
  "Tronic":                  { plato:"NEGRO",           vaso:"BLANCO",         servilleta:"NEGRA",         caja:"BLANCA" },
  "Kim Loaiza":              { plato:"MORADO",          vaso:"TURQUESA",       servilleta:"TURQUESA",      caja:"MORADA" },
  "Gorillaz":                { plato:"NEGRO",           vaso:"BLANCO",         servilleta:"NEGRA",         caja:"BLANCA" },
  "Flamencos":               { plato:"ROSADO",          vaso:"VERDE",          servilleta:"VERDE",         caja:"ROSADO" },
  "Chelsea":                 { plato:"AZUL",            vaso:"BLANCO",         servilleta:"NEGRA",         caja:"AZUL" },
  "Colibri":                 { plato:"ROSADO",          vaso:"VERDE",          servilleta:"VERDE",         caja:"ROSADO" },
  "Unicornio":               { plato:"FUCSIA",          vaso:"TURQUESA",       servilleta:"TURQUESA",      caja:"FUCSIA" },
  "Plim Plim Safari":        { plato:"VERDE",           vaso:"AZUL/ROSADO",    servilleta:"AZUL/ROSADO",   caja:"VERDE" },
  "Zootopia":                { plato:"MORADO/NARANJA",  vaso:"AZUL",           servilleta:"AZUL",          caja:"MORADO/NARANJA" },
  "Pocoyo":                  { plato:"CELESTE",         vaso:"AZUL/ROSADO",    servilleta:"AZUL/ROSADO",   caja:"CELESTE" },
  "Guerreras Kpop":          { plato:"MORADO",          vaso:"ROSADO",         servilleta:"MORADO",        caja:"MORADO" },
  "Misteriosos Animales":    { plato:"AMARILLO/VERDE",  vaso:"ROSADO/CELESTE", servilleta:"ROSADO/CELESTE",caja:"AMARILLO/VERDE" },
  "Brainrots":               { plato:"ROSADO/NEGRO",    vaso:"VERDE",          servilleta:"VERDE",         caja:"VERDE" },
  "Jejetsu":                 { plato:"AZUL",            vaso:"NEGRO",          servilleta:"NEGRO",         caja:"AZUL" },
};

const DAYS = ["Jueves 30 Abril","Sabado 02 Mayo","Domingo 03 Mayo"];
const DAYS_LABEL = { "Jueves 30 Abril":"Jueves 30 Abril","Sabado 02 Mayo":"Sábado 02 Mayo","Domingo 03 Mayo":"Domingo 03 Mayo" };
const DAY_STYLE = {
  "Jueves 30 Abril": { accent:"#8B5CF6", light:"#EDE9FE", text:"#5B21B6" },
  "Sabado 02 Mayo":  { accent:"#FF1493", light:"#FFE4F0", text:"#9D174D" },
  "Domingo 03 Mayo": { accent:"#3B82F6", light:"#DBEAFE", text:"#1D4ED8" },
};

let _id = 100;
const INITIAL = [
  {id:1,  dia:"Jueves 30 Abril", genero:"nino", nombre:"Gaspar",              horario:"18:00-20:00", tematica:"Lego Marvel",             menu:2, cantidad:16},
  {id:2,  dia:"Jueves 30 Abril", genero:"nina", nombre:"Josephina",           horario:"18:00-20:00", tematica:"Black Pink",              menu:1, cantidad:8},
  {id:3,  dia:"Sabado 02 Mayo",  genero:"nina", nombre:"Julieta",             horario:"12:00-14:00", tematica:"Stitch y Angela",         menu:1, cantidad:12},
  {id:4,  dia:"Sabado 02 Mayo",  genero:"nino", nombre:"Diego Osses Mellado", horario:"12:00-14:00", tematica:"Lilo y Stitch",           menu:1, cantidad:10},
  {id:5,  dia:"Sabado 02 Mayo",  genero:"nina", nombre:"Fernanda Nuñez",      horario:"12:00-14:00", tematica:"Hello Kitty",             menu:2, cantidad:18},
  {id:6,  dia:"Sabado 02 Mayo",  genero:"nina", nombre:"Florencia Candia",    horario:"15:00-17:00", tematica:"Zootopia",                menu:3, cantidad:21},
  {id:7,  dia:"Sabado 02 Mayo",  genero:"nina", nombre:"Luciana Alfonsina",   horario:"15:00-17:00", tematica:"Guerreras Kpop",          menu:2, cantidad:15},
  {id:8,  dia:"Sabado 02 Mayo",  genero:"nina", nombre:"Julieta Sepulveda",   horario:"15:00-17:00", tematica:"Disney Princesas",        menu:3, cantidad:11},
  {id:9,  dia:"Sabado 02 Mayo",  genero:"nino", nombre:"Lucan Rocha",         horario:"15:00-17:00", tematica:"Minecraft",               menu:2, cantidad:14},
  {id:10, dia:"Sabado 02 Mayo",  genero:"nina", nombre:"Emilia",              horario:"18:00-20:00", tematica:"My Melody y Kuromi",      menu:3, cantidad:12},
  {id:11, dia:"Sabado 02 Mayo",  genero:"nina", nombre:"Agustina Acuña",      horario:"18:00-20:00", tematica:"Hello Kitty",             menu:1, cantidad:11},
  {id:12, dia:"Sabado 02 Mayo",  genero:"nina", nombre:"Magdalena Riquelme",  horario:"18:00-20:00", tematica:"Twice",                   menu:1, cantidad:19},
  {id:13, dia:"Sabado 02 Mayo",  genero:"nina", nombre:"Keyla Salvo",         horario:"18:00-20:00", tematica:"Ladybug",                 menu:2, cantidad:17},
  {id:14, dia:"Domingo 03 Mayo", genero:"nina", nombre:"Karla Garrido C.",    horario:"15:00-17:00", tematica:"Cinnamorrol",             menu:2, cantidad:null},
  {id:15, dia:"Domingo 03 Mayo", genero:"nino", nombre:"Santiago Ramos",      horario:"15:00-17:00", tematica:"Jejetsu",                 menu:2, cantidad:11},
  {id:16, dia:"Domingo 03 Mayo", genero:"nina", nombre:"Isabella Crisostomo", horario:"15:00-17:00", tematica:"My Melody y Kuromi",      menu:2, cantidad:14},
  {id:17, dia:"Domingo 03 Mayo", genero:"nino", nombre:"Victor Guiñez",       horario:"15:00-17:00", tematica:"Five Nights at Freddy's", menu:1, cantidad:10},
  {id:18, dia:"Domingo 03 Mayo", genero:"nina", nombre:"Noelia Lagos L.",     horario:"18:00-20:00", tematica:"Guerreras Kpop",          menu:2, cantidad:15},
];

const BLANK   = { dia:"Sabado 02 Mayo", genero:"nina", nombre:"", horario:"", tematica:"", menu:1, cantidad:"" };
const hasCaja = m => m === 2 || m === 3;
const allTemas = Object.keys(THEME_COLORS).sort((a,b) => a.localeCompare(b));
const gLabel  = g => g === "nina" ? "👧 niña" : "👦 niño";
const gStyle  = g => g === "nina" ? { bg:"#FFE4F0", color:"#9D174D" } : { bg:"#DBEAFE", color:"#1D4ED8" };
const COLS    = ["Nombre","👥 Invitados","Género","Horario","Temática","Menú","🍽 Plato","🥤 Vaso","🧻 Servilleta","📦 Caja",""];

export default function App() {
  const [list, setList]     = useState(null);
  const [modal, setModal]   = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm]     = useState(BLANK);
  const [customDia, setCustomDia]   = useState("");
  const [customTema, setCustomTema] = useState("");

  useEffect(() => {
    try {
      const saved = localStorage.getItem("ck-final-v1");
      setList(saved ? JSON.parse(saved) : INITIAL);
    } catch { setList(INITIAL); }
  }, []);

  useEffect(() => {
    if (!list) return;
    try { localStorage.setItem("ck-final-v1", JSON.stringify(list)); } catch {}
  }, [list]);

  if (!list) return (
    <div style={{height:"100vh",display:"flex",alignItems:"center",justifyContent:"center",background:"#FFF0F7",fontSize:40}}>🎂</div>
  );

  function openAdd() { setEditId(null); setForm(BLANK); setCustomDia(""); setCustomTema(""); setModal(true); }
  function openEdit(item) {
    setEditId(item.id);
    setForm({ ...item, cantidad: item.cantidad ?? "" });
    setCustomDia(DAYS.includes(item.dia) ? "" : item.dia);
    setCustomTema(THEME_COLORS[item.tematica] ? "" : item.tematica);
    setModal(true);
  }
  function delItem(id) { setList(l => l.filter(x => x.id !== id)); }
  function save() {
    const dia = form.dia === "__custom__" ? customDia : form.dia;
    const tematica = (!THEME_COLORS[form.tematica] && form.tematica !== "__custom__")
      ? form.tematica : form.tematica === "__custom__" ? customTema : form.tematica;
    if (!form.nombre.trim() || !tematica || !dia) return;
    const item = { ...form, dia, tematica, cantidad: form.cantidad !== "" ? parseInt(form.cantidad) : null };
    if (editId) { setList(l => l.map(x => x.id === editId ? { ...item, id: editId } : x)); }
    else { setList(l => [...l, { ...item, id: ++_id }]); }
    setModal(false);
  }

  const cajaMap = {};
  list.forEach(b => {
    if (!hasCaja(b.menu) || !b.cantidad) return;
    const c = THEME_COLORS[b.tematica];
    const color = resolveColor(c?.caja || "DESCONOCIDO", b.genero);
    if (!cajaMap[color]) cajaMap[color] = { color, total: 0, cumples: [] };
    cajaMap[color].total += b.cantidad;
    cajaMap[color].cumples.push({ nombre: b.nombre, cantidad: b.cantidad, dia: b.dia });
  });
  const cajaEntries = Object.values(cajaMap).sort((a,b) => b.total - a.total);
  const grandTotal  = cajaEntries.reduce((s,e) => s + e.total, 0);

  const renderRow = (b, i, ds) => {
    const c  = THEME_COLORS[b.tematica];
    const gs = gStyle(b.genero);
    return (
      <tr key={b.id} style={{background:i%2===0?"#fff":"#FAFBFF",borderBottom:"1px solid #F3F4F6"}}>
        <td style={TD}><strong style={{color:"#1a1a1a"}}>{b.nombre}</strong></td>
        <td style={{...TD,textAlign:"center"}}>
          {b.cantidad !== null
            ? <strong style={{color:ds?.text||"#333",fontSize:13}}>{b.cantidad}</strong>
            : <span style={{color:"#F59E0B",fontWeight:700}}>⚠️</span>}
        </td>
        <td style={TD}><span style={{background:gs.bg,color:gs.color,borderRadius:10,padding:"2px 8px",fontWeight:600,fontSize:11}}>{gLabel(b.genero)}</span></td>
        <td style={TD}><span style={{color:"#666",fontSize:11}}>{b.horario}</span></td>
        <td style={TD}>{!c?<span style={{color:"#F59E0B",fontWeight:700,fontSize:11}}>⚠️ {b.tematica}</span>:<span style={{fontWeight:600,color:"#333"}}>{b.tematica}</span>}</td>
        <td style={{...TD,textAlign:"center"}}>
          <span style={{background:b.menu===1?"#D1FAE5":b.menu===2?"#FEF3C7":"#FCE7F3",color:b.menu===1?"#065F46":b.menu===2?"#92400E":"#9D174D",borderRadius:12,padding:"2px 9px",fontWeight:700,fontSize:11}}>Nº{b.menu}</span>
        </td>
        <td style={TD}><ColorChip color={c?.plato}      genero={b.genero}/></td>
        <td style={TD}><ColorChip color={c?.vaso}       genero={b.genero}/></td>
        <td style={TD}><ColorChip color={c?.servilleta} genero={b.genero}/></td>
        <td style={TD}>{hasCaja(b.menu)?<ColorChip color={c?.caja} genero={b.genero}/>:<span style={{color:"#ddd",fontSize:11}}>N/A</span>}</td>
        <td style={{...TD,textAlign:"center"}}>
          <div style={{display:"flex",gap:2,justifyContent:"center"}}>
            <BtnIcon onClick={()=>openEdit(b)}>✏️</BtnIcon>
            <BtnIcon onClick={()=>delItem(b.id)}>🗑️</BtnIcon>
          </div>
        </td>
      </tr>
    );
  };

  return (
    <div style={{minHeight:"100vh",background:"linear-gradient(160deg,#FFF0F7 0%,#EEF2FF 100%)",fontFamily:"-apple-system,BlinkMacSystemFont,'Segoe UI',sans-serif",paddingBottom:40}}>
      <div style={{background:"linear-gradient(135deg,#FF1493,#FF69B4)",padding:"18px 16px 14px",boxShadow:"0 4px 24px rgba(255,20,147,.28)"}}>
        <div style={{display:"flex",alignItems:"center",gap:10,maxWidth:1000,margin:"0 auto"}}>
          <span style={{fontSize:26}}>🎂</span>
          <div>
            <div style={{color:"#fff",fontWeight:800,fontSize:18}}>Club Kids</div>
            <div style={{color:"rgba(255,255,255,.85)",fontSize:11}}>Organización de Cumpleaños 2025</div>
          </div>
          <button onClick={openAdd} style={{marginLeft:"auto",background:"#fff",color:"#FF1493",border:"none",borderRadius:20,padding:"6px 14px",fontWeight:700,fontSize:12,cursor:"pointer"}}>+ Agregar</button>
        </div>
      </div>

      <div style={{padding:"14px 12px 0",maxWidth:1000,margin:"0 auto"}}>
        {DAYS.map(day => {
          const bdays = list.filter(b => b.dia === day);
          const ds = DAY_STYLE[day];
          const totalCajas = bdays.filter(b=>hasCaja(b.menu)).reduce((s,b)=>s+(b.cantidad||0),0);
          const pendientes = bdays.filter(b=>b.cantidad===null).length;
          return (
            <div key={day} style={{marginBottom:18}}>
              <div style={{background:ds.accent,borderRadius:"12px 12px 0 0",padding:"10px 14px",display:"flex",alignItems:"center",flexWrap:"wrap",gap:6}}>
                <span style={{color:"#fff",fontWeight:800,fontSize:14}}>📅 {DAYS_LABEL[day]}</span>
                <div style={{marginLeft:"auto",display:"flex",gap:6,flexWrap:"wrap"}}>
                  <Pill>{bdays.length} cumpleaños</Pill>
                  {totalCajas>0&&<Pill>📦 {totalCajas} cajas</Pill>}
                  {pendientes>0&&<Pill style={{background:"rgba(255,200,0,.3)"}}>⚠️ {pendientes} sin cantidad</Pill>}
                </div>
              </div>
              <div style={{background:"#fff",borderRadius:"0 0 12px 12px",overflow:"hidden",boxShadow:"0 2px 14px rgba(0,0,0,.07)"}}>
                {bdays.length===0
                  ? <div style={{padding:20,textAlign:"center",color:"#bbb",fontSize:13}}>Sin cumpleaños registrados</div>
                  : <div style={{overflowX:"auto"}}>
                      <table style={{width:"100%",borderCollapse:"collapse",fontSize:11.5}}>
                        <thead><tr style={{background:ds.light}}>{COLS.map(h=><th key={h} style={{padding:"8px 10px",textAlign:"left",fontWeight:700,fontSize:11,color:ds.text,whiteSpace:"nowrap",borderBottom:`2px solid ${ds.accent}33`}}>{h}</th>)}</tr></thead>
                        <tbody>{bdays.map((b,i)=>renderRow(b,i,ds))}</tbody>
                      </table>
                    </div>
                }
              </div>
            </div>
          );
        })}

        {(() => {
          const extra = list.filter(b=>!DAYS.includes(b.dia));
          if (!extra.length) return null;
          return [...new Set(extra.map(b=>b.dia))].map(day=>(
            <div key={day} style={{marginBottom:18}}>
              <div style={{background:"#6B7280",borderRadius:"12px 12px 0 0",padding:"10px 14px",display:"flex",gap:8,alignItems:"center"}}>
                <span style={{color:"#fff",fontWeight:800,fontSize:14}}>📅 {day}</span>
                <Pill>{extra.filter(b=>b.dia===day).length} cumpleaños</Pill>
              </div>
              <div style={{background:"#fff",borderRadius:"0 0 12px 12px",overflow:"hidden",boxShadow:"0 2px 14px rgba(0,0,0,.07)",overflowX:"auto"}}>
                <table style={{width:"100%",borderCollapse:"collapse",fontSize:11.5}}>
                  <thead><tr style={{background:"#F3F4F6"}}>{COLS.map(h=><th key={h} style={{padding:"8px 10px",textAlign:"left",fontWeight:700,fontSize:11,color:"#555",whiteSpace:"nowrap"}}>{h}</th>)}</tr></thead>
                  <tbody>{extra.filter(b=>b.dia===day).map((b,i)=>renderRow(b,i,null))}</tbody>
                </table>
              </div>
            </div>
          ));
        })()}

        {cajaEntries.length>0&&(
          <div style={{marginBottom:18}}>
            <div style={{background:"linear-gradient(135deg,#1a1a2e,#16213e)",borderRadius:"12px 12px 0 0",padding:"10px 14px",display:"flex",alignItems:"center",gap:8}}>
              <span style={{fontSize:16}}>📦</span>
              <span style={{color:"#fff",fontWeight:800,fontSize:14}}>Resumen de Cajas — Semana</span>
              <span style={{marginLeft:"auto",background:"rgba(255,255,255,.2)",color:"#fff",borderRadius:10,padding:"2px 12px",fontWeight:700,fontSize:12}}>{grandTotal} cajas en total</span>
            </div>
            <div style={{background:"#fff",borderRadius:"0 0 12px 12px",boxShadow:"0 2px 14px rgba(0,0,0,.07)",padding:14,display:"flex",flexDirection:"column",gap:10}}>
              {cajaEntries.map(e=>{
                const bgCols=getCSS(e.color);
                const bg=bgCols.length>1?`linear-gradient(135deg,${bgCols[0]} 50%,${bgCols[1]} 50%)`:bgCols[0];
                const barColor=bgCols[0]==="#F5F5F5"?"#ddd":bgCols[0];
                return(
                  <div key={e.color} style={{border:"1px solid #F3F4F6",borderRadius:10,overflow:"hidden"}}>
                    <div style={{display:"flex",alignItems:"center",gap:10,padding:"10px 14px",background:"#FAFAFA",borderBottom:"1px solid #F3F4F6"}}>
                      <div style={{width:32,height:32,borderRadius:8,background:bg,border:"1px solid rgba(0,0,0,.1)",flexShrink:0}}/>
                      <div>
                        <div style={{fontWeight:800,fontSize:13,color:"#1a1a1a"}}>Cajas {e.color}</div>
                        <div style={{fontSize:11,color:"#888"}}>{e.cumples.map(c=>c.nombre).join(" · ")}</div>
                      </div>
                      <div style={{marginLeft:"auto",textAlign:"right"}}>
                        <div style={{fontWeight:800,fontSize:22,color:"#1a1a1a",lineHeight:1}}>{e.total}</div>
                        <div style={{fontSize:10,color:"#888"}}>cajas</div>
                      </div>
                    </div>
                    <div style={{padding:"8px 14px",display:"flex",flexDirection:"column",gap:5}}>
                      {e.cumples.map((c,i)=>(
                        <div key={i} style={{display:"flex",alignItems:"center",gap:8}}>
                          <span style={{fontSize:11,color:"#555",minWidth:150,flexShrink:0}}>{c.nombre}</span>
                          <div style={{flex:1,height:6,background:"#F3F4F6",borderRadius:3,overflow:"hidden"}}>
                            <div style={{width:`${Math.round(c.cantidad/e.total*100)}%`,height:"100%",background:barColor,borderRadius:3,opacity:.7}}/>
                          </div>
                          <span style={{fontSize:12,fontWeight:700,color:"#333",minWidth:24,textAlign:"right"}}>{c.cantidad}</span>
                          <span style={{fontSize:10,color:"#999",minWidth:70,textAlign:"right"}}>{c.dia.split(" ").slice(0,2).join(" ")}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {modal&&(
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.5)",display:"flex",alignItems:"flex-end",justifyContent:"center",zIndex:200}}>
          <div style={{background:"#fff",borderRadius:"20px 20px 0 0",padding:"20px 20px 28px",width:"100%",maxWidth:560,maxHeight:"88vh",overflowY:"auto"}}>
            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:16}}>
              <h3 style={{margin:0,color:"#FF1493",fontSize:15,fontWeight:800}}>{editId?"Editar cumpleaños ✏️":"Agregar cumpleaños 🎂"}</h3>
              <BtnIcon onClick={()=>setModal(false)} style={{fontSize:18}}>✕</BtnIcon>
            </div>
            <div style={{display:"flex",flexDirection:"column",gap:12}}>
              <Field label="Día">
                <select style={SEL} value={form.dia} onChange={e=>setForm({...form,dia:e.target.value})}>
                  {DAYS.map(d=><option key={d} value={d}>{DAYS_LABEL[d]}</option>)}
                  <option value="__custom__">Otro día...</option>
                </select>
                {form.dia==="__custom__"&&<input style={{...SEL,marginTop:6}} placeholder="Ej: Viernes 09 Mayo" value={customDia} onChange={e=>setCustomDia(e.target.value)}/>}
              </Field>
              <Field label="Género del cumpleañero">
                <div style={{display:"flex",gap:8,marginTop:4}}>
                  {["nina","nino"].map(g=>{const gs=gStyle(g);return(
                    <button key={g} onClick={()=>setForm({...form,genero:g})} style={{flex:1,padding:"10px",borderRadius:8,border:`2px solid ${form.genero===g?gs.color:"#E5E7EB"}`,background:form.genero===g?gs.bg:"#FAFAFA",color:form.genero===g?gs.color:"#888",fontWeight:700,fontSize:13,cursor:"pointer"}}>{gLabel(g)}</button>
                  );})}
                </div>
              </Field>
              <Field label="Nombre"><input style={SEL} placeholder="Ej: Valentina García" value={form.nombre} onChange={e=>setForm({...form,nombre:e.target.value})}/></Field>
              <Field label="Horario"><input style={SEL} placeholder="Ej: 15:00-17:00" value={form.horario} onChange={e=>setForm({...form,horario:e.target.value})}/></Field>
              <Field label="Temática">
                <select style={SEL} value={THEME_COLORS[form.tematica]?form.tematica:(form.tematica?"__custom__":"")} onChange={e=>{if(e.target.value==="__custom__"){setForm({...form,tematica:"__custom__"});}else{setForm({...form,tematica:e.target.value});setCustomTema("");}}}>
                  <option value="">Selecciona temática...</option>
                  {allTemas.map(t=><option key={t} value={t}>{t}</option>)}
                  <option value="__custom__">Otra (no está en la lista)</option>
                </select>
                {(form.tematica==="__custom__"||(!THEME_COLORS[form.tematica]&&form.tematica&&form.tematica!=="__custom__"))&&(
                  <input style={{...SEL,marginTop:6}} placeholder="Nombre de la temática" value={customTema} onChange={e=>{setCustomTema(e.target.value);setForm({...form,tematica:e.target.value});}}/>
                )}
              </Field>
              {THEME_COLORS[form.tematica]&&(
                <div style={{background:"#FFF0F7",borderRadius:10,padding:12,border:"1px solid #FFD6E7"}}>
                  <div style={{fontSize:11,fontWeight:700,color:"#FF1493",marginBottom:10}}>🎨 Colores para {gLabel(form.genero)}:</div>
                  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
                    {[["plato","🍽"],["vaso","🥤"],["servilleta","🧻"],["caja","📦"]].map(([k,ico])=>(
                      <div key={k} style={{display:"flex",alignItems:"center",gap:6,background:"#fff",borderRadius:8,padding:"6px 8px",border:"1px solid #FFE4F0"}}>
                        <ColorChip color={THEME_COLORS[form.tematica][k]} genero={form.genero}/>
                        <span style={{fontSize:10,color:"#888",marginLeft:"auto"}}>{ico} {k}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              <Field label="Menú">
                <select style={SEL} value={form.menu} onChange={e=>setForm({...form,menu:parseInt(e.target.value)})}>
                  <option value={1}>Menú 1 — sin caja</option>
                  <option value={2}>Menú 2 — con caja</option>
                  <option value={3}>Menú 3 — con caja</option>
                </select>
              </Field>
              <Field label={`Nº de invitados${hasCaja(form.menu)?" (= cantidad de cajas)":""}`}>
                <input type="number" style={SEL} placeholder="Ej: 15" value={form.cantidad} onChange={e=>setForm({...form,cantidad:e.target.value})}/>
              </Field>
            </div>
            <div style={{display:"flex",gap:10,marginTop:20}}>
              <button onClick={()=>setModal(false)} style={{flex:1,background:"#F3F4F6",border:"none",borderRadius:12,padding:12,fontWeight:600,cursor:"pointer",fontSize:14}}>Cancelar</button>
              <button onClick={save} style={{flex:2,background:"linear-gradient(135deg,#FF1493,#FF69B4)",color:"#fff",border:"none",borderRadius:12,padding:12,fontWeight:700,fontSize:14,cursor:"pointer"}}>Guardar ✓</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const TD  = { padding:"8px 10px", verticalAlign:"middle", whiteSpace:"nowrap" };
const SEL = { width:"100%", padding:"9px 12px", borderRadius:8, border:"1px solid #E5E7EB", fontSize:13, boxSizing:"border-box", outline:"none", background:"#FAFAFA" };
function Field({label,children}){return <div><div style={{fontSize:12,fontWeight:600,color:"#666",marginBottom:4}}>{label}</div>{children}</div>;}
function Pill({children,style={}}){return <span style={{background:"rgba(255,255,255,.25)",color:"#fff",borderRadius:10,padding:"2px 8px",fontSize:10,fontWeight:600,...style}}>{children}</span>;}
function BtnIcon({onClick,children,style={}}){return <button onClick={onClick} style={{background:"none",border:"none",cursor:"pointer",padding:"2px 4px",fontSize:15,borderRadius:4,...style}}>{children}</button>;}
