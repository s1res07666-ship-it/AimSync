/* engine.js */
'use strict';

/* ═════════ ПЕРЕВОДЫ ═════════ */
const T={
ru:{
tabConverter:"Конвертер",tabGuide:"Руководство",tabTheory:"Теория",tabConfigs:"Конфиги",hints:"Подсказки",on:"вкл",off:"выкл",
kicker:"НАСТРОЙКИ ИГРОВОГО ПРИЦЕЛИВАНИЯ",pageTitle:"Конвертер чувствительности",
pageSubtitle:"Переноси настройки между играми с учётом FOV, разрешения и DPI. Все числа выводятся полными цифрами.",
savePreset:"Сохранить пресет",generalSettings:"Общие настройки",generalNote:"Применяются к текущему переносу",
transferMethod:"Метод переноса чувствительности",methodSource:"Метод источника",methodCustom:"Пользовательский MDV",
customMdvPercent:"MDV, % (0–500)",customMdvHint:"Более 100% — точка за пределами экрана.",
monitorType:"Тип монитора",monitorNote:"В этой версии поддерживается только 16:9.",
fovSyncTitle:"Синхронизация FOV",targetFov:"Целевой H-FOV",enabled:"Включена",disabled:"Выключена",fovSourceMode:"FOV источника",
fovNoteFov:"Подбор под целевой H-FOV. Разрешение меняет только CS2; остальные игры доводят цель ползунком FOV. Источник не изменяется.",
fovNoteView:"Подбор Real H/V-FOV целей под фактический обзор источника. Игры без рычагов остаются пассивными и показывают честную точность.",
gamesTitle:"Игры и настройки",gamesSub:"Источник, опорное состояние FOV Sync и целевые игры",addGame:"Добавить игру",
addonsTitle:"Дополнительные настройки",addonsSub:"Открой нужный раздел",
axisTitle:"Синхронизация осей",axisDesc:"Вертикальная чувствительность · метод основного переноса",
scopesTitle:"Синхронизация прицелов",scopesDesc:"ADS и прицелы · метод основного переноса",
scopesDisabled360:"Недоступно при 360° Distance",
dpiTitle:"Калькулятор DPI",dpiDesc:"Пересчёт DPI мыши · только для источника",
dpiGame:"Игра",currentDpi:"Текущий DPI",currentSens:"Текущая чувствительность",newDpi:"Новый DPI",
newSensExact:"Новая чувствительность (точная)",rounded:"Округлённая",accuracy:"Точность",cmDiff:"Разница см/360",
dpiTransfer:"Перенести в источник",dpiIdle:"Введи новый DPI — пересчёт идёт от см/360 источника.",
dpiSourceOnly:"Калькулятор работает только для источника: правки целей могли бы сломать перенос.",
dpiNeedSync:"Сначала синхронизируй — у цели ещё нет рассчитанной базы.",dpiTransferred:"Значение перенесено в карточку источника",
exportTitle:"Экспорт конфигурации",exportDesc:"Готовые конфиги после сохранения",
exportEmpty:"Нажми «Синхронизировать», затем «Сохранить в конфиг».",exportShow:"Показать конфиг",exportHide:"Скрыть конфиг",
readyTitle:"Всё готово к синхронизации",readySub:"Результаты появятся в каждой карточке после расчёта.",
sync:"Синхронизировать",saveToConfig:"Сохранить в конфиг",enterHint:"Enter — синхронизировать",delHint:"Del — сбросить",reset:"Сбросить настройки",
source:"Источник",target:"Цель",main:"МЕЙН",reference:"ОПОРНЫЙ",refTitle:"Источник FOV Sync",
selectGame:"Игра",sensitivity:"Чувствительность",result:"Результат чувствительности",dpi:"DPI мыши",
resMode:"Тип отображения",resolution:"Разрешение",finalRes:"Итоговое разрешение",fov:"Внутриигровой FOV",finalFov:"Итоговый FOV",
bb:"Чёрные полосы",fullscreen:"Полноэкранный режим",stretched:"Stretched",
cm360:"см/360°",inch360:"дюймы/360°",visibleFov:"Видимый FOV",realH:"Real H-FOV",realV:"Real V-FOV",
transferAcc:"Точность переноса чувствительности",fovAcc:"Точность синхронизации FOV",hAcc:"Точность H-FOV",vAcc:"Точность V-FOV",
syncAcc:"Точность синхронизации",scopeH:"H-FOV",scopeV:"V-FOV",scopeCm:"см/360",
lever:"Чем достигается цель",
leverResolution:"разрешением — выбери качество ниже",
leverFov:"ползунком FOV — разрешение остаётся твоим",
leverBoth:"ползунком FOV и разрешением — выбери качество ниже",
leverAlready:"геометрия уже совпадает с целью",
leverLocked:"ничем: в Black Bars обзор зафиксирован",
leverImpossible:"недостижимо: у игры нет рычага под эту цель",
leverSource:"источник не изменяется",leverOff:"участие в FOV Sync выключено",
apexLaunchNote:"Чтобы разрешения работали корректно, введите в параметр запуска:",
apexCatalog:"Каталог разрешений Apex",apexBandNote:"Показана выборка; вручную можно вписать любое допустимое целое.",
apexResErr:"Apex: разрешение вне проверенных правил.",
apexFamBand:"1440–1920 × 1080",apexFamLadder:"Лестница 4:3 · шаг 4×3",apexFamNative:"Из списка игры",
importConfig:"Импорт конфига ↗",cancel:"Отмена",parse:"Распознать",apply:"Применить",importPreview:"Распознанные значения:",
importFailed:"Не удалось распознать значения.",copied:"Скопировано",convDone:"Синхронизация завершена",configSaved:"Конфиг сохранён",
presetSaved:"Пресет сохранён",presetLoaded:"Пресет загружен",presetDeleted:"Пресет удалён",resetDone:"Настройки сброшены",
presetBad:"Не удалось загрузить пресет: неподдерживаемый формат.",presetNeedSync:"Параметры загружены. Нажми «Синхронизировать».",
presetNoStore:"Не удалось сохранить пресет: хранилище недоступно.",presetMigrated:"Пресет обновлён. Нажми «Синхронизировать».",
staleMsg:"⚠ Результат устарел. Нажми «Синхронизировать», чтобы пересчитать.",
rangeBad:"Чувствительность вне допустимого диапазона игры",rangeSupported:"Допустимый диапазон",rangeExact:"Расчётное значение (до округления)",
rangeUp:"Увеличьте DPI цели.",rangeDown:"Уменьшите DPI цели.",rangeCheck:"Проверьте исходные настройки.",
rangeDpi:"Допустимый целочисленный DPI при текущей геометрии: ",rangeNoDpi:"В диапазоне 100–25600 подходящего DPI нет.",
errSens:"чувствительность должна быть в диапазоне",errDpi:"DPI должен быть 100–25600",errFov:"FOV вне диапазона игры",
errRes:"разрешение должно быть целыми числами больше нуля",
pubgResErr:"PUBG: только точные 16:9 или 16:10.",bbResErr:"Black Bars: разрешение не может быть шире монитора 16:9.",
valStretchErr:"Stretched: 1.45 ≤ ширина/высота ≤ 16:9.",customMdvErr:"Введите MDV от 0 до 500%.",
sourceMethodErr:"Метод источника доступен для CS2, Valorant и PUBG.",
syncViewSrcErr:"Sync View: источник — CS2 Fullscreen, Valorant Fullscreen/Stretched, PUBG Fullscreen 16:9/16:10 или Apex Fullscreen.",
syncViewTgtErr:"Sync View: у источника нет проверенной модели FOV.",
noCandidate:"Не найдено допустимое разрешение для подбора геометрии.",
axisNoSetting:"В игре нет отдельной настройки вертикали",axisSetting:"Настройка",axisValue:"Верт. чувствительность",
axisUnavailable:"Для этих настроек расчёт недоступен.",axisNotVerified:"Настройка в игре есть, расчёт для этой игры не выполняется.",
scopeNotVerified:"Расчёт прицелов для этой игры пока не проверен.",scopeNoGeom:"Расчёт прицелов для этой геометрии недоступен.",
scopeShared:"У этих прицелов общая настройка. Выбери, под какой прицел считать — применить все сразу нельзя.",
scopeRounded:"Округлено до шага игры.",scopeClamped:"Идеал вне диапазона — показана ближайшая граница.",
valRoundNote:"Округление до 0.001 по шагу меню.",scopeChosen:"Применён",scopeChoose:"Выбрать",
available:"Доступна",unavailable:"Недоступна",notCalculated:"Не рассчитывается",
lockOn:"Участвует в FOV Sync",lockOff:"Не участвует в FOV Sync",afterCalc:"После расчёта",
footerTag:"Конвертер игровых настроек",referral:"Реферальная система",soon:"Скоро будет доступно",
cfgKicker:"БАЗА НАСТРОЕК СООБЩЕСТВА",cfgTitle:"Конфиги игроков",cfgSub:"Публичные настройки. Нажми «Загрузить», чтобы подставить их в источник.",
cfgSearch:"Поиск по нику...",cfgAllGames:"Все игры",cfgSortName:"По нику А–Я",cfgSortGame:"По игре",cfgSortSens:"По чувствительности",
cfgLoad:"Загрузить в источник",cfgLoaded:"Конфиг загружен в источник",cfgEmpty:"Ничего не найдено",
cfgNote:"Значения из открытых источников, могут меняться.",
catAll:"Все",catPro:"Про игроки",catStreamer:"Стримеры",catBlogger:"Блогеры",catUser:"Пользователи",
helpTitle:"Открыть раздел справки",tocTitle:"Содержание",
tierLow:"Низкое качество",tierMid:"Среднее качество",tierHigh:"Высокое качество",recommended:"★ Рекомендуемое",
bandFhd:"До FHD",band2k:"До 2K",bandQhd:"До QHD+/WQHD+",band4k:"До 4K",band5k:"До 5K",band8k:"До 8K",bandAbove:"Выше 8K",
range:"Диапазон",step:"шаг",calcWarn:"Расчёт выполнен, но есть значения вне диапазона игры."
},
en:{
tabConverter:"Converter",tabGuide:"Guide",tabTheory:"Theory",tabConfigs:"Configs",hints:"Hints",on:"on",off:"off",
kicker:"GAMING AIM SETTINGS",pageTitle:"Sensitivity Converter",
pageSubtitle:"Transfer settings between games with FOV, resolution and DPI awareness. All numbers are shown with full digits.",
savePreset:"Save preset",generalSettings:"General settings",generalNote:"Applied to the current transfer",
transferMethod:"Sensitivity transfer method",methodSource:"Source method",methodCustom:"Custom MDV",
customMdvPercent:"MDV, % (0–500)",customMdvHint:"Above 100% matches a point beyond the screen.",
monitorType:"Monitor type",monitorNote:"Only 16:9 is supported in this version.",
fovSyncTitle:"FOV synchronization",targetFov:"Target H-FOV",enabled:"Enabled",disabled:"Disabled",fovSourceMode:"Source FOV",
fovNoteFov:"Matches the target H-FOV. Only CS2 moves resolution; every other game reaches the target with its FOV slider. The source is never changed.",
fovNoteView:"Matches targets' Real H/V-FOV to the source's actual view. Games without a lever stay passive and report honest accuracy.",
gamesTitle:"Games & settings",gamesSub:"Source, FOV Sync reference state and target games",addGame:"Add game",
addonsTitle:"Additional settings",addonsSub:"Open the section you need",
axisTitle:"Axis sync",axisDesc:"Vertical sensitivity · main transfer method",
scopesTitle:"Scope sync",scopesDesc:"ADS and scopes · main transfer method",
scopesDisabled360:"Unavailable with 360° Distance",
dpiTitle:"DPI calculator",dpiDesc:"DPI recalculation · source only",
dpiGame:"Game",currentDpi:"Current DPI",currentSens:"Current sensitivity",newDpi:"New DPI",
newSensExact:"New sensitivity (exact)",rounded:"Rounded",accuracy:"Accuracy",cmDiff:"cm/360 difference",
dpiTransfer:"Transfer to source",dpiIdle:"Enter a new DPI — the calculation starts from the source cm/360.",
dpiSourceOnly:"The calculator works for the source only: editing targets could break the transfer.",
dpiNeedSync:"Synchronize first — this target has no calculated baseline yet.",dpiTransferred:"Value transferred to the source card",
exportTitle:"Export configuration",exportDesc:"Ready configs after saving",
exportEmpty:"Press “Synchronize”, then “Save to config”.",exportShow:"Show config",exportHide:"Hide config",
readyTitle:"Ready to synchronize",readySub:"Results will appear in each card after calculation.",
sync:"Synchronize",saveToConfig:"Save to config",enterHint:"Enter — synchronize",delHint:"Del — reset",reset:"Reset settings",
source:"Source",target:"Target",main:"MAIN",reference:"REFERENCE",refTitle:"FOV Sync source",
selectGame:"Game",sensitivity:"Sensitivity",result:"Sensitivity result",dpi:"Mouse DPI",
resMode:"Display mode",resolution:"Resolution",finalRes:"Final resolution",fov:"In-game FOV",finalFov:"Final FOV",
bb:"Black Bars",fullscreen:"Fullscreen",stretched:"Stretched",
cm360:"cm/360°",inch360:"inch/360°",visibleFov:"Visible FOV",realH:"Real H-FOV",realV:"Real V-FOV",
transferAcc:"Sensitivity transfer accuracy",fovAcc:"FOV sync accuracy",hAcc:"H-FOV accuracy",vAcc:"V-FOV accuracy",
syncAcc:"Sync accuracy",scopeH:"H-FOV",scopeV:"V-FOV",scopeCm:"cm/360",
lever:"How the target is reached",
leverResolution:"by resolution — pick a quality below",
leverFov:"by the FOV slider — your resolution stays",
leverBoth:"by the FOV slider and resolution — pick a quality below",
leverAlready:"geometry already matches the target",
leverLocked:"by nothing: Black Bars lock the view",
leverImpossible:"unreachable: the game has no lever for this target",
leverSource:"the source is never changed",leverOff:"FOV Sync participation is off",
apexLaunchNote:"For resolutions to work correctly, enter this launch option:",
apexCatalog:"Apex resolution catalog",apexBandNote:"A sample is shown; any valid integer can be typed manually.",
apexResErr:"Apex: resolution is outside the verified rules.",
apexFamBand:"1440–1920 × 1080",apexFamLadder:"4:3 ladder · step 4×3",apexFamNative:"From the game list",
importConfig:"Import config ↗",cancel:"Cancel",parse:"Parse",apply:"Apply",importPreview:"Recognized values:",
importFailed:"Could not recognize any values.",copied:"Copied",convDone:"Synchronization complete",configSaved:"Config saved",
presetSaved:"Preset saved",presetLoaded:"Preset loaded",presetDeleted:"Preset deleted",resetDone:"Settings reset",
presetBad:"Could not load preset: unsupported format.",presetNeedSync:"Settings loaded. Click “Synchronize”.",
presetNoStore:"Could not save preset: storage unavailable.",presetMigrated:"Preset updated. Click “Synchronize”.",
staleMsg:"⚠ Result is stale. Click “Synchronize” to recalculate.",
rangeBad:"Sensitivity is outside the game's supported range",rangeSupported:"Supported range",rangeExact:"Calculated value (before rounding)",
rangeUp:"Increase target DPI.",rangeDown:"Decrease target DPI.",rangeCheck:"Check the input settings.",
rangeDpi:"Supported integer DPI for this geometry: ",rangeNoDpi:"No suitable DPI exists in 100–25600.",
errSens:"sensitivity must be within range",errDpi:"DPI must be 100–25600",errFov:"FOV outside the game's range",
errRes:"resolution must be positive integers",
pubgResErr:"PUBG: exact 16:9 or 16:10 only.",bbResErr:"Black Bars: resolution cannot be wider than a 16:9 monitor.",
valStretchErr:"Stretched: 1.45 ≤ width/height ≤ 16:9.",customMdvErr:"Enter MDV between 0 and 500%.",
sourceMethodErr:"Source method is available for CS2, Valorant and PUBG.",
syncViewSrcErr:"Sync View: source must be CS2 Fullscreen, Valorant Fullscreen/Stretched, PUBG Fullscreen 16:9/16:10 or Apex Fullscreen.",
syncViewTgtErr:"Sync View: the source has no verified FOV model.",
noCandidate:"No valid resolution candidate found for geometry matching.",
axisNoSetting:"This game has no separate vertical setting",axisSetting:"Setting",axisValue:"Vertical sensitivity",
axisUnavailable:"Calculation unavailable for these settings.",axisNotVerified:"The setting exists in game; calculation is not performed for this game.",
scopeNotVerified:"Scope calculation for this game is not verified yet.",scopeNoGeom:"Scope calculation unavailable for this geometry.",
scopeShared:"These scopes share one setting. Choose which scope to solve for — they cannot all be applied at once.",
scopeRounded:"Rounded to the game's step.",scopeClamped:"Ideal outside range — nearest limit shown.",
valRoundNote:"Rounded to the 0.001 menu step.",scopeChosen:"Applied",scopeChoose:"Choose",
available:"Available",unavailable:"Unavailable",notCalculated:"Not calculated",
lockOn:"Participates in FOV Sync",lockOff:"Excluded from FOV Sync",afterCalc:"After calculation",
footerTag:"Game settings converter",referral:"Referral system",soon:"Coming soon",
cfgKicker:"COMMUNITY SETTINGS LIBRARY",cfgTitle:"Player configs",cfgSub:"Public settings. Click “Load” to place them into the source.",
cfgSearch:"Search by nickname...",cfgAllGames:"All games",cfgSortName:"Nickname A–Z",cfgSortGame:"By game",cfgSortSens:"By sensitivity",
cfgLoad:"Load into source",cfgLoaded:"Config loaded into source",cfgEmpty:"Nothing found",
cfgNote:"Values from public sources; may change over time.",
catAll:"All",catPro:"Pro players",catStreamer:"Streamers",catBlogger:"Bloggers",catUser:"Users",
helpTitle:"Open help section",tocTitle:"Contents",
tierLow:"Low quality",tierMid:"Medium quality",tierHigh:"High quality",recommended:"★ Recommended",
bandFhd:"Up to FHD",band2k:"Up to 2K",bandQhd:"Up to QHD+/WQHD+",band4k:"Up to 4K",band5k:"Up to 5K",band8k:"Up to 8K",bandAbove:"Above 8K",
range:"Range",step:"step",calcWarn:"Calculated, but some values are outside the game's range."
}};
let lang='ru';
const t=k=>(T[lang][k]??T.ru[k]??k);
const tt=(ru,en)=>lang==='en'?en:ru;

/* ═════════ РЕЕСТР ИГР ═════════ */
const MON=16/9;
const GAMES={
  cs2:{name:"CS2",minFov:90,maxFov:90,defaultFov:90,fixed:true,dec:6,step:.000001,range:[.0001,100],
    resAffects:true,rule:'any',modes:['black_bars','fullscreen'],rawInput:true,sharedScope:true,
    axis:{exists:true,verified:true,path:"Console → sensitivity_y_scale",min:.1,max:2,step:.000001,dec:6},
    scopes:[
      {id:"aug_sg553",name:"AUG / SG 553",mag:"1×",baseH43:45},
      {id:"awp",name:"AWP",mag:"1×",baseH43:40},
      {id:"awp_zoom",name:"AWP — 2nd zoom",mag:"2×",baseH43:10},
      {id:"g3_ssg_scar",name:"G3SG1 / SSG 08 / SCAR-20",mag:"1×",baseH43:40},
      {id:"g3_ssg_scar_zoom",name:"G3SG1 / SSG 08 / SCAR-20 — 2nd zoom",mag:"2×",baseH43:15}]},
  valorant:{name:"Valorant",minFov:103,maxFov:103,defaultFov:103,fixed:true,dec:3,step:.001,range:[.01,10],
    resAffects:true,rule:'stretched',modes:['black_bars','fullscreen','gpu_scaling'],rawInput:true,sharedScope:true,
    axis:{exists:false},scopes:null},
  pubg:{name:"PUBG",minFov:80,maxFov:103,defaultFov:90,fixed:false,dec:0,step:1,range:[0,100],
    resAffects:true,rule:'pubg',modes:['black_bars','fullscreen'],rawInput:true,sharedScope:false,
    axis:{exists:true,verified:true,path:"Settings → Control → Vertical Sensitivity",min:0,max:2,step:.01,dec:2},scopes:null},
  apex:{name:"Apex Legends",minFov:70,maxFov:110,defaultFov:90,fixed:false,dec:2,step:.01,range:[.1,20],
    resAffects:true,rule:'apex',modes:['fullscreen'],rawInput:true,sharedScope:true,
    launch:'+mat_letterbox_aspect_min 1.0',axis:{exists:false},scopes:null},
  rust:{name:"Rust",minFov:70,maxFov:90,defaultFov:90,fixed:false,dec:3,step:.001,range:[.001,10],
    resAffects:false,rule:'any',modes:['black_bars','fullscreen'],rawInput:false,sharedScope:true,
    axis:{exists:true,verified:false,path:"Console → input.sensitivity.vertical",min:.1,max:2,step:.001,dec:3},scopes:null}
};
const DEF={
  apex:{sens:{model:'yaw',yaw:.022},fov:{model:'apex43',min:70,max:110}},
  cs2:{sens:{model:'yaw',yaw:.022},fov:{model:'h43fixed',base:4/3,value:90}},
  valorant:{sens:{model:'yaw',yaw:.07},fov:{model:'h169fixed',base:MON,value:103}},
  pubg:{sens:{model:'pubg',K:914.4/(0.00005555*Math.sqrt(10)*103),b:Math.pow(10,1/50),ref:103},fov:{model:'h169',min:80,max:103}},
  rust:{sens:{model:'rust'},fov:{model:'vertical',min:70,max:90}}
};
const VAL_SCOPES=[
  {id:'ads_115',name:'Ares / Odin / Spectre / Stinger',mag:'1.15×',hFov:89.57,group:'ADS'},
  {id:'ads_125',name:'Bulldog / Phantom / Vandal',mag:'1.25×',hFov:82.4,group:'ADS'},
  {id:'ads_150',name:'Guardian',mag:'1.5×',hFov:68.67,group:'ADS'},
  {id:'scope_250',name:'Operator',mag:'2.5×',hFov:41.2,group:'Scope'},
  {id:'scope_350',name:'Marshal / Outlaw',mag:'3.5×',hFov:29.43,group:'Scope'},
  {id:'scope_500',name:'Operator — 2nd zoom',mag:'5×',hFov:20.6,group:'Scope'}];
const PUBG_SCOPES=[{id:'red-dot',name:'Red Dot / 1×',mag:'1×',h:70},{id:'2x',name:'2×',mag:'2×',h:40},
  {id:'3x',name:'3×',mag:'3×',h:26.6667},{id:'4x',name:'4×',mag:'4×',h:19},{id:'6x',name:'6×',mag:'6×',h:13.3333},
  {id:'8x',name:'8×',mag:'8×',h:10},{id:'15x',name:'15×',mag:'15×',h:6.6667}];
const scopeClosed=k=>['apex','rust'].includes(k);
const scopeList=g=>g.key==='cs2'?GAMES.cs2.scopes:g.key==='valorant'?VAL_SCOPES:g.key==='pubg'?PUBG_SCOPES:[];

/* ═════════ ПРАВИЛА РАЗРЕШЕНИЙ APEX ═════════ */
const APEX_RULES={
  band:{h:1080,minW:1440,maxW:1920},
  ladder:{minK:288,maxK:360},
  native:[[1152,864],[1280,960],[1440,1080],[1280,720],[1360,768],[1366,768],[1600,900],[1768,992],[1920,1080],
          [1280,768],[1280,800],[1440,900],[1600,1024],[1680,1050]]
};
function apexFamily(w,h){
  if(!Number.isInteger(w)||!Number.isInteger(h)||w<=0||h<=0)return null;
  if(APEX_RULES.native.some(([a,b])=>a===w&&b===h))return 'native';
  const b=APEX_RULES.band;
  if(h===b.h&&w>=b.minW&&w<=b.maxW)return 'band';
  if(w%4===0&&h%3===0&&w/4===h/3){const k=w/4;if(k>=APEX_RULES.ladder.minK&&k<=APEX_RULES.ladder.maxK)return 'ladder';}
  return null;
}
let APEX_CAT=null;
function apexCatalog(){
  if(APEX_CAT)return APEX_CAT;
  const map=new Map();
  const add=(w,h,fam)=>{const k=w+'x'+h;if(!map.has(k))map.set(k,{w,h,aspect:w/h,px:w*h,fam});};
  APEX_RULES.native.forEach(([w,h])=>add(w,h,'native'));
  for(let k=APEX_RULES.ladder.minK;k<=APEX_RULES.ladder.maxK;k++)add(4*k,3*k,'ladder');
  for(let w=APEX_RULES.band.minW;w<=APEX_RULES.band.maxW;w++)add(w,APEX_RULES.band.h,'band');
  APEX_CAT=[...map.values()].sort((a,b)=>a.px-b.px);
  return APEX_CAT;
}
const APEX_QUICK=[[1920,1080],[1440,1080],[1280,960],[1152,864],[1680,1050]];
const STD169=[[1280,720],[1920,1080],[2560,1440],[3840,2160]];
const STD_PUBG=[[1280,720],[1920,1080],[2560,1440],[3840,2160],[1728,1080],[2560,1600]];

/* ═════════ МАТЕМАТИКА ═════════ */
const rad=d=>d*Math.PI/180, deg=r=>r*180/Math.PI;
const M={
  hFromV:(v,a)=>deg(2*Math.atan(Math.tan(rad(v)/2)*a)),
  vFromH:(h,a)=>deg(2*Math.atan(Math.tan(rad(h)/2)/a)),
  renderAspect:g=>(g&&g.resW>0&&g.resH>0)?g.resW/g.resH:MON,
  transferAspect(g){
    if(!g)return MON;
    const d=GAMES[g.key];
    if(!d.resAffects)return MON;
    if(d.rule==='stretched')return g.resolutionMode==='gpu_scaling'?this.renderAspect(g):MON;
    return g.resolutionMode==='black_bars'?MON:this.renderAspect(g);
  },
  aspectAffects(g){
    if(!g||!GAMES[g.key].resAffects)return false;
    const a=this.transferAspect({...g,resW:1280,resH:960}),b=this.transferAspect({...g,resW:1920,resH:1080});
    return Math.abs(a-b)>1e-9;
  },
  realFov(key,value,aspect){
    const f=DEF[key].fov,v=Number(value),a=aspect>0?aspect:MON;
    if(f.model==='apex43'){const base=70*(1+(v-70)*.01375),V=this.vFromH(base,4/3);return{h:this.hFromV(V,a),v:V,base};}
    if(f.model==='vertical')return{h:this.hFromV(v,a),v};
    if(f.model==='h169')return{h:v,v:this.vFromH(v,a)};
    if(f.model==='h169fixed')return{h:Math.min(f.value,deg(2*Math.atan(a*.75))),v:this.vFromH(f.value,MON)};
    const V=this.vFromH(f.value,f.base);
    return{h:this.hFromV(V,a),v:V};
  },
  fovOf(g){return this.realFov(g.key,g.fov,this.transferAspect(g));},
  visibleFov(g){
    const real=this.fovOf(g);
    if(g.resolutionMode==='black_bars'&&GAMES[g.key].resAffects)return this.realFov(g.key,g.fov,this.renderAspect(g));
    return real;
  },
  /* Аспект, при котором реальный H равен цели. Без неверного ограничения ползунком. */
  aspectForH(key,target){
    const d=DEF[key].fov,tgt=Number(target);
    if(!Number.isFinite(tgt)||tgt<=0||tgt>=180)return null;
    if(d.model==='h43fixed'){
      const V=this.realFov(key,d.value,d.base).v;
      const a=Math.tan(rad(tgt)/2)/Math.tan(rad(V)/2);
      return Number.isFinite(a)&&a>0?a:null;
    }
    if(d.model==='h169fixed'){
      if(tgt>=d.value-1e-9)return MON;
      const a=Math.tan(rad(tgt)/2)/0.75;
      return Number.isFinite(a)&&a>0?a:null;
    }
    return null;
  },
  cm360(key,s,dpi,fov){
    const m=DEF[key].sens,S=Number(s),D=Number(dpi),F=Number(fov);
    if(!Number.isFinite(S)||!Number.isFinite(D)||D<=0||S<0||(S===0&&key!=='pubg'))return 0;
    if(m.model==='yaw')return 914.4/(S*D*m.yaw);
    if(m.model==='pubg')return m.K*Math.pow(m.b,25-S)/(D*F/m.ref);
    return 609600/(S*D*F);
  },
  sensFromCm(key,cm,dpi,fov){
    const m=DEF[key].sens,C=Number(cm),D=Number(dpi),F=Number(fov);
    if(!(C>0)||!(D>0))return 0;
    if(m.model==='yaw')return 914.4/(C*D*m.yaw);
    if(m.model==='pubg')return 25-Math.log(C*D*F/m.ref/m.K)/Math.log(m.b);
    return 609600/(C*D*F);
  }
};
const sourceAspect=k=>k==='cs2'?4/3:['valorant','pubg'].includes(k)?MON:null;
const MM={
  proj(f,p){if(!(f>0&&f<180)||!(p>=0&&p<=5))return null;const tn=Math.tan(rad(f)/2);return p===0?tn:Math.atan(p*tn);},
  anchor(m,o={}){
    if(m==='360')return null;
    if(m==='md0')return 0;
    if(m==='mdh75')return .75;
    if(m==='linear100')return 1;
    if(m==='source'){const a=sourceAspect(o.sourceKey);return a?a/MON:NaN;}
    if(m==='mdv100')return 'v1';
    if(m==='customMdv'){const n=Number(o.percent);return(Number.isFinite(n)&&n>=0&&n<=500)?{v:n/100}:NaN;}
    return NaN;
  },
  ratio(from,to,m,o={}){
    if(m==='360')return 1;
    const q=this.anchor(m,o);
    if(q===null)return 1;
    if(typeof q==='object'){
      if(q.v===1)return(from.v>0&&to.v>0)?from.v/to.v:null;
      const a=this.proj(from.v,q.v),b=this.proj(to.v,q.v);return(a>0&&b>0)?a/b:null;
    }
    if(q==='v1')return(from.v>0&&to.v>0)?from.v/to.v:null;
    if(!Number.isFinite(q))return null;
    const a=this.proj(from.h,q),b=this.proj(to.h,q);return(a>0&&b>0)?a/b:null;
  }
};

/* ═════════ ФОРМАТ: ПОЛНЫЕ ЦИФРЫ ═════════ */
function num(v){const n=Number(v);if(!Number.isFinite(n))return '--';return Object.is(n,-0)?'0':String(n);}
const fov=v=>Number.isFinite(Number(v))?num(v)+'°':'--°';
const acc=v=>(v===null||v===undefined||v===''||!Number.isFinite(Number(v)))?'--%':num(Math.min(100,Math.max(0,Number(v))))+'%';
function valueAccuracy(i,a){
  const I=Number(i),A=Number(a);
  if(!(I>0)||!(A>0))return 0;
  if(Math.abs(A-I)<=Math.max(1e-12,I*1e-12))return 100;
  return Math.max(0,100-Math.abs(A-I)/I*100);
}
function accColor(v){
  if(v===null||v===undefined||!Number.isFinite(Number(v)))return '';
  const n=Number(v);
  return n>=99.9?'var(--accent)':n>=95?'var(--lime)':n>=90?'var(--warn)':n>=85?'var(--amber)':'var(--error)';
}
function roundSens(key,s){
  const d=GAMES[key],v=Number(s);
  if(!d||!Number.isFinite(v))return s;
  return Number((Math.round(v/d.step)*d.step).toFixed(d.dec));
}
function rangeIssue(key,exact,rounded){
  const d=GAMES[key];if(!d)return null;
  const[min,max]=d.range,r=Number(rounded);
  if(!Number.isFinite(Number(exact))||!Number.isFinite(r))return{reason:'invalid',min,max,exact,rounded};
  if(r<min||(r===0&&key!=='pubg'))return{reason:'low',min,max,exact,rounded};
  if(r>max)return{reason:'high',min,max,exact,rounded};
  return null;
}
function dpiInterval(g){
  const cm=Number(g.idealCm);if(!(cm>0))return null;
  const[min,max]=GAMES[g.key].range;
  const at=dpi=>roundSens(g.key,M.sensFromCm(g.key,cm,dpi,g.fov));
  const first=p=>{let lo=100,hi=25601;while(lo<hi){const mid=Math.floor((lo+hi)/2);if(p(at(mid)))hi=mid;else lo=mid+1;}return lo;};
  const a=first(q=>q<=max),b=first(q=>q<min)-1;
  return a<=b&&a<=25600&&b>=100?{min:a,max:b}:null;
}
function rangeMessage(g){
  const i=g.issue;if(!i)return '';
  const iv=dpiInterval(g);
  const dir=i.reason==='invalid'?t('rangeCheck'):i.reason==='high'?t('rangeUp'):t('rangeDown');
  return t('rangeBad')+'. '+t('rangeSupported')+': '+num(i.min)+'–'+num(i.max)+'. '+
    t('rangeExact')+': '+num(i.exact)+'. '+dir+' '+(iv?t('rangeDpi')+iv.min+'–'+iv.max+'.':t('rangeNoDpi'));
}

/* ═════════ ГЕОМЕТРИЯ ═════════ */
const pubgResOk=(w,h)=>Number.isInteger(w)&&Number.isInteger(h)&&w>0&&h>0&&(9*w===16*h||10*w===16*h);
const valStretchOk=(w,h)=>Number.isInteger(w)&&Number.isInteger(h)&&w>0&&h>0&&w<=16384&&h<=16384&&20*w>=29*h&&9*w<=16*h;
function geomError(g,w=g.resW,h=g.resH){
  if(!Number.isInteger(w)||!Number.isInteger(h)||!(w>0)||!(h>0))return t('errRes');
  const rule=GAMES[g.key].rule;
  if(rule==='pubg'&&!pubgResOk(w,h))return t('pubgResErr');
  if(rule==='apex'&&!apexFamily(w,h))return t('apexResErr');
  if(g.key==='cs2'&&g.resolutionMode==='black_bars'&&w/h>MON+1e-12)return t('bbResErr');
  if(rule==='stretched'&&g.resolutionMode==='gpu_scaling'&&!valStretchOk(w,h))return t('valStretchErr');
  return '';
}
function resolutionAllowed(g,w,h){
  if(!Number.isInteger(w)||!Number.isInteger(h)||w<640||h<480||w>16384||h>16384)return false;
  return !geomError(g,w,h);
}
const splitScopeHV=g=>Math.abs(M.renderAspect(g)-MON)>=1e-9&&g.resolutionMode!=='black_bars'&&
  !(GAMES[g.key].rule==='stretched'&&g.resolutionMode!=='gpu_scaling');

/* ═════════ СОСТОЯНИЕ ═════════ */
let games=[],ref=null,maxGames=10;
let hasConverted=false,isStale=false,refReady=false,hasSavedConfig=false,hintsOn=true;
let importTarget=null,parsedImport=null,sideScheduled=false;
const $=id=>document.getElementById(id);
const radio=n=>document.querySelector('input[name="'+n+'"]:checked')?.value||null;
const method=()=>radio('main-method')||'linear100';
const fovMode=()=>radio('fov-sync-mode')||'fov_sync';
const fovOn=()=>!!$('toggle-sync-fov')?.checked;
const axisOn=()=>!!$('toggle-axis')?.checked;
function mdvPercent(){
  const raw=$('main-mdv-percent').value.trim().replace(',','.'),n=Number(raw);
  return(raw!==''&&Number.isFinite(n)&&n>=0&&n<=500)?n:null;
}
const methodOpts=()=>({percent:mdvPercent(),sourceKey:games[0]?.key});
const uid=()=>'g'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
function newGame(key){
  const d=GAMES[key];
  return{id:uid(),key,sens:games.length===0?1:null,dpi:800,resW:1920,resH:1080,fov:d.defaultFov,
    resolutionMode:d.modes.includes('fullscreen')?'fullscreen':d.modes[0],
    participates:true,rawInput:d.rawInput,windowsSpeed:'6',
    idealCm:null,idealSens:null,actualCm:null,transferAcc:null,fovAcc:null,hAcc:null,vAcc:null,issue:null,
    goalH:null,goalV:null,options:[],resolved:false,dirty:true,calDirty:true,scopeDirty:true,quality:null,lever:null,
    axisIdeal:null,axisScale:null,axisAcc:null,scopeCalcs:{},chosenScope:null,exportOpen:false};
}
const isRef=g=>g===ref;
const pfx=g=>isRef(g)?'ref':g.id;
function calStates(){
  const a=games.slice();
  if(fovOn()&&fovMode()==='fov_sync'&&ref&&a.length)return[a[0],ref,...a.slice(1)];
  return a;
}
function roleOf(g){
  if(isRef(g))return t('refTitle');
  const i=games.indexOf(g);
  return i===0?t('source'):t('target')+' '+i;
}
function cloneRef(){
  const m=games[0];
  ref=m?{...m,id:'ref-'+m.id,originalSourceId:m.id,sens:null,idealCm:null,idealSens:null,actualCm:null,
    transferAcc:null,fovAcc:null,hAcc:null,vAcc:null,issue:null,goalH:null,goalV:null,options:[],resolved:false,
    dirty:true,calDirty:true,scopeDirty:true,quality:null,lever:null,
    axisIdeal:null,axisScale:null,axisAcc:null,scopeCalcs:{},chosenScope:null,exportOpen:false,
    fov:GAMES[m.key].defaultFov}:null;
  refReady=false;
}
const geoReady=g=>hasConverted&&!g.dirty;
const resultReady=g=>geoReady(g)&&!g.issue;
const calReady=(g,scope=false)=>hasConverted&&!g.calDirty&&(!scope||(!g.scopeDirty&&!g.issue))&&(!isRef(g)||refReady);

/* ═════════ КЛАССЫ КАЧЕСТВА: 7 ПОЛОС × 3 ═════════ */
const FHD=1920*1080,K2=2560*1440,QHD=3200*1800,K4=3840*2160,K5=5120*2880,K8=7680*4320;
const BANDS=[
  {k:'fhd',min:1000000,max:FHD},{k:'2k',min:FHD+1,max:K2},{k:'qhd',min:K2+1,max:QHD},
  {k:'4k',min:QHD+1,max:K4},{k:'5k',min:K4+1,max:K5},{k:'8k',min:K5+1,max:K8},
  {k:'above',min:K8+1,max:K8*2}];
const TIERS=['low','medium','high'];
const bandLabel=k=>({fhd:t('bandFhd'),'2k':t('band2k'),qhd:t('bandQhd'),'4k':t('band4k'),
  '5k':t('band5k'),'8k':t('band8k'),above:t('bandAbove')}[k]||k);
const tierLabel=k=>({low:t('tierLow'),medium:t('tierMid'),high:t('tierHigh')}[k]||'');
const bandOf=px=>{for(const b of BANDS)if(px<=b.max)return b.k;return 'above';};
function zonesOf(band){
  const span=band.max-band.min;
  const c1=band.min+Math.floor(span/3),c2=band.min+Math.floor(span*2/3);
  return{low:{min:band.min,max:c1},medium:{min:c1+1,max:c2},high:{min:c2+1,max:band.max}};
}
function pickFov(g,target,aspect){
  const f=DEF[g.key].fov;
  if(f.value!==undefined)return f.value;
  if(f.model==='apex43'){
    let best=f.min,err=Infinity;
    for(let v=f.min;v<=f.max;v++){const e=Math.abs(M.realFov(g.key,v,aspect).h-target);if(e<err){err=e;best=v;}}
    return best;
  }
  if(f.model==='vertical')return Math.round(Math.max(f.min,Math.min(f.max,M.vFromH(target,aspect))));
  return Math.round(Math.max(f.min,Math.min(f.max,target)));
}
function leverOf(g,target){
  if(g===games[0])return 'source';
  if(fovOn()&&!g.participates&&!isRef(g))return 'off';
  const goal=Number.isFinite(Number(target))?Number(target):M.fovOf(games[0]||g).h;
  const fixed=GAMES[g.key].fixed, affects=M.aspectAffects(g);
  if(g.resolutionMode==='black_bars'){
    if(!fixed)return 'fov';
    return Math.abs(M.fovOf(g).h-goal)<1e-6?'already':'locked';
  }
  if(!affects){
    if(!fixed)return 'fov';
    return Math.abs(M.fovOf(g).h-goal)<1e-6?'already':'impossible';
  }
  if(fixed)return g.key==='valorant'?(Math.abs(103-goal)<1e-6?'already':'impossible'):'resolution';
  return 'fov';
}
/* Генератор 7×3 — только для CS2, где разрешение единственный рычаг. */
function generateResolutions(game,target,srcPx,goal=null){
  const tgt=Number(goal?goal.h:target);
  if(!Number.isFinite(tgt)||!M.aspectAffects(game))return{selected:null,options:[]};
  const fixed=GAMES[game.key].fixed;
  const srcRef=Number(srcPx)>0?Number(srcPx):FHD;
  const maxPx=BANDS[BANDS.length-1].max;
  const catalog=GAMES[game.key].rule==='apex'?apexCatalog():null;
  const seeds=[];
  const addSeed=v=>{const a=Number(v);if(Number.isFinite(a)&&a>0&&!seeds.some(s=>Math.abs(s-a)<=1e-6))seeds.push(a);};
  if(catalog||GAMES[game.key].rule!=='pubg'){
    if(fixed){
      const ia=M.aspectForH(game.key,tgt);
      if(game.key==='valorant'&&ia&&ia<1.45)return{selected:null,options:[]};
      if(ia>0)addSeed(game.key==='valorant'?Math.min(MON,ia):ia);
    }else{
      if(games[0]?.resW>0)addSeed(games[0].resW/games[0].resH);
      if(game.resW>0)addSeed(game.resW/game.resH);
      [4/3,16/10,16/9].forEach(addSeed);
    }
  }
  const cache=new Map();
  const infoFor=(w,h)=>{
    const key=w+'x'+h;
    if(cache.has(key))return cache.get(key);
    const aspect=M.transferAspect({...game,resW:w,resH:h});
    const f=fixed?DEF[game.key].fov.value:pickFov(game,tgt,aspect);
    const out={fov:f,aspect,real:M.realFov(game.key,f,aspect)};
    cache.set(key,out);
    return out;
  };
  const options=[];
  const better=(a,b)=>{
    if(a.err<b.err-1e-12)return true;
    if(Math.abs(a.err-b.err)>1e-12)return false;
    if(a.tierDist<b.tierDist)return true;
    if(Math.abs(a.tierDist-b.tierDist)>0.5)return false;
    if(a.qErr<b.qErr)return true;
    if(a.qErr!==b.qErr)return false;
    return a.px<b.px;
  };
  BANDS.forEach(band=>{
    const zones=zonesOf(band);
    TIERS.forEach(tier=>{
      const zone=zones[tier];if(zone.min>zone.max)return;
      const mid=(zone.min+zone.max)/2;
      let best=null;const seen=new Set();
      const consider=(w,h)=>{
        if(!resolutionAllowed(game,w,h))return;
        const px=w*h;if(px<zone.min||px>zone.max||px>maxPx)return;
        const key=w+'x'+h;if(seen.has(key))return;seen.add(key);
        const info=infoFor(w,h);
        if(!info.real)return;
        const hE=Math.abs(info.real.h-tgt),vE=goal?Math.abs(info.real.v-goal.v):0;
        const c={w,h,fov:info.fov,aspect:info.aspect,realH:info.real.h,realV:info.real.v,px,
          band:band.k,tier,err:goal?Math.max(hE,vE)*1e6+hE+vE:hE,hErr:hE,vErr:vE,
          qErr:Math.abs(px-srcRef),tierDist:Math.abs(px-mid),viewMatch:!!goal,gameKey:game.key};
        if(!best||better(c,best))best=c;
      };
      if(catalog){catalog.forEach(r=>{if(r.px>=zone.min&&r.px<=zone.max)consider(r.w,r.h);});}
      else if(GAMES[game.key].rule==='pubg'){
        for(const den of[9,10]){
          const kMin=Math.max(1,Math.ceil(Math.sqrt(zone.min/(16*den)))-1);
          const kMax=Math.ceil(Math.sqrt(zone.max/(16*den)))+1;
          for(let k=kMin;k<=kMax;k++)consider(16*k,den*k);
        }
      }else{
        seeds.forEach(seed=>{
          const hMin=Math.max(480,Math.floor(Math.sqrt(zone.min/seed))-3);
          const hMax=Math.min(9000,Math.ceil(Math.sqrt(zone.max/seed))+3);
          for(let h=hMin;h<=hMax;h++){
            const iw=seed*h;
            const widths=fixed?[...new Set([Math.floor(iw),Math.round(iw),Math.ceil(iw)])]:[Math.round(iw)];
            widths.forEach(w=>consider(w,h));
          }
        });
      }
      if(best)options.push(best);
    });
  });
  if(!options.length)return{selected:null,options:[]};
  const selected=options.slice().sort((a,b)=>
    Math.abs(a.px-srcRef)-Math.abs(b.px-srcRef)||a.err-b.err||a.px-b.px)[0];
  options.forEach(o=>{o.recommended=o===selected;});
  return{selected,options};
}
/* Стандартные списки: Valorant 16:9, PUBG 16:9/16:10. Рекомендация — ближе к источнику. */
function standardOptions(g,srcPx,fovValue){
  const list=g.key==='pubg'?STD_PUBG:STD169;
  const srcRef=Number(srcPx)>0?Number(srcPx):FHD;
  const options=list.map(([w,h])=>{
    const aspect=g.key==='valorant'?MON:w/h;
    const real=M.realFov(g.key,fovValue,g.key==='valorant'?MON:aspect);
    return{w,h,fov:fovValue,aspect,realH:real.h,realV:real.v,px:w*h,band:bandOf(w*h),tier:null,
      err:0,qErr:Math.abs(w*h-srcRef),viewMatch:false,gameKey:g.key,standard:true};
  }).filter(o=>g.key!=='pubg'||pubgResOk(o.w,o.h));
  const selected=options.slice().sort((a,b)=>a.qErr-b.qErr)[0]||null;
  options.forEach(o=>{o.recommended=o===selected;});
  return{selected,options};
}
function qualityContext(g){
  const s=games[0];
  return JSON.stringify({key:g.key,mode:g.resolutionMode,part:g.participates,sync:fovOn(),mode2:fovMode(),
    goal:currentGoal(),method:method(),opts:methodOpts(),
    src:s?[s.id,s.key,s.resolutionMode,s.resW,s.resH,s.fov]:null});
}
function rememberQuality(g){g.quality={w:g.resW,h:g.resH,fov:g.fov,ctx:qualityContext(g)};}
function retainQuality(g,result){
  const c=g.quality;
  if(!result||!c)return result;
  if(c.ctx!==qualityContext(g)){g.quality=null;return result;}
  const o=result.options?.find(x=>x.w===c.w&&x.h===c.h&&Number(x.fov)===Number(c.fov));
  if(!o){g.quality=null;return result;}
  return{...result,selected:o};
}
function currentGoal(){
  if(!fovOn())return null;
  if(fovMode()==='sync_view'){const s=games[0];return s?Number(M.fovOf(s).h):null;}
  const v=Number($('target-hfov').value);
  return Number.isFinite(v)&&v>=60&&v<=135?v:null;
}
function goalsFor(g,target,mode,srcReal){
  if(mode==='sync_view'&&srcReal)return{h:srcReal.h,v:srcReal.v};
  const aspect=M.transferAspect(g);
  const d=DEF[g.key].fov;
  const h=d.value!==undefined?Math.min(target,d.value):target;
  return{h:target,v:M.vFromH(h,aspect)};
}
function resolveTarget(g,target,srcPx){
  const lever=leverOf(g,target);
  g.lever=lever;
  if(g.key==='valorant'){
    g.resolutionMode='fullscreen';
    const std=standardOptions(g,srcPx,103);
    const sel=std.selected;
    if(sel){g.resW=sel.w;g.resH=sel.h;}
    return{fov:103,resW:g.resW,resH:g.resH,options:std.options,real:M.realFov('valorant',103,MON),lever};
  }
  if(lever==='resolution'){
    const gen=retainQuality(g,generateResolutions(g,target,srcPx));
    if(!gen.selected)return null;
    const s=gen.selected;
    return{fov:s.fov,resW:s.w,resH:s.h,options:gen.options,real:{h:s.realH,v:s.realV},lever};
  }
  const aspect=M.transferAspect(g);
  const f=lever==='fov'?pickFov(g,target,aspect):(DEF[g.key].fov.value??g.fov);
  return{fov:f,resW:g.resW,resH:g.resH,options:[],real:M.realFov(g.key,f,aspect),lever};
}
function syncViewSupported(g,asSource=false){
  const d=GAMES[g.key];
  if(!d.resAffects)return false;
  if(g.key==='cs2'||g.key==='apex')return g.resolutionMode==='fullscreen';
  if(g.key==='pubg')return g.resolutionMode==='fullscreen'&&pubgResOk(g.resW,g.resH);
  if(g.key==='valorant')return g.resolutionMode==='gpu_scaling'||(asSource&&g.resolutionMode==='fullscreen');
  return false;
}
function resolveView(g,goal,srcPx){
  if(!M.aspectAffects(g)){
    const aspect=M.transferAspect(g),f=DEF[g.key].fov.value??g.fov,real=M.realFov(g.key,f,aspect);
    g.lever=Math.abs(real.h-goal.h)<1e-6?'already':'impossible';
    return{fov:f,resW:g.resW,resH:g.resH,options:[],real,lever:g.lever};
  }
  const gen=retainQuality(g,generateResolutions(g,goal.h,srcPx,goal));
  if(!gen.selected)return null;
  const s=gen.selected;
  g.lever=GAMES[g.key].fixed?'resolution':'both';
  return{fov:s.fov,resW:s.w,resH:s.h,options:gen.options,real:{h:s.realH,v:s.realV},lever:g.lever};
}

/* ═════════ ПЕРЕНОС ═════════ */
function convertSens(src,g){
  if(GAMES[g.key].fixed)g.fov=GAMES[g.key].defaultFov;
  const srcCm=M.cm360(src.key,src.sens,src.dpi,src.fov);
  if(!(srcCm>0))return null;
  const r=MM.ratio(M.fovOf(src),M.fovOf(g),method(),methodOpts());
  if(r===null)return null;
  const ideal=srcCm*r,exact=M.sensFromCm(g.key,ideal,g.dpi,g.fov),rounded=roundSens(g.key,exact);
  g.idealCm=ideal;g.idealSens=exact;g.sens=rounded;g.actualCm=M.cm360(g.key,rounded,g.dpi,g.fov);
  g.issue=rangeIssue(g.key,exact,rounded);
  g.transferAcc=g.issue?null:valueAccuracy(ideal,g.actualCm);
  g.resolved=true;g.dirty=false;
  return g;
}
function updateFovAcc(g){
  if(!fovOn()||g.goalH===null){g.fovAcc=null;g.hAcc=null;g.vAcc=null;return;}
  const real=M.fovOf(g);
  g.hAcc=valueAccuracy(g.goalH,real.h);
  g.vAcc=g.goalV!==null?valueAccuracy(g.goalV,real.v):null;
  g.fovAcc=g.vAcc===null?g.hAcc:Math.min(g.hAcc,g.vAcc);
}
function anchorQ(){
  const q=MM.anchor(method(),methodOpts());
  if(q===null)return null;
  const qh=typeof q==='object'?q.v*MON:q==='v1'?MON:q;
  return Number.isFinite(qh)?qh:NaN;
}
function geometryAxisFactor(g){
  const q=anchorQ();if(q===null)return 1;if(!Number.isFinite(q))return null;
  const a=MM.proj(M.realFov(g.key,g.fov,MON).h,q),b=MM.proj(M.fovOf(g).h,q);
  return(a>0&&b>0)?a/b:null;
}
function pubgNative(g,h){
  if(!pubgResOk(g.resW,g.resH))return null;
  if(g.resolutionMode==='black_bars')return 1;
  const a=M.renderAspect(g),p1=MM.proj(M.vFromH(h,MON),MON),p2=MM.proj(M.vFromH(h,a),MON);
  return(p1>0&&p2>0)?p2/p1:null;
}
function pubgAxisFactor(g){
  const nat=pubgNative(g,g.fov);if(!(nat>0))return null;
  if(g.resolutionMode==='black_bars')return 1;
  const q=anchorQ();if(q===null)return 1/nat;if(!Number.isFinite(q))return null;
  const v=M.vFromH(g.fov,M.renderAspect(g)),tx=Math.tan(rad(g.fov)/2),ty=Math.tan(rad(v)/2);
  return(q===0?MON*ty/tx:Math.atan(q*MON*ty)/Math.atan(q*tx))/nat;
}
function axisIdeal(g){
  const a=GAMES[g.key].axis;
  if(!a.exists||!a.verified)return null;
  return g.key==='pubg'?pubgAxisFactor(g):geometryAxisFactor(g);
}
function axisRounded(g,i){
  const a=GAMES[g.key].axis;
  if(!a.exists||!a.verified||!(i>0))return null;
  return Number((Math.round(Math.max(a.min,Math.min(a.max,i))/a.step)*a.step).toFixed(a.dec));
}
function axisEffective(g){
  const a=GAMES[g.key].axis;
  if(!a.exists)return 1;
  if(g.key==='pubg'&&a.verified){
    const n=pubgNative(g,g.fov);if(!(n>0))return null;
    if(!axisOn())return n;
    const r=axisRounded(g,axisIdeal(g));return r!==null?n*r:null;
  }
  if(!a.verified||!axisOn())return 1;
  return axisRounded(g,axisIdeal(g));
}

/* ═════════ ПРИЦЕЛЫ ═════════ */
function scopeGeomOk(g){
  if(scopeClosed(g.key))return false;
  if(g.key==='pubg')return pubgResOk(g.resW,g.resH);
  return !geomError(g);
}
function scopeAxisAcc(g,hip,optic,eff,natV=1){
  const q=anchorQ(),axis=axisOn()?(axisRounded(g,axisIdeal(g))??1):1;
  if(q===null){
    if(!(eff>0))return null;
    return{h:valueAccuracy(1,eff),v:valueAccuracy(1,eff*natV*axis)};
  }
  if(!Number.isFinite(q)||!(eff>0))return null;
  const hipH=MM.proj(hip.h,q),opH=MM.proj(optic.h,q),opV=MM.proj(optic.v,q*MON);
  if(!(hipH>0&&opH>0&&opV>0))return null;
  return{h:valueAccuracy(opH/hipH,eff),v:valueAccuracy(opV/hipH*(q===0?MON:1),eff*natV*axis)};
}
function scopeRatio(hip,optic){
  if(method()==='360')return 1;
  const q=anchorQ();if(!Number.isFinite(q))return null;
  const a=MM.proj(hip.h,q),b=MM.proj(optic.h,q);
  return(a>0&&b>0)?a/b:null;
}
function ratioScope(g,scope){
  if(!scopeGeomOk(g))return null;
  const hipR=M.fovOf(g),cm=M.cm360(g.key,g.sens,g.dpi,g.fov);
  if(!(hipR.h>0&&cm>0))return null;
  const hipH=hipR.h;
  let optic,native;
  if(g.key==='cs2'){
    native=scope.baseH43/90;
    const v=M.vFromH(scope.baseH43,4/3);
    optic={h:M.hFromV(v,M.transferAspect(g)),v};
  }else{
    native=scope.hFov/103;
    const sc=Math.tan(rad(hipH)/2)/Math.tan(rad(103)/2);
    optic={h:Math.abs(hipH-103)<1e-10?scope.hFov:deg(2*Math.atan(Math.tan(rad(scope.hFov)/2)*sc)),v:M.vFromH(scope.hFov,MON)};
  }
  const hip={h:hipH,v:g.key==='valorant'?M.vFromH(103,MON):hipR.v};
  const r=scopeRatio(hip,optic);
  if(!(r>0))return null;
  const idealEff=1/r,idealZoom=idealEff/native;
  const lo=.01,hi=g.key==='cs2'?3:10,step=g.key==='cs2'?1e-7:.001,dec=g.key==='cs2'?7:3;
  const clamped=idealZoom<lo||idealZoom>hi;
  const zoom=Number((Math.round(Math.max(lo,Math.min(hi,idealZoom))/step)*step).toFixed(dec));
  const eff=zoom*native;
  return{scope,zoom,eff,clamped,idealZoom,scopeH:optic.h,scopeV:optic.v,scopeCm:cm/eff,
    acc:scopeAxisAcc(g,hip,optic,eff)};
}
function perScopeCalc(g,scope){
  if(!scopeGeomOk(g))return null;
  const h=g.fov,sh=scope.h,cm=M.cm360('pubg',g.sens,g.dpi,h);
  if(!(h>0&&sh>0&&cm>0))return null;
  const a=g.resolutionMode==='black_bars'?MON:M.renderAspect(g);
  const hip={h,v:M.vFromH(h,a)},optic={h:sh,v:M.vFromH(sh,a)};
  const r=scopeRatio(hip,optic);
  if(!(r>0))return null;
  const nat=pubgNative(g,sh);if(!(nat>0))return null;
  const desired=cm*r,exact=M.sensFromCm('pubg',desired,g.dpi,sh);
  if(!Number.isFinite(exact))return null;
  const applied=Math.max(0,Math.min(100,Math.round(exact))),actualCm=M.cm360('pubg',applied,g.dpi,sh);
  return{scope,applied,exact,inRange:exact>=0&&exact<=100,scopeH:sh,scopeV:optic.v,scopeCm:actualCm,
    acc:scopeAxisAcc(g,hip,optic,cm/actualCm,nat)};
}
function chosenScopeId(g){
  const list=scopeList(g);
  if(!list.length)return null;
  if(g.chosenScope&&list.some(s=>s.id===g.chosenScope))return g.chosenScope;
  return list[0].id;
}

/* ═════════ ВЫПАДАЮЩИЕ СПИСКИ ═════════ */
const ddReg=new Map();
function dd(baseId,items,onPick,placeholder){
  const cont=$(baseId+'-dd');if(!cont)return;
  const input=cont.querySelector('.dd-input'),list=cont.querySelector('.dd-list');
  ddReg.set(baseId,{items,onPick});
  input.placeholder=placeholder||'';
  input.onclick=e=>{
    e.stopPropagation();
    document.querySelectorAll('.dd-list.active').forEach(l=>{if(l!==list)l.classList.remove('active');});
    list.innerHTML='';
    items.forEach(it=>{
      const div=document.createElement('div');
      if(it.group){div.className='dd-group';div.textContent=it.label;}
      else{
        div.className='dd-item'+(it.rec?' rec':'');div.textContent=it.label;
        div.addEventListener('click',ev=>{
          ev.stopPropagation();input.value=it.label;list.classList.remove('active');
          ddReg.get(baseId)?.onPick?.(it);
        });
      }
      list.appendChild(div);
    });
    list.classList.toggle('active');
  };
}
const ddHTML=(id,value,extra='')=>'<div class="dd" id="'+id+'-dd"><input type="text" class="dd-input" value="'+(value??'')+'" readonly '+extra+'><div class="dd-list"></div></div>';
function optionLabel(o){
  const rec=o.recommended?t('recommended')+' · ':'';
  const tier=o.tier?tierLabel(o.tier)+' · ':'';
  const f=!GAMES[o.gameKey]?.fixed&&Number.isFinite(o.fov)?' · FOV '+num(o.fov):'';
  return rec+tier+o.w+'×'+o.h+f+' · H '+num(o.realH)+'°'+(o.viewMatch?' · V '+num(o.realV)+'°':'');
}
function resItems(g,options){
  const by=new Map();
  options.forEach((o,i)=>{o.gameKey=g.key;if(!by.has(o.band))by.set(o.band,[]);by.get(o.band).push({o,i});});
  const items=[];
  for(const b of BANDS){
    const arr=by.get(b.k);if(!arr?.length)continue;
    items.push({group:true,label:bandLabel(b.k)});
    arr.forEach(({o,i})=>items.push({value:i,label:optionLabel(o),rec:o.recommended}));
  }
  return items;
}
function apexCatalogItems(g){
  const cat=apexCatalog(),items=[];
  const fams=[['band',t('apexFamBand')],['ladder',t('apexFamLadder')],['native',t('apexFamNative')]];
  for(const[key,label]of fams){
    let arr=cat.filter(r=>r.fam===key);
    if(!arr.length)continue;
    if(key==='band'){
      const keep=new Set([1536,1600,1728,APEX_RULES.band.maxW]);
      for(let w=APEX_RULES.band.minW;w<=APEX_RULES.band.maxW;w+=20)keep.add(w);
      arr=arr.filter(r=>keep.has(r.w));
    }
    if(key==='ladder')arr=arr.filter((r,i)=>i%4===0||r.w===1152);
    items.push({group:true,label});
    arr.forEach(r=>items.push({value:r.w+'x'+r.h,
      label:r.w+'×'+r.h+' · '+num(Number(r.aspect.toFixed(6)))+':1 · H '+num(M.realFov('apex',g.fov,r.aspect).h)+'°'}));
  }
  return items;
}
document.addEventListener('click',()=>{
  document.querySelectorAll('.dd-list.active').forEach(l=>l.classList.remove('active'));
  closeHelp();
});

/* ═════════ КАРТОЧКИ ═════════ */
function modeItems(g){
  return GAMES[g.key].modes.map(m=>({value:m,label:m==='black_bars'?t('bb'):m==='gpu_scaling'?t('stretched'):t('fullscreen')}));
}
function infoBox(p){
  const line=(label,id)=>'<div class="ibox-line"><span>'+label+'</span><span class="val" id="'+p+'-'+id+'">--</span></div>';
  return '<div class="infobox">'+line(t('cm360'),'cm')+line(t('inch360'),'inch')+
    line(t('visibleFov'),'vis')+line(t('realH'),'realh')+line(t('realV'),'realv')+'</div>';
}
function accBox(g,p){
  const sv=fovOn();
  const fovLine=sv
    ?'<div class="acc-line"><span class="lbl">'+t('fovAcc')+'</span>'+
     '<span class="acc-pair"><span class="v" id="'+p+'-fa" style="color:'+accColor(g.hAcc)+'">H: '+acc(g.hAcc)+'</span>'+
     '<span class="v" id="'+p+'-fa2" style="color:'+accColor(g.vAcc)+'">V: '+acc(g.vAcc)+'</span></span></div>'
    :'';
  return '<div class="accbox"><div class="acc-line"><span class="lbl">'+t('transferAcc')+'</span>'+
    '<span class="v" id="'+p+'-ta" style="color:'+accColor(g.transferAcc)+'">'+acc(g.transferAcc)+'</span></div>'+fovLine+'</div>';
}
function leverText(g){
  const lever=g.lever||leverOf(g,currentGoal());
  return t('lever'+lever.charAt(0).toUpperCase()+lever.slice(1));
}
function launchHTML(g,p){
  const l=GAMES[g.key].launch;
  if(!l)return '';
  return '<div class="launch-note"><span>'+t('apexLaunchNote')+'</span>'+
    '<div class="irow"><input type="text" id="'+p+'-launch" value="'+l+'" readonly>'+
    '<button class="copy-btn" data-copy="'+p+'-launch">⧉</button></div></div>';
}
function renderGames(){
  const grid=$('games-grid'),scroll=$('games-scroll').scrollLeft;
  grid.innerHTML='';
  const sync=fovOn(),cards=[];
  games.forEach((g,i)=>{
    const d=GAMES[g.key],isMain=i===0,isApex=g.key==='apex';
    if(d.fixed)g.fov=d.defaultFov;
    if(!d.modes.includes(g.resolutionMode))g.resolutionMode=d.modes[0];
    const part=!isMain&&sync&&g.participates;
    const ready=resultReady(g);
    const usePicker=part&&g.options.length>0;
    const finalFov=part&&!d.fixed;
    const card=document.createElement('div');card.className='gcard';card.style.animationDelay=(i*55)+'ms';
    const sensField=isMain
      ?'<div class="fgroup"><label>'+t('sensitivity')+'</label><input type="number" id="'+g.id+'-sens" value="'+(g.sens??1)+'" step="'+d.step+'"></div>'
      :'<div class="fgroup"><label>'+t('result')+'</label><div class="irow">'+
        '<input type="text" id="'+g.id+'-sens" class="out" value="'+(ready?num(g.sens):'')+'" placeholder="--" readonly>'+
        '<button class="copy-btn" data-copy="'+g.id+'-sens" '+(ready?'':'disabled')+'>⧉</button></div>'+
        '<span class="hint err" id="'+g.id+'-range" style="display:none"></span></div>';
    const quick=isApex?APEX_QUICK:STD169;
    const resField=usePicker
      ?'<div class="fgroup"><label>'+t('finalRes')+'</label>'+ddHTML(g.id+'-res',ready?g.resW+'×'+g.resH:'',ready?'':'disabled',t('afterCalc'))+'</div>'
      :'<div class="fgroup"><label>'+t('resolution')+'</label><div class="irow">'+
        '<input type="number" id="'+g.id+'-rw" value="'+g.resW+'"><input type="number" id="'+g.id+'-rh" value="'+g.resH+'"></div>'+
        '<div class="quick">'+quick.map(([w,h])=>'<button class="qbtn '+(g.resW===w&&g.resH===h?'on':'')+'" data-res="'+g.id+':'+w+':'+h+'">'+w+'×'+h+'</button>').join('')+'</div>'+
        (isApex?'<label style="margin-top:6px">'+t('apexCatalog')+'</label>'+ddHTML(g.id+'-apexcat','','',t('apexCatalog'))+
          '<span class="hint">'+t('apexBandNote')+'</span>':'')+'</div>';
    const fovField='<div class="fgroup"><label>'+(finalFov?t('finalFov'):t('fov'))+'</label>'+
      '<input type="number" id="'+g.id+'-fov" value="'+(d.fixed?d.defaultFov:(finalFov&&!ready?'':g.fov))+'" '+
      (d.fixed||finalFov?'disabled':'')+' class="'+(finalFov?'out':'')+'">'+
      '<span class="hint">'+t('range')+': '+d.minFov+'–'+d.maxFov+'</span></div>';
    const leverLine=sync?'<div class="hint" id="'+g.id+'-lever"><b>'+t('lever')+':</b> '+leverText(g)+'</div>':'';
    card.innerHTML=
      '<div class="gcard-head"><span class="gcard-title">'+(isMain?t('source'):t('target')+' '+i)+(isMain?'<span class="badge">'+t('main')+'</span>':'')+'</span>'+
      '<div class="gcard-tools">'+
      (!isMain&&sync?'<button class="tool-btn '+(g.participates?'locked':'')+'" data-lock="'+g.id+'" title="'+(g.participates?t('lockOn'):t('lockOff'))+'">'+(g.participates?'🔒':'🔓')+'</button>':'')+
      (!isMain?'<button class="tool-btn" data-main="'+g.id+'">←</button><button class="tool-btn danger" data-del="'+g.id+'">✕</button>':'')+
      '</div></div>'+
      '<div class="fgroup"><label>'+t('selectGame')+'</label>'+ddHTML(g.id+'-game',d.name)+
      '<button class="import-btn" data-import="'+g.id+'">'+t('importConfig')+'</button></div>'+
      sensField+
      '<div class="fgroup"><label>'+t('dpi')+'</label><input type="number" id="'+g.id+'-dpi" value="'+g.dpi+'">'+
      '<div class="quick">'+[400,800,1600,3200].map(v=>'<button class="qbtn '+(g.dpi===v?'on':'')+'" data-dpi="'+g.id+':'+v+'">'+v+'</button>').join('')+'</div></div>'+
      '<div class="fgroup"><label>'+t('resMode')+'<button class="help-btn" data-help="resmode">i</button></label>'+
      ddHTML(g.id+'-mode',modeItems(g).find(m=>m.value===g.resolutionMode)?.label||t('fullscreen'))+
      '<span class="hint err" id="'+g.id+'-gerr" style="display:none"></span></div>'+
      resField+fovField+launchHTML(g,g.id)+leverLine+infoBox(g.id)+(!isMain?accBox(g,g.id):'');
    grid.appendChild(card);cards.push({g,card});
  });
  if(sync&&fovMode()==='fov_sync'&&ref&&games[0]){
    const g=ref,d=GAMES[g.key];
    const ready=refReady&&resultReady(g);
    const usePicker=g.options.length>0;
    const card=document.createElement('div');card.className='gcard reference';card.style.animationDelay='55ms';
    card.innerHTML=
      '<div class="gcard-head"><span class="gcard-title">'+t('refTitle')+'<span class="badge ref">'+t('reference')+'</span></span></div>'+
      '<div class="fgroup"><label>'+t('selectGame')+'</label><input type="text" value="'+d.name+'" readonly></div>'+
      '<div class="fgroup"><label>'+t('result')+'</label><div class="irow">'+
      '<input type="text" id="ref-sens" class="out" value="'+(ready?num(g.sens):'')+'" placeholder="--" readonly>'+
      '<button class="copy-btn" data-copy="ref-sens" '+(ready?'':'disabled')+'>⧉</button></div>'+
      '<span class="hint err" id="ref-range" style="display:none"></span></div>'+
      '<div class="fgroup"><label>'+t('dpi')+'</label><input type="number" id="ref-dpi" value="'+g.dpi+'">'+
      '<div class="quick">'+[400,800,1600,3200].map(v=>'<button class="qbtn '+(g.dpi===v?'on':'')+'" data-dpi="ref:'+v+'">'+v+'</button>').join('')+'</div></div>'+
      '<div class="fgroup"><label>'+t('resMode')+'</label>'+ddHTML('ref-mode',modeItems(g).find(m=>m.value===g.resolutionMode)?.label||t('fullscreen'))+'</div>'+
      '<div class="fgroup"><label>'+(usePicker?t('finalRes'):t('resolution'))+'</label>'+
      (usePicker?ddHTML('ref-res',ready?g.resW+'×'+g.resH:'',ready?'':'disabled',t('afterCalc'))
        :'<div class="irow"><input type="number" id="ref-rw" value="'+g.resW+'"><input type="number" id="ref-rh" value="'+g.resH+'"></div>')+'</div>'+
      '<div class="fgroup"><label>'+t('fov')+'</label><input type="number" id="ref-fov" value="'+(d.fixed?d.defaultFov:(ready?g.fov:''))+'" disabled class="'+(d.fixed?'':'out')+'"></div>'+
      launchHTML(g,'ref')+
      '<div class="hint" id="ref-lever"><b>'+t('lever')+':</b> '+leverText(g)+'</div>'+
      infoBox('ref')+accBox(g,'ref');
    const mainCard=grid.children[0];
    grid.insertBefore(card,mainCard?mainCard.nextSibling:null);
    bindRefCard(card);
  }
  cards.forEach(({g,card})=>bindCard(g,card));
  bindCopies(grid);
  $('games-scroll').scrollLeft=scroll;
  refreshReadouts();
}
function bindApexCatalog(g){
  if(g.key!=='apex'||!$(g.id+'-apexcat-dd'))return;
  dd(g.id+'-apexcat',apexCatalogItems(g),it=>{
    const[w,h]=String(it.value).split('x').map(Number);
    if(!apexFamily(w,h))return;
    g.resW=w;g.resH=h;g.quality=null;g.lever=null;
    const wi=$(g.id+'-rw'),hi=$(g.id+'-rh');
    if(wi){wi.value=w;wi.classList.remove('error');}
    if(hi){hi.value=h;hi.classList.remove('error');}
    markStale(g);refreshReadouts();scheduleSide();
  },t('apexCatalog'));
}
function bindCard(g,card){
  const isMain=games[0]===g;
  dd(g.id+'-game',Object.keys(GAMES).map(k=>({value:k,label:GAMES[k].name})),it=>{
    const d=GAMES[it.value];
    g.key=it.value;g.fov=d.defaultFov;g.resW=1920;g.resH=1080;
    g.resolutionMode=d.modes.includes('fullscreen')?'fullscreen':d.modes[0];
    g.participates=true;g.rawInput=d.rawInput;
    g.quality=null;g.options=[];g.scopeCalcs={};g.chosenScope=null;g.lever=null;
    if(isMain){g.sens=1;cloneRef();}else g.sens=null;
    invalidateAll();renderAll();
  });
  dd(g.id+'-mode',modeItems(g),it=>{
    g.resolutionMode=it.value;g.quality=null;g.options=[];g.lever=null;
    markStale(g);renderAll();
  });
  bindResDropdown(g);
  bindApexCatalog(g);
  const live=(suffix,fn)=>{
    const el=$(g.id+suffix);if(!el||el.disabled||el.readOnly)return;
    el.addEventListener('input',()=>{
      const raw=el.value.trim(),n=Number(raw.replace(',','.'));
      const ok=raw!==''&&Number.isFinite(n);
      el.classList.toggle('error',!ok);
      if(ok)fn(n);
      if(suffix==='-fov')bindApexCatalog(g);
      markStale(g);refreshReadouts();scheduleSide();
    });
  };
  live('-sens',n=>{g.sens=n;});
  live('-dpi',n=>{
    g.dpi=n;
    card.querySelectorAll('[data-dpi]').forEach(b=>b.classList.toggle('on',+b.dataset.dpi.split(':')[1]===n));
    if(!isMain&&geoReady(g)){
      convertSens(games[0],g);updateFovAcc(g);
      g.calDirty=false;g.scopeDirty=false;isStale=false;
      $('stale-banner').classList.remove('active');hasSavedConfig=false;
    }
  });
  live('-rw',n=>{g.resW=Math.round(n);g.quality=null;g.lever=null;});
  live('-rh',n=>{g.resH=Math.round(n);g.quality=null;g.lever=null;});
  live('-fov',n=>{g.fov=GAMES[g.key].fixed?GAMES[g.key].defaultFov:n;g.quality=null;g.lever=null;});
  card.querySelectorAll('[data-dpi]').forEach(b=>b.addEventListener('click',()=>{
    const[,v]=b.dataset.dpi.split(':');const el=$(g.id+'-dpi');el.value=v;el.dispatchEvent(new Event('input'));}));
  card.querySelectorAll('[data-res]').forEach(b=>b.addEventListener('click',()=>{
    const[,w,h]=b.dataset.res.split(':');
    $(g.id+'-rw').value=w;$(g.id+'-rh').value=h;
    g.resW=+w;g.resH=+h;g.quality=null;g.lever=null;
    card.querySelectorAll('[data-res]').forEach(x=>x.classList.toggle('on',x===b));
    markStale(g);refreshReadouts();scheduleSide();}));
  card.querySelector('[data-lock]')?.addEventListener('click',()=>{
    g.participates=!g.participates;g.options=[];g.quality=null;g.lever=null;invalidateAll();renderAll();});
  card.querySelector('[data-main]')?.addEventListener('click',()=>{
    if(g.issue){toast(rangeMessage(g));return;}
    games=games.filter(x=>x!==g);games.unshift(g);cloneRef();invalidateAll();renderAll();});
  card.querySelector('[data-del]')?.addEventListener('click',()=>{
    games=games.filter(x=>x!==g);invalidateAll();renderAll();});
  card.querySelector('[data-import]')?.addEventListener('click',()=>{importTarget=g.id;openImport();});
}
function bindResDropdown(g){
  if(!g.options?.length)return;
  dd(g.id+'-res',resItems(g,g.options),it=>{
    const o=g.options[it.value];if(!o)return;
    g.resW=o.w;g.resH=o.h;if(Number.isFinite(o.fov))g.fov=o.fov;
    rememberQuality(g);recalcAfterChoice(g);
  });
}
function bindRefCard(card){
  const g=ref;
  dd('ref-mode',modeItems(g),it=>{g.resolutionMode=it.value;g.quality=null;g.options=[];g.lever=null;refReady=false;markStale(g);renderAll();});
  if(g.options?.length){
    dd('ref-res',resItems(g,g.options),it=>{
      const o=g.options[it.value];if(!o)return;
      g.resW=o.w;g.resH=o.h;if(Number.isFinite(o.fov))g.fov=o.fov;
      rememberQuality(g);refReady=true;recalcAfterChoice(g);
    });
  }
  $('ref-dpi')?.addEventListener('input',e=>{
    const n=Number(e.target.value);
    if(Number.isFinite(n)&&n>0){g.dpi=n;
      if(refReady){convertSens(games[0],g);updateFovAcc(g);g.calDirty=false;g.scopeDirty=false;
        hasSavedConfig=false;refreshReadouts();scheduleSide();return;}}
    markStale(g);refreshReadouts();scheduleSide();
  });
  card.querySelectorAll('[data-dpi]').forEach(b=>b.addEventListener('click',()=>{
    const[,v]=b.dataset.dpi.split(':');const el=$('ref-dpi');el.value=v;el.dispatchEvent(new Event('input'));}));
  ['ref-rw','ref-rh'].forEach(id=>$(id)?.addEventListener('input',e=>{
    const n=Math.round(Number(e.target.value));
    if(Number.isFinite(n)&&n>0)g[id==='ref-rw'?'resW':'resH']=n;
    g.quality=null;g.lever=null;refReady=false;markStale(g);refreshReadouts();scheduleSide();}));
}
function recalcAfterChoice(g){
  if(!games[0])return;
  convertSens(games[0],g);updateFovAcc(g);
  g.dirty=false;g.calDirty=false;g.scopeDirty=false;
  hasConverted=true;isStale=false;hasSavedConfig=false;
  $('stale-banner').classList.remove('active');
  renderGames();renderAxis();renderScopes();renderExport();updateDpi();updateSaveBtn();
}
function refreshReadouts(){
  calStates().forEach(g=>{
    const p=pfx(g),isSource=g===games[0];
    const ready=isRef(g)?(refReady&&resultReady(g)):(isSource||resultReady(g));
    const geoOk=!geomError(g)&&gameReady(g.key);
    const cm=M.cm360(g.key,g.sens,g.dpi,g.fov),real=M.fovOf(g),vis=M.visibleFov(g);
    const set=(id,v)=>{const el=$(p+'-'+id);if(el)el.textContent=v;};
    const showGeo=isSource?geoOk:(geoReady(g)&&geoOk);
    set('cm',(isSource?cm>0:ready)?num(cm)+' '+tt('см','cm'):'--');
    set('inch',(isSource?cm>0:ready)?num(cm/2.54)+' '+tt('дюйм','inch'):'--');
    set('vis',showGeo?fov(vis.h):'--°');
    set('realh',showGeo?fov(real.h):'--°');
    set('realv',showGeo?fov(real.v):'--°');
    const lv=$(p+'-lever');
    if(lv)lv.innerHTML='<b>'+t('lever')+':</b> '+leverText(g);
    if(!isSource){
      const th=$(p+'-th'),tv=$(p+'-tv');
      if(th)th.remove();
      if(tv)tv.remove();
      const ta=$(p+'-ta');
      if(ta){const show=ready;ta.textContent=acc(show?g.transferAcc:null);ta.style.color=accColor(show?g.transferAcc:null);}
      const fa=$(p+'-fa');
      if(fa){const show=geoReady(g)&&fovOn()&&g.goalH!==null&&(g.participates||isRef(g)||fovMode()==='sync_view');
        fa.textContent='H: '+acc(show?g.hAcc:null);fa.style.color=accColor(show?g.hAcc:null);}
      const fa2=$(p+'-fa2');
      if(fa2){const show=geoReady(g)&&fovOn()&&g.goalV!==null;
        fa2.textContent='V: '+acc(show?g.vAcc:null);fa2.style.color=accColor(show?g.vAcc:null);}
      const sens=$(p+'-sens');
      if(sens){
        sens.classList.remove('out','range-bad');
        if(geoReady(g)&&g.issue){
          sens.value=Number.isFinite(Number(g.issue.rounded))?num(g.issue.rounded):'—';
          sens.classList.add('range-bad');
        }else{sens.value=ready?num(g.sens):'';sens.classList.add('out');}
      }
      const rng=$(p+'-range');
      if(rng){const bad=geoReady(g)&&g.issue;
        rng.textContent=bad?rangeMessage(g):'';rng.style.display=bad?'block':'none';}
      const cp=document.querySelector('[data-copy="'+p+'-sens"]');
      if(cp)cp.disabled=!ready;
      const fr=$(p+'-res-dd');
      if(fr){const inp=fr.querySelector('.dd-input');inp.value=ready?g.resW+'×'+g.resH:'';inp.disabled=!ready;}
      const fv=$(p+'-fov');
      if(fv&&fv.disabled&&!GAMES[g.key].fixed)fv.value=geoReady(g)?g.fov:'';
    }
    const gerr=$(g.id+'-gerr');
    if(gerr){const e=geomError(g);gerr.textContent=e;gerr.style.display=e?'block':'none';
      ['rw','rh'].forEach(s=>$(g.id+'-'+s)?.classList.toggle('error',!!e));}
  });
}
const gameReady=k=>true;
function scheduleSide(){
  if(sideScheduled)return;sideScheduled=true;
  requestAnimationFrame(()=>{sideScheduled=false;renderAxis();renderScopes();renderExport();updateDpi();updateSaveBtn();});
}
function bindCopies(root){
  root.querySelectorAll('[data-copy]').forEach(b=>{
    if(b._h)b.removeEventListener('click',b._h);
    b._h=()=>{const inp=$(b.dataset.copy);
      if(inp?.value&&!b.disabled){navigator.clipboard?.writeText(inp.value);toast(t('copied'));}};
    b.addEventListener('click',b._h);
  });
}

/* ═════════ ОСИ ═════════ */
function renderAxis(){
  const grid=$('axis-grid');if(!grid)return;grid.innerHTML='';
  calStates().forEach((g,i)=>{
    const d=GAMES[g.key],a=d.axis;
    const card=document.createElement('div');card.className='cal-card';card.style.animationDelay=(i*45)+'ms';
    const head='<div class="cal-head">'+roleOf(g)+'<span class="g">'+d.name+'</span></div>';
    g.axisIdeal=null;g.axisScale=null;g.axisAcc=null;
    if(!a.exists){
      card.innerHTML=head+'<div class="cal-status no">'+t('unavailable')+'</div><div class="scope-note">'+t('axisNoSetting')+'</div>';
      grid.appendChild(card);return;
    }
    if(!a.verified){
      card.innerHTML=head+'<div class="cal-status idle">'+t('notCalculated')+'</div>'+
        '<div class="scope-item"><div class="scope-setting">'+t('axisSetting')+': '+a.path+'</div>'+
        '<div class="scope-note">'+t('axisNotVerified')+'</div></div>';
      grid.appendChild(card);return;
    }
    let val='',ac=null;
    if(calReady(g)&&!geomError(g)){
      const ideal=axisIdeal(g),r=axisRounded(g,ideal);
      if(r!==null){g.axisIdeal=ideal;g.axisScale=r;g.axisAcc=valueAccuracy(ideal,r);val=num(r);ac=g.axisAcc;}
    }
    const iid=g.id+'-axis';
    card.innerHTML=head+'<div class="cal-status ok">'+t('available')+'</div>'+
      '<div class="scope-item"><div class="scope-setting">'+t('axisSetting')+': '+a.path+'</div>'+
      '<div class="scope-top"><span class="scope-name">'+t('axisValue')+'</span></div>'+
      '<div class="scope-row"><input type="text" id="'+iid+'" value="'+val+'" readonly>'+
      '<button class="copy-btn" data-copy="'+iid+'" '+(val?'':'disabled')+'>⧉</button></div>'+
      (calReady(g)&&!val?'<div class="scope-note">'+t('axisUnavailable')+'</div>':'')+
      '<div class="scope-note">'+t('range')+': '+a.min+'–'+a.max+' · '+t('step')+' '+num(a.step)+'</div>'+
      '<div class="scope-acc">'+t('syncAcc')+': <span style="color:'+accColor(ac)+'">'+acc(ac)+'</span></div></div>';
    grid.appendChild(card);
  });
  bindCopies(grid);
}

/* ═════════ ПРИЦЕЛЫ ═════════ */
function renderScopes(){
  const grid=$('scopes-grid');if(!grid)return;grid.innerHTML='';
  if(method()==='360')return;
  calStates().forEach((g,idx)=>{
    const d=GAMES[g.key];
    const card=document.createElement('div');card.className='cal-card';card.style.animationDelay=(idx*45)+'ms';
    card.innerHTML='<div class="cal-head">'+roleOf(g)+'<span class="g">'+d.name+'</span></div>';
    const note=(txt,err=false)=>{const n=document.createElement('div');n.className='scope-note'+(err?' err':'');n.textContent=txt;card.appendChild(n);};
    g.scopeCalcs={};
    if(scopeClosed(g.key)){note(t('scopeNotVerified'));grid.appendChild(card);return;}
    if(!scopeGeomOk(g)){note(t('scopeNoGeom'),true);grid.appendChild(card);return;}
    const ready=calReady(g,true)&&Number.isFinite(g.sens);
    const split=splitScopeHV(g);
    const accHTML=r=>!r?.acc
      ?'<div class="scope-acc">'+t('syncAcc')+': —</div>'
      :split
        ?'<div class="scope-acc">'+t('syncAcc')+' — H: '+acc(r.acc.h)+' · V: '+acc(r.acc.v)+'</div>'
        :'<div class="scope-acc">'+t('syncAcc')+': '+acc(r.acc.h)+'</div>';
    const meta=r=>'<div class="scope-meta"><span>'+t('scopeH')+' <b>'+fov(r.scopeH)+'</b></span>'+
      '<span>'+t('scopeV')+' <b>'+fov(r.scopeV)+'</b></span>'+
      '<span>'+t('scopeCm')+' <b>'+num(r.scopeCm)+'</b></span></div>';
    const list=scopeList(g);
    const calcs=ready?list.map(s=>g.key==='pubg'?perScopeCalc(g,s):ratioScope(g,s)).filter(Boolean):[];
    if(d.sharedScope&&calcs.length>1)note(t('scopeShared'));
    const chosen=chosenScopeId(g);
    list.forEach(s=>{
      const r=calcs.find(c=>c.scope.id===s.id),id=g.id+'-sc-'+s.id;
      if(r)g.scopeCalcs[s.id]=r;
      const setting=g.key==='cs2'?'Console → zoom_sensitivity_ratio':
        g.key==='pubg'?'Per-scope sensitivity':(s.group==='ADS'?'ADS Sensitivity Multiplier':'Scoped Sensitivity Multiplier');
      const value=r?(g.key==='pubg'?num(r.applied):num(r.zoom)):'';
      const item=document.createElement('div');
      item.className='scope-item'+(d.sharedScope&&s.id===chosen?' chosen':'');
      const chooseBtn=d.sharedScope&&r
        ?'<button class="scope-choose'+(s.id===chosen?' on':'')+'" data-choose="'+g.id+':'+s.id+'">'+(s.id===chosen?t('scopeChosen'):t('scopeChoose'))+'</button>'
        :'';
      item.innerHTML='<div class="scope-top"><span class="scope-name">'+s.name+'</span><span class="scope-mag">'+s.mag+'</span></div>'+
        '<div class="scope-setting">'+setting+'</div>'+
        '<div class="scope-row"><input type="text" id="'+id+'" value="'+value+'" readonly>'+
        '<button class="copy-btn" data-copy="'+id+'" '+(r?'':'disabled')+'>⧉</button>'+chooseBtn+'</div>'+
        (r?meta(r):'')+
        (g.key==='pubg'&&r?'<div class="scope-note">'+(r.inRange?t('scopeRounded'):t('scopeClamped'))+'</div>':'')+
        (g.key!=='pubg'&&r?.clamped?'<div class="scope-note err">'+t('scopeClamped')+'</div>':'')+accHTML(r);
      card.appendChild(item);
    });
    if(g.key==='valorant')note(t('valRoundNote'));
    grid.appendChild(card);
  });
  grid.querySelectorAll('[data-choose]').forEach(b=>b.addEventListener('click',()=>{
    const[gid,sid]=b.dataset.choose.split(':');
    const g=calStates().find(x=>x.id===gid);if(!g)return;
    g.chosenScope=sid;hasSavedConfig=false;
    renderScopes();renderExport();updateSaveBtn();
  }));
  bindCopies(grid);
}

/* ═════════ ЭКСПОРТ ═════════ */
function renderExport(){
  const grid=$('export-grid');if(!grid)return;grid.innerHTML='';
  if(!hasSavedConfig){
    grid.innerHTML='<div class="cal-card"><div class="scope-note">'+t('exportEmpty')+'</div></div>';return;
  }
  games.forEach((g,i)=>{
    const card=document.createElement('div');card.className='cal-card';card.style.animationDelay=(i*40)+'ms';
    card.innerHTML='<div class="cal-head">'+roleOf(g)+'<span class="g">'+GAMES[g.key].name+'</span></div>'+
      '<button class="btn btn-ghost btn-sm" id="'+g.id+'-export-btn">'+(g.exportOpen?t('exportHide'):t('exportShow'))+'</button>'+
      '<pre class="export-pre'+(g.exportOpen?' active':'')+'" id="'+g.id+'-export-pre"></pre>';
    grid.appendChild(card);
    $(g.id+'-export-pre').textContent=exportText(g);
    $(g.id+'-export-btn').addEventListener('click',()=>{
      g.exportOpen=!g.exportOpen;
      $(g.id+'-export-pre').classList.toggle('active',g.exportOpen);
      $(g.id+'-export-btn').textContent=g.exportOpen?t('exportHide'):t('exportShow');
    });
  });
}
function exportText(g){
  if(g.issue)return rangeMessage(g);
  const d=GAMES[g.key];
  const cfg={game:d.name,sensitivity:g.sens,dpi:g.dpi,resolution:g.resW+'x'+g.resH,
    fov:g.fov,resolutionMode:g.resolutionMode,rawInput:g.rawInput,windowsPointerSpeed:g.windowsSpeed};
  if(d.launch)cfg.launchOption=d.launch;
  if(Number.isFinite(g.axisScale))cfg.verticalSensitivity=g.axisScale;
  const calcs=g.scopeCalcs||{},ids=Object.keys(calcs);
  if(ids.length){
    if(d.sharedScope){
      const id=chosenScopeId(g),c=calcs[id]||calcs[ids[0]];
      cfg.scopeSetting={appliedTo:c.scope.name,value:g.key==='pubg'?c.applied:c.zoom};
    }else{
      cfg.scopes={};
      ids.forEach(id=>{const c=calcs[id];cfg.scopes[c.scope.name]=g.key==='pubg'?c.applied:c.zoom;});
    }
  }
  return JSON.stringify(cfg,null,2);
}
function saveToConfig(){
  if(!canSave())return;
  hasSavedConfig=true;
  if(!$('toggle-export').checked){$('toggle-export').checked=true;syncAddonBodies();}
  renderExport();updateSaveBtn();toast(t('configSaved'));
}
const canSave=()=>hasConverted&&!isStale&&!calStates().some(g=>geoReady(g)&&g.issue);
function updateSaveBtn(){const b=$('save-config-btn');if(b)b.disabled=!canSave();}

/* ═════════ СИНХРОНИЗАЦИЯ ═════════ */
function readDom(){
  games.forEach(g=>{
    const s=$(g.id+'-sens'),d=$(g.id+'-dpi'),w=$(g.id+'-rw'),h=$(g.id+'-rh'),f=$(g.id+'-fov');
    if(s&&!s.readOnly&&s.value.trim()!=='')g.sens=Number(s.value.replace(',','.'));
    if(d&&d.value.trim()!=='')g.dpi=Number(d.value);
    if(w&&!w.disabled&&w.value.trim()!=='')g.resW=Math.round(Number(w.value));
    if(h&&!h.disabled&&h.value.trim()!=='')g.resH=Math.round(Number(h.value));
    if(f&&!f.disabled&&f.value.trim()!=='')g.fov=Number(f.value);
    if(GAMES[g.key].fixed)g.fov=GAMES[g.key].defaultFov;
    if(!GAMES[g.key].modes.includes(g.resolutionMode))g.resolutionMode=GAMES[g.key].modes[0];
  });
}
function validateAll(){
  if(method()==='customMdv'&&mdvPercent()===null){$('main-mdv-percent').classList.add('error');return{msg:t('customMdvErr'),el:$('main-mdv-percent')};}
  $('main-mdv-percent').classList.remove('error');
  if(method()==='source'&&!sourceAspect(games[0]?.key))return{msg:t('sourceMethodErr')};
  if(!games.length)return{msg:t('errRes')};
  for(const g of games){
    const d=GAMES[g.key],name=d.name;
    if(g===games[0]){
      const el=$(g.id+'-sens');
      if(!Number.isFinite(g.sens)||g.sens<d.range[0]||g.sens>d.range[1]||(g.sens===0&&g.key!=='pubg'))
        return{msg:name+': '+t('errSens')+' '+d.range[0]+'–'+d.range[1],el};
    }
    const de=$(g.id+'-dpi');
    if(!Number.isFinite(g.dpi)||g.dpi<100||g.dpi>25600)return{msg:name+': '+t('errDpi'),el:de};
    const fe=$(g.id+'-fov');
    if(fe&&!fe.disabled&&(!Number.isFinite(g.fov)||g.fov<d.minFov||g.fov>d.maxFov))
      return{msg:name+': '+t('errFov')+' '+d.minFov+'–'+d.maxFov,el:fe};
    const ge=geomError(g);
    if(ge)return{msg:name+': '+ge,el:$(g.id+'-rw')};
  }
  if(fovOn()&&fovMode()==='fov_sync'){
    const v=Number($('target-hfov').value);
    if(!Number.isInteger(v)||v<60||v>135)return{msg:t('targetFov')+': 60–135',el:$('target-hfov')};
    if(ref){
      const rd=$('ref-dpi'),n=rd?Number(rd.value):ref.dpi;
      if(!(n>=100&&n<=25600))return{msg:t('refTitle')+': '+t('errDpi'),el:rd};
      ref.dpi=n;
      const rw=$('ref-rw'),rh=$('ref-rh');
      if(rw&&rh){ref.resW=Math.round(Number(rw.value));ref.resH=Math.round(Number(rh.value));}
      const ge=geomError(ref);
      if(ge)return{msg:t('refTitle')+': '+ge,el:rw};
    }
  }
  if(fovOn()&&fovMode()==='sync_view'){
    if(!syncViewSupported(games[0],true))return{msg:t('syncViewSrcErr')};
  }
  return null;
}
function convertAll(){
  readDom();
  const bad=validateAll();
  if(bad){toast(bad.msg);if(bad.el){bad.el.classList.add('error');bad.el.focus();}return;}
  document.querySelectorAll('input.error').forEach(e=>e.classList.remove('error'));
  const src=games[0],srcPx=src.resW*src.resH,sync=fovOn(),mode=fovMode(),target=Number($('target-hfov').value);
  const srcReal=M.fovOf(src);
  const plan=[];
  if(sync&&mode==='fov_sync'&&ref){
    const r=resolveTarget(ref,target,srcPx);
    if(!r){toast(t('noCandidate'));return;}
    plan.push({g:ref,r});
  }
  for(const g of games.slice(1)){
    if(sync&&g.participates){
      const r=mode==='sync_view'?resolveView(g,srcReal,srcPx):resolveTarget(g,target,srcPx);
      if(!r){toast(t('noCandidate'));return;}
      plan.push({g,r});
    }else{g.options=[];g.lever=null;}
  }
  plan.forEach(({g,r})=>{g.fov=r.fov;g.resW=r.resW;g.resH=r.resH;g.options=r.options;g.lever=r.lever;});
  const applyGoals=(g,tgt)=>{const gl=goalsFor(g,tgt,mode,srcReal);g.goalH=gl.h;g.goalV=gl.v;};
  if(ref&&plan.some(p=>p.g===ref)){
    applyGoals(ref,target);
    convertSens(src,ref);updateFovAcc(ref);refReady=true;
  }
  for(const g of games.slice(1)){
    if(sync&&g.participates)applyGoals(g,mode==='sync_view'?srcReal.h:target);
    else{g.goalH=null;g.goalV=null;}
    convertSens(src,g);updateFovAcc(g);
  }
  if(!sync){calStates().forEach(g=>{if(g!==src){g.goalH=null;g.goalV=null;g.fovAcc=null;g.hAcc=null;g.vAcc=null;}});}
  hasConverted=true;isStale=false;hasSavedConfig=false;
  calStates().forEach(g=>{g.dirty=false;g.calDirty=false;g.scopeDirty=false;});
  $('stale-banner').classList.remove('active');
  renderGames();renderAxis();renderScopes();renderExport();updateDpi();updateSaveBtn();
  document.querySelectorAll('.gcard').forEach(c=>{c.classList.remove('result-flash');void c.offsetWidth;c.classList.add('result-flash');});
  toast(calStates().some(g=>g.issue&&geoReady(g))?t('calcWarn'):t('convDone'));
}
function markStale(changed=null){
  const states=changed&&changed!==games[0]?[changed]:calStates();
  states.forEach(g=>{if(g!==games[0]){g.dirty=true;g.calDirty=true;g.scopeDirty=true;}});
  hasSavedConfig=false;
  if(!hasConverted){refreshReadouts();return;}
  isStale=true;
  $('stale-banner').textContent=t('staleMsg');
  $('stale-banner').classList.add('active');
}
function invalidateAll(){
  hasConverted=false;isStale=false;refReady=false;hasSavedConfig=false;
  $('stale-banner').classList.remove('active');
  calStates().forEach(g=>{g.dirty=true;g.calDirty=true;g.scopeDirty=true;});
}
function renderAll(){
  if(fovOn()&&fovMode()==='fov_sync'&&(!ref||ref.id!=='ref-'+games[0]?.id))cloneRef();
  if(!fovOn()||fovMode()!=='fov_sync'){ref=null;refReady=false;}
  renderGames();renderAxis();renderScopes();renderExport();
  updateDpiSelect();updateDpi();updateScopeAvailability();updateFovChip();updateMethodNotes();updateSaveBtn();
}
function updateScopeAvailability(){
  const is360=method()==='360',tg=$('toggle-scopes'),ad=$('scopes-addon');
  tg.disabled=is360;ad.classList.toggle('disabled',is360);
  ad.querySelector('.addon-desc').textContent=is360?t('scopesDisabled360'):t('scopesDesc');
  if(is360&&tg.checked){tg.checked=false;$('scopes-body').classList.remove('active');ad.classList.remove('open');}
}
function updateFovChip(){
  const c=$('fov-chip');
  c.textContent=fovOn()?t('enabled'):t('disabled');c.classList.toggle('off',!fovOn());
  $('fov-modes').classList.toggle('active',fovOn());
  $('target-row').classList.toggle('active',fovOn()&&fovMode()==='fov_sync');
  const n=$('fov-mode-note');n.textContent=fovMode()==='sync_view'?t('fovNoteView'):t('fovNoteFov');
  n.style.display=fovOn()?'block':'none';
}
function updateMethodNotes(){
  const n=$('source-method-note');if(!n)return;
  const on=method()==='source';
  n.style.display=on?'block':'none';
  if(!on)return;
  const k=games[0]?.key,a=sourceAspect(k);
  if(!a){n.textContent=t('sourceMethodErr');n.style.color='var(--error)';return;}
  n.style.color='';
  const q=a/MON;
  n.textContent=(GAMES[k]?.name||'')+' → '+(k==='cs2'?'4:3':'16:9')+' · q = '+num(q)+
    ' · '+(Math.abs(q-.75)<1e-9?'≡ MDH 75%':'≡ MDH 100%');
}

/* ═════════ DPI: ТОЛЬКО ИСТОЧНИК ═════════ */
function updateDpiSelect(){
  const sel=$('dpi-target-select');if(!sel)return;
  const src=games[0];
  sel.innerHTML=src?'<option value="'+src.id+'">'+GAMES[src.key].name+' ('+t('source')+')</option>':'';
  if(src)sel.value=src.id;
  sel.disabled=true;
}
const dpiGame=()=>games[0]||null;
function updateDpi(){
  const g=dpiGame();if(!g)return;
  if(document.activeElement!==$('current-dpi'))$('current-dpi').value=Number.isFinite(g.dpi)?g.dpi:'';
  if(document.activeElement!==$('current-sens'))$('current-sens').value=(g.issue?'':(Number.isFinite(g.sens)?num(g.sens):''));
  calcDpi();
}
function dpiReady(g){
  if(!g)return false;
  const d=GAMES[g.key];
  if(!Number.isFinite(g.dpi)||g.dpi<100||g.dpi>25600)return false;
  if(!Number.isFinite(g.sens)||g.sens<d.range[0]||g.sens>d.range[1]||(g.sens===0&&g.key!=='pubg'))return false;
  return !geomError(g);
}
function mostAccurateSens(key,ideal,dpi,fov,refCm){
  const d=GAMES[key];
  if(!Number.isFinite(ideal)||(ideal<=0&&key!=='pubg'))return ideal;
  const[min,max]=d.range,clamp=v=>Math.min(max,Math.max(min,v));
  const scaled=ideal/d.step;
  const cands=[...new Set([clamp(Math.floor(scaled)*d.step),clamp(Math.ceil(scaled)*d.step)].map(v=>Number(v.toFixed(12))))]
    .filter(v=>v>=min&&v<=max&&(v>0||key==='pubg'));
  if(!cands.length)return clamp(Math.round(scaled)*d.step);
  let best=cands[0],be=Infinity;
  cands.forEach(c=>{
    const ac=M.cm360(key,c,dpi,fov);
    const e=refCm>0?Math.abs(ac-refCm)/refCm:Math.abs(c-ideal);
    if(e<be-1e-15){best=c;be=e;}
  });
  return best;
}
let dpiTransfer=null;
function calcDpi(){
  const g=dpiGame(),out=$('dpi-result-value'),rnd=$('dpi-rounded'),a=$('dpi-accuracy'),
    df=$('dpi-cmdiff'),note=$('dpi-note'),btn=$('dpi-transfer-btn');
  out.textContent='--';out.style.color='';rnd.textContent='--';a.textContent='--';a.style.color='';df.textContent='--';
  btn.disabled=true;dpiTransfer=null;
  if(!g){note.textContent=t('dpiSourceOnly');return;}
  note.textContent=t('dpiIdle');note.className='hint';
  const raw=$('new-dpi').value.trim(),nd=Number(raw);
  if(raw===''||!Number.isFinite(nd)||nd<100||nd>25600){$('new-dpi').classList.toggle('error',raw!=='');return;}
  $('new-dpi').classList.remove('error');
  const csRaw=$('current-sens').value.trim(),cs=Number(csRaw.replace(',','.'));
  const d=GAMES[g.key];
  if(!dpiReady(g)){note.textContent=t('dpiNeedSync');return;}
  if(csRaw===''||!Number.isFinite(cs)||cs<d.range[0]||cs>d.range[1]||(cs===0&&g.key!=='pubg'))return;
  const baseCm=M.cm360(g.key,roundSens(g.key,cs),g.dpi,g.fov);
  if(!(baseCm>0))return;
  const exact=M.sensFromCm(g.key,baseCm,nd,g.fov),direct=roundSens(g.key,exact);
  const issue=rangeIssue(g.key,exact,direct);
  out.textContent=num(exact);rnd.textContent=num(direct);
  if(issue){
    out.style.color='var(--error)';a.textContent=t('rangeBad');a.style.color='var(--error)';
    note.textContent=rangeMessage({key:g.key,idealCm:baseCm,issue});note.className='hint err';
    return;
  }
  const rounded=mostAccurateSens(g.key,exact,nd,g.fov,baseCm);
  const actual=M.cm360(g.key,rounded,nd,g.fov),av=valueAccuracy(baseCm,actual);
  rnd.textContent=num(rounded);
  a.textContent=acc(av);a.style.color=accColor(av);
  df.textContent=num(actual-baseCm)+' '+tt('см','cm');
  dpiTransfer={gameId:g.id,dpi:nd,sens:rounded};
  btn.disabled=false;
}
function transferDpi(){
  const g=games.find(x=>x.id===dpiTransfer?.gameId);
  if(!g||!dpiTransfer||!dpiReady(g)||g!==games[0]){calcDpi();return;}
  const{dpi,sens}=dpiTransfer;
  $('new-dpi').value='';
  g.dpi=dpi;g.sens=sens;
  const di=$(g.id+'-dpi'),si=$(g.id+'-sens');
  if(di)di.value=dpi;if(si)si.value=num(sens);
  markStale();refreshReadouts();scheduleSide();updateDpi();toast(t('dpiTransferred'));
}

/* ═════════ ПРЕСЕТЫ ═════════ */
const store={
  get(k,f){try{const v=localStorage.getItem(k);return v===null?f:JSON.parse(v);}catch{return f;}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true;}catch{return false;}}
};
const PRESET_VERSION=7;
function capturePreset(){
  const rawInputs={},inputErrors={};
  document.querySelectorAll('#games-grid input,#axis-grid input,#scopes-grid input').forEach(inp=>{
    if(inp.id&&!inp.readOnly&&!inp.disabled&&['number','text'].includes(inp.type)&&!inp.classList.contains('dd-input')){
      rawInputs[inp.id]=inp.value;inputErrors[inp.id]=inp.classList.contains('error');
    }
  });
  return JSON.parse(JSON.stringify({
    version:PRESET_VERSION,savedAt:new Date().toISOString(),games,ref,
    flags:{hasConverted,isStale,refReady,hasSavedConfig},
    controls:{method:method(),fovMode:fovMode(),fovOn:fovOn(),target:$('target-hfov').value,mdv:$('main-mdv-percent').value,
      axis:axisOn(),scopes:$('toggle-scopes').checked,dpi:$('toggle-dpi').checked,export:$('toggle-export').checked,
      lang,theme:document.documentElement.getAttribute('data-theme')||'dark',hints:hintsOn},
    rawInputs,inputErrors,
    exportPreviews:games.map(g=>({id:g.id,open:g.exportOpen,text:$(g.id+'-export-pre')?.textContent??null})).filter(e=>e.text!==null),
    dpiState:{currentSens:$('current-sens').value,newDpi:$('new-dpi').value},
    ui:{tab:document.querySelector('.tab-btn.active')?.dataset.tab||'converter',
      scrolls:[...document.querySelectorAll('.hscroll')].map(el=>({id:el.id,left:el.scrollLeft})),
      pageX:window.scrollX,pageY:window.scrollY}
  }));
}
function savePreset(){
  const ps=store.get('aimsync-presets',[]);
  ps.push(capturePreset());
  if(!store.set('aimsync-presets',ps)){toast(t('presetNoStore'));return;}
  renderPresets();toast(t('presetSaved'));
}
function hydrateGame(raw){
  if(!raw||!Object.hasOwn(GAMES,raw.key))return null;
  const base=newGame(raw.key);
  const g={...base,...raw};
  g.id=typeof raw.id==='string'&&raw.id?raw.id:base.id;
  g.participates=raw.participates!==false;
  g.resolutionMode=GAMES[g.key].modes.includes(raw.resolutionMode)?raw.resolutionMode:GAMES[g.key].modes[0];
  g.options=[];g.quality=null;g.lever=null;g.scopeCalcs={};g.exportOpen=false;
  g.dirty=true;g.calDirty=true;g.scopeDirty=true;g.resolved=false;
  g.issue=null;g.transferAcc=null;g.fovAcc=null;g.hAcc=null;g.vAcc=null;g.goalH=null;g.goalV=null;
  g.axisIdeal=null;g.axisScale=null;g.axisAcc=null;
  if(!Number.isFinite(Number(g.dpi)))g.dpi=800;
  if(!Number.isInteger(Number(g.resW)))g.resW=1920;
  if(!Number.isInteger(Number(g.resH)))g.resH=1080;
  const d=GAMES[g.key];
  g.fov=d.fixed?d.defaultFov:Math.max(d.minFov,Math.min(d.maxFov,Number(g.fov)||d.defaultFov));
  const allowed=scopeList(g);
  g.chosenScope=raw.chosenScope&&allowed.some(s=>s.id===raw.chosenScope)?raw.chosenScope:null;
  if(geomError(g)){g.resW=1920;g.resH=1080;}
  return g;
}
function normalizePreset(p){
  if(!p||typeof p!=='object'||!Array.isArray(p.games)||!p.games.length||p.games.length>maxGames)return null;
  const list=p.games.map(hydrateGame);
  if(list.some(g=>!g))return null;
  const c=p.controls||{},radios=c.radios||{},toggles=c.toggles||{};
  const legacy=p.version!==PRESET_VERSION;
  let m=c.method||radios['main-method']||'linear100';
  if(!['360','md0','mdh75','linear100','mdv100','source','customMdv'].includes(m))m='linear100';
  const controls={
    method:m,
    fovMode:(c.fovMode||radios['fov-sync-mode'])==='sync_view'?'sync_view':'fov_sync',
    fovOn:c.fovOn!==undefined?!!c.fovOn:!!toggles['toggle-sync-fov'],
    target:String(c.target??'103'),
    mdv:String(c.mdv??'100'),
    axis:c.axis!==undefined?!!c.axis:!!toggles['toggle-axis'],
    scopes:(c.scopes!==undefined?!!c.scopes:!!toggles['toggle-scopes'])&&m!=='360',
    dpi:c.dpi!==undefined?!!c.dpi:!!toggles['toggle-dpi'],
    export:c.export!==undefined?!!c.export:!!toggles['toggle-export'],
    lang:['ru','en'].includes(c.lang)?c.lang:lang,
    theme:['dark','light'].includes(c.theme)?c.theme:(document.documentElement.getAttribute('data-theme')||'dark'),
    hints:typeof c.hints==='boolean'?c.hints:hintsOn
  };
  let reference=null;
  const rawRef=p.ref||p.reference;
  if(rawRef&&Object.hasOwn(GAMES,rawRef.key)){
    reference=hydrateGame({...rawRef,id:'ref-'+list[0].id});
    if(reference){reference.originalSourceId=list[0].id;reference.sens=null;}
  }
  if(controls.fovOn&&controls.fovMode==='fov_sync'&&!reference)
    reference={...list[0],id:'ref-'+list[0].id,originalSourceId:list[0].id,sens:null};
  return{
    migrated:legacy,games:list,ref:reference,controls,
    flags:{hasConverted:!legacy&&!!p.flags?.hasConverted,isStale:legacy?false:!!p.flags?.isStale,
      refReady:!legacy&&!!p.flags?.refReady,hasSavedConfig:!legacy&&!!p.flags?.hasSavedConfig},
    rawInputs:legacy?{}:(p.rawInputs||{}),inputErrors:legacy?{}:(p.inputErrors||{}),
    exportPreviews:legacy?[]:(p.exportPreviews||[]),
    dpiState:legacy?null:(p.dpiState||null),ui:legacy?null:(p.ui||null)
  };
}
function loadPreset(raw){
  const p=normalizePreset(raw);
  if(!p){toast(t('presetBad'));return;}
  const c=p.controls;
  games=p.games;ref=p.ref;
  hasConverted=p.flags.hasConverted;isStale=p.flags.isStale;
  refReady=p.flags.refReady;hasSavedConfig=p.flags.hasSavedConfig;
  const mr=document.querySelector('input[name="main-method"][value="'+c.method+'"]');if(mr)mr.checked=true;
  const fr=document.querySelector('input[name="fov-sync-mode"][value="'+c.fovMode+'"]');if(fr)fr.checked=true;
  $('toggle-sync-fov').checked=c.fovOn;$('target-hfov').value=c.target;
  $('main-mdv-percent').value=c.mdv;
  $('toggle-axis').checked=c.axis;$('toggle-scopes').checked=c.scopes;
  $('toggle-dpi').checked=c.dpi;$('toggle-export').checked=c.export;
  $('custom-mdv-row').style.display=c.method==='customMdv'?'flex':'none';
  lang=c.lang;store.set('aimsync-lang',lang);
  document.querySelectorAll('.lang-btn').forEach(b=>b.classList.toggle('active',b.dataset.lang===lang));
  applyTheme(c.theme);
  hintsOn=c.hints;store.set('aimsync-hints',hintsOn);
  document.body.classList.toggle('hints-off',!hintsOn);$('hints-toggle').classList.toggle('on',hintsOn);
  syncAddonBodies();applyLang();
  if(hasConverted){
    games.slice(1).forEach(g=>{
      if(Number.isFinite(Number(g.idealSens))){
        g.issue=rangeIssue(g.key,g.idealSens,roundSens(g.key,g.idealSens));
        if(g.issue){g.transferAcc=null;hasSavedConfig=false;}
        else{g.dirty=false;g.calDirty=false;g.scopeDirty=false;}
      }
    });
    if(games[0]){games[0].dirty=false;games[0].calDirty=false;games[0].scopeDirty=false;}
    if(ref){ref.dirty=false;ref.calDirty=false;ref.scopeDirty=false;}
  }
  Object.entries(p.rawInputs).forEach(([id,v])=>{
    const inp=$(id);
    if(inp&&!inp.readOnly&&!inp.disabled&&typeof v==='string')inp.value=v;
  });
  Object.entries(p.inputErrors).forEach(([id,err])=>{const inp=$(id);if(inp)inp.classList.toggle('error',!!err);});
  $('stale-banner').classList.toggle('active',isStale);$('stale-banner').textContent=t('staleMsg');
  if(p.dpiState){
    $('current-sens').value=p.dpiState.currentSens??'';
    $('new-dpi').value=p.dpiState.newDpi??'';
  }
  refreshReadouts();renderAxis();renderScopes();renderExport();updateDpi();updateSaveBtn();
  p.exportPreviews.forEach(e=>{
    const g=games.find(x=>x.id===e.id);if(!g)return;
    g.exportOpen=!!e.open;
    const pre=$(g.id+'-export-pre'),btn=$(g.id+'-export-btn');
    if(pre&&!hasSavedConfig){pre.textContent=e.text;pre.classList.toggle('active',g.exportOpen);}
    if(btn)btn.textContent=g.exportOpen?t('exportHide'):t('exportShow');
  });
  const tab=document.querySelector('.tab-btn[data-tab="'+(p.ui?.tab||'converter')+'"]');if(tab)tab.click();
  (p.ui?.scrolls||[]).forEach(s=>{const el=$(s.id);if(el)el.scrollLeft=Number(s.left)||0;});
  window.scrollTo(Number(p.ui?.pageX)||0,Number(p.ui?.pageY)||0);
  renderPresets();
  toast(p.migrated?t('presetMigrated'):(hasConverted?t('presetLoaded'):t('presetNeedSync')));
}
function renderPresets(){
  const list=$('presets-list'),ps=store.get('aimsync-presets',[]);list.innerHTML='';
  ps.forEach((p,i)=>{
    const w=document.createElement('div');w.className='preset-chip';
    const b=document.createElement('button');b.className='preset-btn';
    b.textContent=Array.isArray(p.games)?p.games.map(g=>GAMES[g.key]?.name||'?').join(' → '):t('presetBad');
    b.addEventListener('click',()=>loadPreset(p));
    const x=document.createElement('button');x.className='preset-btn preset-del';x.textContent='✕';
    x.addEventListener('click',e=>{e.stopPropagation();ps.splice(i,1);store.set('aimsync-presets',ps);renderPresets();toast(t('presetDeleted'));});
    w.append(b,x);list.appendChild(w);
  });
}

/* ═════════ ИМПОРТ ═════════ */
function openImport(){
  $('import-modal').classList.add('active');
  $('import-textarea').value='';$('import-file').value='';
  $('import-preview').classList.remove('active');$('import-apply').style.display='none';parsedImport=null;
}
function parseImport(){
  const text=$('import-textarea').value,p={sens:null,dpi:null,fov:null,resW:null,resH:null,mode:null};
  for(const line of text.split('\n')){
    const l=line.trim().toLowerCase();
    if(p.sens===null&&l.includes('sens')&&!l.includes('zoom')&&!l.includes('y_scale')&&!l.includes('vertical')){const m=l.match(/[\d.]+/);if(m)p.sens=parseFloat(m[0]);}
    if(p.dpi===null&&l.includes('dpi')){const m=l.match(/\d+/);if(m)p.dpi=parseInt(m[0]);}
    if(p.fov===null&&l.includes('fov')){const m=l.match(/[\d.]+/);if(m)p.fov=parseFloat(m[0]);}
    if(p.resW===null){const m=l.match(/(\d{3,5})\s*[x×]\s*(\d{3,5})/);if(m){p.resW=+m[1];p.resH=+m[2];}}
    if(p.mode===null){
      if(l.includes('black')||l.includes('полос'))p.mode='black_bars';
      else if(l.includes('stretch')||l.includes('gpu'))p.mode='gpu_scaling';
      else if(l.includes('fullscreen')||l.includes('полноэкран'))p.mode='fullscreen';}
  }
  parsedImport=p;
  const has=Object.values(p).some(v=>v!==null),prev=$('import-preview');
  prev.innerHTML=has?'<div><b>'+t('importPreview')+'</b></div>'+
    (p.sens!==null?'<div>'+t('sensitivity')+': <b>'+p.sens+'</b></div>':'')+
    (p.dpi?'<div>DPI: <b>'+p.dpi+'</b></div>':'')+(p.fov?'<div>FOV: <b>'+p.fov+'</b></div>':'')+
    (p.resW?'<div>'+t('resolution')+': <b>'+p.resW+'×'+p.resH+'</b></div>':'')+
    (p.mode?'<div>'+t('resMode')+': <b>'+p.mode+'</b></div>':''):t('importFailed');
  prev.classList.add('active');$('import-apply').style.display=has?'inline-flex':'none';
}
function applyImport(){
  const g=games.find(x=>x.id===importTarget);if(!g||!parsedImport)return;
  const p=parsedImport,d=GAMES[g.key];
  if(p.sens!==null)g.sens=p.sens;
  if(p.dpi)g.dpi=p.dpi;
  if(p.fov&&!d.fixed)g.fov=Math.max(d.minFov,Math.min(d.maxFov,p.fov));
  if(p.resW){g.resW=p.resW;g.resH=p.resH;}
  if(p.mode&&d.modes.includes(p.mode))g.resolutionMode=p.mode;
  g.quality=null;g.options=[];g.lever=null;
  $('import-modal').classList.remove('active');invalidateAll();renderAll();
}

/* ═════════ КОНФИГИ ═════════ */
const CONFIGS=[
  {nick:'s1mple',cat:'pro',game:'cs2',sens:3.09,dpi:400,fov:90,resW:1280,resH:960,mode:'fullscreen'},
  {nick:'ZywOo',cat:'pro',game:'cs2',sens:2,dpi:400,fov:90,resW:1280,resH:960,mode:'fullscreen'},
  {nick:'m0NESY',cat:'pro',game:'cs2',sens:2.3,dpi:400,fov:90,resW:1280,resH:960,mode:'fullscreen'},
  {nick:'NiKo',cat:'pro',game:'cs2',sens:1.38,dpi:400,fov:90,resW:1920,resH:1080,mode:'fullscreen'},
  {nick:'donk',cat:'pro',game:'cs2',sens:1.5,dpi:800,fov:90,resW:1280,resH:960,mode:'fullscreen'},
  {nick:'TenZ',cat:'pro',game:'valorant',sens:.315,dpi:800,fov:103,resW:1920,resH:1080,mode:'fullscreen'},
  {nick:'yay',cat:'pro',game:'valorant',sens:.27,dpi:800,fov:103,resW:1920,resH:1080,mode:'fullscreen'},
  {nick:'Demon1',cat:'pro',game:'valorant',sens:.2,dpi:800,fov:103,resW:1920,resH:1080,mode:'fullscreen'},
  {nick:'aspas',cat:'pro',game:'valorant',sens:.4,dpi:800,fov:103,resW:1920,resH:1080,mode:'fullscreen'},
  {nick:'TGLTN',cat:'pro',game:'pubg',sens:45,dpi:800,fov:90,resW:1920,resH:1080,mode:'fullscreen'},
  {nick:'ImperialHal',cat:'pro',game:'apex',sens:1.6,dpi:800,fov:110,resW:1920,resH:1080,mode:'fullscreen'},
  {nick:'Reps',cat:'pro',game:'apex',sens:1.3,dpi:800,fov:104,resW:1728,resH:1080,mode:'fullscreen'},
  {nick:'chocoTaco',cat:'streamer',game:'pubg',sens:40,dpi:800,fov:90,resW:1920,resH:1080,mode:'fullscreen'},
  {nick:'shroud',cat:'streamer',game:'cs2',sens:2.2,dpi:450,fov:90,resW:1920,resH:1080,mode:'fullscreen'},
  {nick:'aceu',cat:'streamer',game:'apex',sens:1,dpi:800,fov:110,resW:1920,resH:1080,mode:'fullscreen'},
  {nick:'iiTzTimothy',cat:'streamer',game:'apex',sens:1.4,dpi:800,fov:110,resW:1440,resH:1080,mode:'fullscreen'},
  {nick:'Welyn',cat:'blogger',game:'rust',sens:.5,dpi:800,fov:90,resW:1920,resH:1080,mode:'fullscreen'},
  {nick:'Frost',cat:'blogger',game:'rust',sens:.35,dpi:800,fov:85,resW:1920,resH:1080,mode:'fullscreen'},
  {nick:'AimLab Coach',cat:'blogger',game:'valorant',sens:.35,dpi:800,fov:103,resW:1920,resH:1080,mode:'fullscreen'},
  {nick:'community_01',cat:'user',game:'cs2',sens:1.6,dpi:800,fov:90,resW:1920,resH:1080,mode:'fullscreen'},
  {nick:'community_02',cat:'user',game:'pubg',sens:50,dpi:800,fov:103,resW:1728,resH:1080,mode:'fullscreen'},
  {nick:'community_03',cat:'user',game:'apex',sens:1.8,dpi:800,fov:104,resW:1600,resH:1024,mode:'fullscreen'},
  {nick:'community_04',cat:'user',game:'rust',sens:.42,dpi:1600,fov:90,resW:1920,resH:1080,mode:'fullscreen'}
];
let cfgCat='all';
function renderCfgCats(){
  const cats=[['all',t('catAll')],['pro',t('catPro')],['streamer',t('catStreamer')],['blogger',t('catBlogger')],['user',t('catUser')]];
  $('cfg-cats').innerHTML=cats.map(c=>'<button class="chip-btn'+(cfgCat===c[0]?' on':'')+'" data-cat="'+c[0]+'">'+c[1]+'</button>').join('');
  $('cfg-cats').querySelectorAll('[data-cat]').forEach(b=>b.addEventListener('click',()=>{cfgCat=b.dataset.cat;renderCfgCats();renderConfigs();}));
}
function renderConfigs(){
  const q=$('cfg-search').value.trim().toLowerCase(),gf=$('cfg-game-filter').value,sort=$('cfg-sort').value;
  let arr=CONFIGS.filter(c=>(cfgCat==='all'||c.cat===cfgCat)&&(!q||c.nick.toLowerCase().includes(q))&&(gf==='all'||c.game===gf));
  arr.sort((a,b)=>sort==='game'?a.game.localeCompare(b.game)||a.nick.localeCompare(b.nick)
    :sort==='sens'?b.sens*b.dpi-a.sens*a.dpi:a.nick.localeCompare(b.nick));
  const grid=$('cfg-grid');grid.innerHTML='';
  if(!arr.length){grid.innerHTML='<div class="cfg-note">'+t('cfgEmpty')+'</div>';return;}
  const label={pro:t('catPro'),streamer:t('catStreamer'),blogger:t('catBlogger'),user:t('catUser')};
  arr.forEach((c,i)=>{
    const card=document.createElement('div');card.className='cfg-card';card.style.animationDelay=(i*30)+'ms';
    card.innerHTML='<div class="cfg-nick">'+c.nick+'<span class="cfg-tag '+c.cat+'">'+label[c.cat]+'</span></div>'+
      '<div class="cfg-game">'+GAMES[c.game].name+'</div>'+
      '<div class="cfg-stats"><span>Sens <b>'+c.sens+'</b></span><span>DPI <b>'+c.dpi+'</b></span>'+
      '<span>FOV <b>'+c.fov+'</b></span><span>eDPI <b>'+Math.round(c.sens*c.dpi)+'</b></span>'+
      '<span style="grid-column:1/-1">'+c.resW+'×'+c.resH+' · '+t('fullscreen')+'</span></div>'+
      '<div class="cfg-note">'+t('cfgNote')+'</div>'+
      '<button class="btn btn-ghost" style="justify-content:center">'+t('cfgLoad')+'</button>';
    card.querySelector('button').addEventListener('click',()=>{
      const g=games[0];if(!g)return;
      const d=GAMES[c.game];
      Object.assign(g,{key:c.game,sens:c.sens,dpi:c.dpi,fov:d.fixed?d.defaultFov:c.fov,resW:c.resW,resH:c.resH,
        resolutionMode:d.modes.includes(c.mode)?c.mode:d.modes[0],
        rawInput:d.rawInput,quality:null,options:[],scopeCalcs:{},chosenScope:null,lever:null,goalH:null,goalV:null});
      if(geomError(g)){g.resW=1920;g.resH=1080;}
      cloneRef();invalidateAll();renderAll();
      document.querySelector('.tab-btn[data-tab="converter"]').click();toast(t('cfgLoaded'));
    });
    grid.appendChild(card);
  });
}

/* ═════════ ДОКУМЕНТАЦИЯ ═════════ */
const HELP_MAP={
  methods:['methods','methods'],monitor:['interface','aspect'],fovsync:['fovsync','fov'],
  resmode:['games','resolution'],axis:['axis','axis'],scopes:['scopes','scopes'],
  dpi:['dpi','dpi'],export:['presets','ingame'],accuracy:['accuracy','accuracy'],games:['games','games']
};
function docs(){
  const RU={guide:[
['start','Быстрый старт',`<ol><li>В карточке <b>Источник</b> выбери игру и впиши её реальные настройки.</li>
<li>Добавь цели кнопкой <b>+ Добавить игру</b>.</li><li>Выбери <b>метод переноса</b> — он один на весь сайт.</li>
<li>При необходимости включи <b>Синхронизацию FOV</b>.</li><li>Нажми <b>Синхронизировать</b> или Enter.</li></ol>
<div class="callout ok"><b>Важно.</b> Пока расчёт не выполнен, поля результатов пустые. После любой правки результат помечается устаревшим. Одна игра тоже считается.</div>`],
['interface','Интерфейс и подсказки',`<p>Значок <code>i</code> открывает выбор <b>Руководство</b> или <b>Теория</b> и ведёт сразу к нужному разделу. <b>Enter</b> — синхронизировать, <b>Del</b> — сбросить.</p>
<p>Информационный блок карточки показывает пять величин: см/360, дюймы/360, Видимый FOV, Real H-FOV и Real V-FOV. Все числа выводятся полными цифрами.</p>`],
['methods','Метод переноса',`<table><tr><th>Метод</th><th>Что совпадает</th></tr>
<tr><td>360° Distance</td><td>Физическая дистанция оборота; прицелы закрыты.</td></tr>
<tr><td>MD 0%</td><td>Скорость в центре экрана.</td></tr>
<tr><td>MDH 75%</td><td>75% ширины 16:9 — граница кадра 4:3.</td></tr>
<tr><td>MDH 100%</td><td>Край экрана 16:9.</td></tr>
<tr><td>MDV 100%</td><td>Вертикаль на 100% высоты.</td></tr>
<tr><td>Метод источника</td><td>CS2 → 4:3 (75%), Valorant и PUBG → 16:9 (100%).</td></tr>
<tr><td>Пользовательский MDV</td><td>Любая вертикальная точка 0–500%.</td></tr></table>`],
['fovsync','FOV Sync · чем достигается цель',`<p>Строка <b>«Чем достигается цель»</b> в карточке говорит, что именно меняет синхронизация:</p>
<ul><li><b>CS2</b> — разрешением: ползунок фиксирован, поэтому обзор подгоняется аспектом. Даётся список из <b>семи классов по три качества</b>, включая «Выше 8K», со строкой <b>★ Рекомендуемое</b>.</li>
<li><b>PUBG, Apex, Rust</b> — только ползунком FOV. Твоё разрешение остаётся нетронутым.</li>
<li><b>Valorant</b> — FOV всегда 103. Если цель 103, геометрия уже совпадает; список разрешений содержит только 16:9, рекомендуемое — ближайшее к источнику (обычно 1920×1080).</li>
<li><b>Black Bars</b> — разрешение не подменяется никогда.</li></ul>
<p>Выбор любого варианта из списка сразу пересчитывает чувствительность, оси, прицелы и все точности. Выбор запоминается, пока не изменились метод, цель или геометрия источника.</p>`],
['syncview','FOV источника',`<p>Берётся фактический обзор источника, и под него подгоняются оба угла целей. Игры с рычагами (CS2, PUBG, Apex, Valorant Stretched) меняют геометрию; игры без рычагов остаются пассивными и честно показывают свою точность — прогон не прерывается.</p>`],
['axis','Синхронизация осей',`<ul><li><b>CS2</b> — <code>sensitivity_y_scale</code>, 0.1–2, шаг 0.000001.</li>
<li><b>PUBG</b> — Vertical Sensitivity, 0–2, шаг 0.01; при 16:10 игра применяет собственную коррекцию.</li>
<li><b>Valorant и Apex</b> — отдельной настройки нет.</li>
<li><b>Rust</b> — настройка есть, расчёт не выполняется.</li></ul>
<p>При стандартном 16:9 множитель равен 1.</p>`],
['scopes','Синхронизация прицелов',`<p>Для каждого прицела показаны его <b>H-FOV, V-FOV и см/360</b>. У CS2 и Valorant несколько прицелов делят одну настройку — кнопка <b>Выбрать</b> помечает, под какой прицел считать; это значение попадает в экспорт.</p>
<ul><li><b>CS2</b> — <code>zoom_sensitivity_ratio</code>, шаг 0.0000001, диапазон 0.01–3.</li>
<li><b>Valorant</b> — две группы: ADS и Scoped, шаг 0.001, диапазон 0.01–10.</li>
<li><b>PUBG</b> — отдельная целая чувствительность на прицел, включая 15×.</li>
<li><b>Apex и Rust</b> — множители не проверены, расчёт закрыт.</li></ul>`],
['dpi','Калькулятор DPI',`<p>Работает <b>только для источника</b>: правки целей могли бы сломать перенос. Сохраняет см/360 при смене DPI, текущую чувствительность можно править вручную. Кнопка <b>Перенести в источник</b> активна только пока результат соответствует текущему состоянию карточки.</p>`],
['presets','Пресеты, импорт и экспорт',`<p>Пресет хранит игры, опорное состояние, метод, сырые значения полей, ошибки, состояние DPI, раскрытые конфиги, вкладку и прокрутку. Старые форматы обновляются автоматически.</p>
<p><b>Сохранить в конфиг</b> доступно после синхронизации, если нет устаревших результатов и значений вне диапазона.</p>`],
['configs','Конфиги',`<p>Фильтр по категории, игре и нику; загрузка в источник одной кнопкой.</p>`],
['accuracy','Точность',`<p><b>Точность переноса чувствительности</b> — одно число: сравнение идеального см/360 с тем, что игра примет после округления.</p>
<p><b>Точность синхронизации FOV</b> — пара <code>H:</code> и <code>V:</code>: насколько реальные углы цели совпали с целью синхронизации.</p>
<p>Если сенса вне диапазона игры, поле краснеет, копирование и сохранение блокируются, а в предупреждении указан допустимый целочисленный DPI.</p>`],
['games','Игры и режимы',`<ul><li><b>Полноэкранный</b> — геометрия по разрешению.</li>
<li><b>Чёрные полосы</b> — геометрия монитора, разрешение не подменяется и не может быть шире монитора.</li>
<li><b>Stretched</b> — Valorant, 1.45 … 16:9; доступен вручную и в режиме «FOV источника».</li>
<li><b>PUBG</b> — только точные 16:9 или 16:10.</li>
<li><b>Apex</b> — полноэкранный режим, разрешения по проверенным правилам.</li>
<li><b>Rust</b> — работает только ползунок FOV.</li></ul>`],
['apex','Apex · проверенные разрешения',`<p>Все размеры ставятся в <b>полноэкранном режиме</b>, картинка растягивается по горизонтали, <b>см/360 не меняется</b>. Чтобы разрешения работали корректно, введите в параметр запуска:</p>
<div class="formula">+mat_letterbox_aspect_min 1.0</div>
<h4>Три правила</h4>
<ul><li><b>Высота 1080, ширина 1440…1920</b> с шагом 1.</li>
<li><b>Лестница 4:3</b>: <code>w = 4k, h = 3k</code>, k от 360 down до 288 — от 1440×1080 до 1152×864.</li>
<li><b>Список самой игры</b> — 14 размеров.</li></ul>
<p>Каталог генерируется из правил, а введённое вручную значение проверяется ими же. Выше 1920×1080 у Apex размеров нет.</p>`],
['faq','Частые вопросы',`<h4>Почему разрешение не меняется?</h4><p>Смотри строку «Чем достигается цель»: у большинства игр рычаг — ползунок FOV, разрешение остаётся твоим.</p>
<h4>Почему значение красное?</h4><p>Оно вне диапазона игры; в предупреждении указан допустимый целочисленный DPI.</p>
<h4>Почему прицелы закрыты при 360°?</h4><p>У метода нет угловой модели.</p>`]
],theory:[
['sens','Чувствительность и движок',`<table><tr><th>Игра</th><th>Модель</th></tr>
<tr><td>CS2 / Apex</td><td>yaw 0.022°</td></tr><tr><td>Valorant</td><td>yaw 0.07°</td></tr>
<tr><td>PUBG</td><td>экспонента: +50 делит дистанцию на 10</td></tr>
<tr><td>Rust</td><td>обратно пропорциональна sens · DPI · FOV</td></tr></table>`],
['cm360','см/360',`<div class="formula">см/360 = 914.4 / (S · DPI · yaw)
PUBG:  K · b^(25 − S) / (DPI · F/103)
Rust:  609600 / (S · DPI · FOV)</div>
<p>В формулу Apex ни разрешение, ни FOV не входят — они меняют только обзор.</p>`],
['dpi','DPI и eDPI',`<p>Смена DPI вдвое требует деления чувствительности вдвое. Калькулятор сравнивает оба соседних значения на сетке игры по фактическому см/360.</p>`],
['fov','Внутриигровой FOV против Real H/V',`<div class="formula">H = 2·atan( tan(V/2) · aspect )
V = 2·atan( tan(H/2) / aspect )</div>
<p>CS2 хранит горизонталь при 4:3, Valorant — при 16:9, Rust — точную вертикаль, Apex переводит ползунок через <code>cl_fovScale</code>.</p>
<p><b>Видимый FOV</b> — угол самой картинки. В чёрных полосах он считается по разрешению картинки, тогда как Real H-FOV использует геометрию монитора.</p>`],
['aspect','Соотношение сторон',`<p>Монитор зафиксирован как 16:9; все якоря методов определены относительно него.</p>`],
['resolution','Разрешение: сжатие и растяжение',`<p>CS2 при FOV 90: 1920×1080 даёт H ≈ 106.26°, 1280×960 — ровно 90°. Apex при FOV 90: 1920×1080 даёт H ≈ 105.54°, 1440×1080 — ровно 89.25°.</p>`],
['engines','Зависимость от движка',`<table><tr><th>Игра</th><th>Рычаг обзора</th></tr>
<tr><td>CS2 Fullscreen</td><td>аспект разрешения</td></tr><tr><td>CS2 Black Bars</td><td>нет</td></tr>
<tr><td>Valorant Stretched</td><td>аспект разрешения</td></tr><tr><td>Valorant Fullscreen</td><td>нет — H всегда 103°</td></tr>
<tr><td>PUBG</td><td>ползунок FOV; аспект меняет вертикаль</td></tr>
<tr><td>Apex</td><td>ползунок задаёт вертикаль, аспект — горизонталь</td></tr>
<tr><td>Rust</td><td>ползунок FOV</td></tr></table>`],
['blackbars','Чёрные полосы',`<p>Полосы убирают обзор: геометрия переноса считается по монитору, разрешение не подменяется и не может быть шире монитора.</p>`],
['stretched','Valorant Stretched',`<div class="formula">H = min(103, 2·atan(0.75·aspect))</div>
<p>Аспект 1.45 … 16:9, вертикаль фиксирована от 103° при 16:9.</p>`],
['apex','Apex · модель разрешения',`<div class="formula">cl_fovScale = 1 + (FOV − 70) · 0.01375
baseH43     = 70 · cl_fovScale
V           = vFromH(baseH43, 4/3)
H           = hFromV(V, aspect)</div>
<p>Ползунок задаёт вертикаль, аспект — горизонталь. В FOV Sync меняется только ползунок, разрешение остаётся твоим.</p>`],
['methods','Математика методов',`<div class="formula">θ(q) = atan( q · tan(FOV/2) )
ratio = θ_source(q) / θ_target(q)
см/360_цели = см/360_источника · ratio</div>
<p>MDV переводится в горизонтальный якорь умножением на 9/16.</p>`],
['generation','Генерация разрешений',`<div class="formula">tan(V_проекции/2) = 0.75   (CS2 и Valorant)
a* = tan(H_цель/2) / 0.75</div>
<p>Каждый из семи классов пикселей делится на три равные зоны. В каждой перебираются целые высоты и ближайшие целые ширины вокруг <code>a*·h</code>; выбирается пара с минимальной ошибкой реального H-FOV. Генератор работает только для CS2, где разрешение — единственный рычаг.</p>`],
['ingame','Встроенные методы игр',`<p>Каждая игра по-своему пересчитывает чувствительность при смене FOV: CS2 через zoom ratio, Valorant через группы ADS/Scoped, PUBG через отдельные значения, Rust — FOV прямо в формуле.</p>`],
['scopes','Геометрия прицелов',`<div class="formula">CS2:      native = baseH43 / 90
Valorant: native = hFov / 103
zoom = (1 / ratio) / native</div>`],
['axis','Вертикальная ось',`<div class="formula">geometry: factor = θ(H_эталон_16:9, q) / θ(H_факт, q)
PUBG:     factor = желаемое / нативное</div>
<p>Если геометрия не зависит от разрешения, эталон и факт совпадают, и множитель равен 1.</p>`],
['vertical','Почему вертикаль нельзя задать по прицелам',`<p>Одна настройка на игру; у разных прицелов разные углы, значит и требуемая компенсация разная.</p>`],
['accuracy','Как считается точность',`<div class="formula">точность = 100 − |факт − идеал| / идеал · 100</div>`],
['games','Особенности игр',`<h4>CS2</h4><p>Фиксированные 90° при 4:3, одна настройка прицелов, ось с шагом 0.000001.</p>
<h4>Valorant</h4><p>Фиксированные 103°, вертикальной настройки нет, две группы множителей.</p>
<h4>PUBG</h4><p>Ползунок — точная горизонталь 80–103, целая чувствительность, семь прицелов.</p>
<h4>Apex</h4><p>Ползунок 70–110, разрешения по правилам, вертикальной настройки нет, прицелы не проверены.</p>
<h4>Rust</h4><p>Вертикальный ползунок 70–90; ось и прицелы не проверены.</p>`],
['glossary','Словарь',`<table><tr><td><b>Якорь q</b></td><td>Точка экрана, где скорость совпадает</td></tr>
<tr><td><b>Опорное состояние</b></td><td>Независимая копия источника в синхронизированной геометрии</td></tr>
<tr><td><b>Видимый FOV</b></td><td>Угол самой картинки на экране</td></tr></table>`]
]};
  const EN={guide:[
['start','Quick start',`<ol><li>Set your current game in the <b>Source</b> card.</li><li>Add targets.</li>
<li>Pick one <b>transfer method</b>.</li><li>Optionally enable <b>FOV sync</b>.</li><li>Press <b>Synchronize</b>.</li></ol>
<div class="callout ok"><b>Note.</b> Results stay empty until you synchronize; edits mark them stale. A single game is calculated too.</div>`],
['interface','Interface and hints',`<p>The <code>i</code> icon opens the matching <b>Guide</b> or <b>Theory</b> section. <b>Enter</b> synchronizes, <b>Del</b> resets. The info block shows five values with full digits.</p>`],
['methods','Transfer methods',`<table><tr><th>Method</th><th>What matches</th></tr>
<tr><td>360° Distance</td><td>Physical turn distance</td></tr><tr><td>MD 0%</td><td>Screen center</td></tr>
<tr><td>MDH 75%</td><td>75% of 16:9 width</td></tr><tr><td>MDH 100%</td><td>Screen edge</td></tr>
<tr><td>MDV 100%</td><td>Vertical axis</td></tr><tr><td>Source method</td><td>Source game's native format</td></tr>
<tr><td>Custom MDV</td><td>Any vertical anchor 0–500%</td></tr></table>`],
['fovsync','FOV Sync · what moves the view',`<p>The <b>“How the target is reached”</b> line states exactly what changes: CS2 moves resolution (seven classes × three qualities), PUBG/Apex/Rust move only the FOV slider, Valorant already matches 103° and offers a 16:9 resolution list with the source-nearest recommended.</p>`],
['syncview','Source FOV',`<p>Matches both angles to your source's actual view. Games without a lever stay passive and report honest accuracy instead of aborting the run.</p>`],
['axis','Axis sync',`<p>CS2 and PUBG are calculated. Valorant and Apex have no such setting. Rust has the setting but is not calculated.</p>`],
['scopes','Scope sync',`<p>Each scope shows H-FOV, V-FOV and cm/360. Where scopes share a setting, <b>Choose</b> marks which one goes into the export. Apex and Rust stay closed.</p>`],
['dpi','DPI calculator',`<p>Source only: editing targets could break the transfer. Keeps cm/360; <b>Transfer to source</b> is enabled only while the preview matches the card.</p>`],
['presets','Presets, import and export',`<p>Presets store the full state and migrate older formats. <b>Save to config</b> unlocks the export block.</p>`],
['configs','Configs',`<p>Filter by category, game and nickname; load into the source card.</p>`],
['accuracy','Accuracy',`<p><b>Sensitivity transfer accuracy</b> is a single number. <b>FOV sync accuracy</b> is the H and V pair. Full digits everywhere.</p>`],
['games','Games and modes',`<p>Fullscreen uses render geometry; Black Bars keep monitor geometry; Stretched is Valorant's 1.45 … 16:9; PUBG accepts exact 16:9/16:10; Apex uses verified rules; Rust is FOV-only.</p>`],
['apex','Apex · verified resolutions',`<p>All sizes are set in <b>Fullscreen</b>. The image stretches horizontally and <b>cm/360 does not change</b>. Enter this launch option:</p>
<div class="formula">+mat_letterbox_aspect_min 1.0</div>
<ul><li>Height 1080, width 1440…1920, step 1.</li>
<li>4:3 ladder: w = 4k, h = 3k, k from 360 down to 288.</li>
<li>The game's own 14 sizes.</li></ul>`],
['faq','FAQ',`<h4>Resolution not changing?</h4><p>Read the “How the target is reached” line.</p>`]
],theory:[
['sens','Sensitivity and engines',`<table><tr><th>Game</th><th>Model</th></tr>
<tr><td>CS2 / Apex</td><td>yaw 0.022</td></tr><tr><td>Valorant</td><td>yaw 0.07</td></tr>
<tr><td>PUBG</td><td>exponential</td></tr><tr><td>Rust</td><td>inverse in sens · DPI · FOV</td></tr></table>`],
['cm360','cm/360',`<div class="formula">cm/360 = 914.4 / (S · DPI · yaw)</div>`],
['dpi','DPI and eDPI',`<p>The calculator compares both neighbouring grid values by actual cm/360.</p>`],
['fov','In-game FOV vs Real H/V',`<div class="formula">H = 2·atan( tan(V/2) · aspect )
V = 2·atan( tan(H/2) / aspect )</div>`],
['aspect','Aspect ratio',`<p>The monitor is fixed at 16:9.</p>`],
['resolution','Compression and stretching',`<p>Apex at FOV 90: 1920×1080 gives H ≈ 105.54°, 1440×1080 gives exactly 89.25°.</p>`],
['engines','Engine dependence',`<p>Every game has its own set of levers; the table in the Guide lists them.</p>`],
['blackbars','Black Bars',`<p>Bars remove view; resolution is never replaced.</p>`],
['stretched','Valorant Stretched',`<div class="formula">H = min(103, 2·atan(0.75·aspect))</div>`],
['apex','Apex · resolution model',`<div class="formula">cl_fovScale = 1 + (FOV − 70) · 0.01375
baseH43     = 70 · cl_fovScale
V           = vFromH(baseH43, 4/3)
H           = hFromV(V, aspect)</div>`],
['methods','Method mathematics',`<div class="formula">θ(q) = atan( q · tan(FOV/2) )
ratio = θ_source(q) / θ_target(q)</div>`],
['generation','Resolution generation',`<div class="formula">a* = tan(H_target/2) / 0.75</div>
<p>Only CS2 uses the generator: resolution is its sole lever.</p>`],
['ingame','Built-in game methods',`<p>Each game rescales sensitivity its own way when FOV changes.</p>`],
['scopes','Scope geometry',`<div class="formula">zoom = (1 / ratio) / native</div>`],
['axis','Vertical axis',`<div class="formula">geometry: factor = θ(H_ref_16:9, q) / θ(H_actual, q)</div>`],
['vertical','Why vertical is not per-scope',`<p>One vertical setting per game.</p>`],
['accuracy','Accuracy formula',`<div class="formula">accuracy = 100 − |actual − ideal| / ideal · 100</div>`],
['games','Game specifics',`<h4>Apex</h4><p>Slider 70–110, verified resolution rules, no vertical setting, scopes unverified.</p>
<h4>Rust</h4><p>Vertical slider 70–90; axis and scopes unverified.</p>`],
['glossary','Glossary',`<table><tr><td><b>Anchor q</b></td><td>Screen fraction where speed matches</td></tr></table>`]
]};
  return lang==='en'?EN:RU;
}
function renderDocs(){
  const d=docs();
  [['guide',d.guide],['theory',d.theory]].forEach(([key,secs])=>{
    $(key+'-doc').innerHTML='<h2>'+(key==='guide'?t('tabGuide'):t('tabTheory'))+'</h2>'+
      secs.map(s=>'<section id="'+key+'-'+s[0]+'"><h3>'+s[1]+'</h3>'+s[2]+'</section>').join('');
    $(key+'-toc').innerHTML='<h4>'+t('tocTitle')+'</h4>'+
      secs.map(s=>'<a href="#'+key+'-'+s[0]+'" data-anchor="'+key+'-'+s[0]+'">'+s[1]+'</a>').join('');
    $(key+'-toc').querySelectorAll('a').forEach(a=>a.addEventListener('click',e=>{
      e.preventDefault();const el=$(a.dataset.anchor);
      if(el)window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY-76,behavior:'smooth'});
    }));
  });
}
function gotoDoc(kind,anchor){
  document.querySelector('.tab-btn[data-tab="'+kind+'"]').click();
  requestAnimationFrame(()=>{
    const el=$(kind+'-'+anchor)||$(kind+'-games');
    if(el)window.scrollTo({top:el.getBoundingClientRect().top+window.scrollY-76,behavior:'smooth'});
  });
}
let helpAnchor=null;
function openHelp(btn){
  const map=HELP_MAP[btn.dataset.help];if(!map)return;
  helpAnchor=map;
  const pop=$('help-pop'),r=btn.getBoundingClientRect();
  $('help-pop-title').textContent=t('helpTitle');
  pop.classList.add('active');
  const w=pop.offsetWidth,h=pop.offsetHeight;
  pop.style.left=Math.max(8,Math.min(window.innerWidth-w-8,r.left-10))+'px';
  pop.style.top=(r.bottom+h+12>window.innerHeight?r.top-h-8:r.bottom+8)+'px';
}
function closeHelp(){const p=$('help-pop');if(p)p.classList.remove('active');helpAnchor=null;}

/* ═════════ ОБЩЕЕ ═════════ */
function applyLang(){
  document.querySelectorAll('[data-i18n]').forEach(el=>{el.innerHTML=t(el.dataset.i18n);});
  $('cfg-search').placeholder=t('cfgSearch');
  $('cfg-game-filter').innerHTML='<option value="all">'+t('cfgAllGames')+'</option>'+
    Object.keys(GAMES).map(k=>'<option value="'+k+'">'+GAMES[k].name+'</option>').join('');
  $('cfg-sort').innerHTML='<option value="name">'+t('cfgSortName')+'</option><option value="game">'+t('cfgSortGame')+'</option><option value="sens">'+t('cfgSortSens')+'</option>';
  $('hints-state').textContent=hintsOn?t('on'):t('off');
  renderDocs();renderCfgCats();renderConfigs();renderPresets();renderAll();
}
function applyTheme(th){
  document.documentElement.setAttribute('data-theme',th);
  $('theme-toggle').textContent=th==='dark'?'🌙':'☀️';
  store.set('aimsync-theme',th);
}
function toast(msg){
  if(!hintsOn)return;
  $('toast-text').textContent=msg;$('toast').classList.add('show');
  clearTimeout(toast._t);toast._t=setTimeout(()=>$('toast').classList.remove('show'),4600);
}
function syncAddonBodies(){
  [['toggle-axis','axis-body','axis-addon'],['toggle-scopes','scopes-body','scopes-addon'],
   ['toggle-dpi','dpi-body','dpi-addon'],['toggle-export','export-body','export-addon']]
  .forEach(([tg,body,ad])=>{
    const on=$(tg).checked;
    $(body).classList.toggle('active',on);$(ad).classList.toggle('open',on);
  });
}
function resetAll(){
  games=[];ref=null;invalidateAll();
  $('m-mdh100').checked=true;$('fm-fov').checked=true;
  $('toggle-sync-fov').checked=false;$('target-hfov').value=103;$('main-mdv-percent').value=100;
  $('toggle-axis').checked=false;$('toggle-scopes').checked=false;
  $('toggle-dpi').checked=false;$('toggle-export').checked=false;
  $('custom-mdv-row').style.display='none';$('new-dpi').value='';
  document.querySelectorAll('input.error').forEach(e=>e.classList.remove('error'));
  syncAddonBodies();
  games.push(newGame('cs2'));games.push(newGame('valorant'));
  cloneRef();renderAll();toast(t('resetDone'));
}

/* ═════════ ИНИЦИАЛИЗАЦИЯ ═════════ */
document.addEventListener('DOMContentLoaded',()=>{
  apexCatalog();
  lang=store.get('aimsync-lang','ru');
  hintsOn=store.get('aimsync-hints',true);
  document.body.classList.toggle('hints-off',!hintsOn);
  $('hints-toggle').classList.toggle('on',hintsOn);
  document.querySelectorAll('.lang-btn').forEach(b=>{
    b.classList.toggle('active',b.dataset.lang===lang);
    b.addEventListener('click',()=>{
      lang=b.dataset.lang;store.set('aimsync-lang',lang);
      document.querySelectorAll('.lang-btn').forEach(x=>x.classList.toggle('active',x===b));
      applyLang();
    });
  });
  applyTheme(store.get('aimsync-theme','dark'));
  $('theme-toggle').addEventListener('click',()=>applyTheme(document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark'));
  $('hints-toggle').addEventListener('click',()=>{
    hintsOn=!hintsOn;store.set('aimsync-hints',hintsOn);
    document.body.classList.toggle('hints-off',!hintsOn);
    $('hints-toggle').classList.toggle('on',hintsOn);
    $('hints-state').textContent=hintsOn?t('on'):t('off');
    closeHelp();
  });
  document.querySelectorAll('.tab-btn').forEach(b=>b.addEventListener('click',()=>{
    document.querySelectorAll('.tab-btn').forEach(x=>x.classList.toggle('active',x===b));
    document.querySelectorAll('.tab-content').forEach(c=>c.classList.toggle('active',c.id==='tab-'+b.dataset.tab));
    window.scrollTo({top:0});closeHelp();
  }));
  document.addEventListener('click',e=>{
    const hb=e.target.closest('.help-btn');
    if(hb){e.stopPropagation();openHelp(hb);return;}
    if(!e.target.closest('.help-pop'))closeHelp();
  });
  $('help-go-guide').addEventListener('click',()=>{if(helpAnchor)gotoDoc('guide',helpAnchor[0]);closeHelp();});
  $('help-go-theory').addEventListener('click',()=>{if(helpAnchor)gotoDoc('theory',helpAnchor[1]);closeHelp();});

  document.querySelectorAll('input[name="main-method"]').forEach(r=>r.addEventListener('change',()=>{
    $('custom-mdv-row').style.display=method()==='customMdv'?'flex':'none';
    updateScopeAvailability();updateMethodNotes();
    refReady=false;hasSavedConfig=false;
    calStates().forEach(g=>{g.options=[];g.quality=null;g.calDirty=true;g.scopeDirty=true;g.lever=null;});
    markStale();renderAll();
  }));
  $('main-mdv-percent').addEventListener('input',()=>{
    if(method()!=='customMdv')return;
    refReady=false;hasSavedConfig=false;
    calStates().forEach(g=>{g.options=[];g.quality=null;g.lever=null;});
    markStale();refreshReadouts();scheduleSide();
  });
  $('toggle-sync-fov').addEventListener('change',()=>{
    invalidateAll();cloneRef();
    games.forEach(g=>{g.options=[];g.quality=null;g.lever=null;});
    renderAll();
  });
  document.querySelectorAll('input[name="fov-sync-mode"]').forEach(r=>r.addEventListener('change',()=>{
    invalidateAll();
    if(fovMode()==='fov_sync')cloneRef();else ref=null;
    games.forEach(g=>{g.options=[];g.quality=null;g.lever=null;});
    renderAll();
  }));
  $('target-hfov').addEventListener('input',()=>{
    const v=Number($('target-hfov').value);
    $('target-hfov').classList.toggle('error',!(Number.isInteger(v)&&v>=60&&v<=135));
    refReady=false;hasSavedConfig=false;
    calStates().forEach(g=>{g.options=[];g.quality=null;g.lever=null;});
    markStale();refreshReadouts();scheduleSide();
  });
  ['toggle-axis','toggle-scopes','toggle-dpi','toggle-export'].forEach(id=>$(id).addEventListener('change',()=>{
    syncAddonBodies();renderAxis();renderScopes();renderExport();updateDpi();
    if(id==='toggle-axis'){hasSavedConfig=false;updateSaveBtn();}
  }));
  $('dpi-target-select').addEventListener('change',updateDpi);
  $('new-dpi').addEventListener('input',calcDpi);
  $('current-sens').addEventListener('input',calcDpi);
  $('dpi-transfer-btn').addEventListener('click',transferDpi);
  $('add-game-btn').addEventListener('click',()=>{
    if(games.length>=maxGames)return;
    const used=games.map(g=>g.key);
    games.push(newGame(Object.keys(GAMES).find(k=>!used.includes(k))||'cs2'));
    invalidateAll();renderAll();
  });
  $('convert-btn').addEventListener('click',convertAll);
  $('save-config-btn').addEventListener('click',saveToConfig);
  $('reset-btn').addEventListener('click',resetAll);
  $('save-preset-btn').addEventListener('click',savePreset);
  document.addEventListener('keydown',e=>{
    const typing=e.target.closest('input,textarea,select,[contenteditable]');
    const modalOpen=$('import-modal').classList.contains('active');
    if(e.key==='Escape'&&modalOpen){$('import-modal').classList.remove('active');return;}
    if(e.key==='Delete'&&!typing&&!modalOpen){e.preventDefault();resetAll();return;}
    if(e.key!=='Enter'||e.repeat||e.isComposing||e.ctrlKey||e.altKey||e.metaKey||e.shiftKey)return;
    if(!$('tab-converter').classList.contains('active'))return;
    if(modalOpen)return;
    if(document.querySelector('.dd-list.active')||$('help-pop').classList.contains('active'))return;
    if(e.target.closest('button,select,textarea,a'))return;
    if(e.target.tagName==='INPUT'&&e.target.type!=='number')return;
    e.preventDefault();convertAll();
  });
  $('import-close').addEventListener('click',()=>$('import-modal').classList.remove('active'));
  $('import-cancel').addEventListener('click',()=>$('import-modal').classList.remove('active'));
  $('import-parse').addEventListener('click',parseImport);
  $('import-apply').addEventListener('click',applyImport);
  $('import-modal').addEventListener('click',e=>{if(e.target===$('import-modal'))$('import-modal').classList.remove('active');});
  $('import-file').addEventListener('change',e=>{
    const f=e.target.files[0];if(!f)return;
    const r=new FileReader();r.onload=ev=>$('import-textarea').value=ev.target.result;r.readAsText(f);
  });
  $('toast-close').addEventListener('click',()=>$('toast').classList.remove('show'));
  $('cfg-search').addEventListener('input',renderConfigs);
  $('cfg-game-filter').addEventListener('change',renderConfigs);
  $('cfg-sort').addEventListener('change',renderConfigs);
  document.querySelectorAll('[data-soon]').forEach(b=>b.addEventListener('click',()=>toast(t('soon'))));
  let syncing=false;
  document.addEventListener('scroll',e=>{
    if(!e.target.classList?.contains('hscroll')||syncing)return;
    syncing=true;
    document.querySelectorAll('.hscroll').forEach(o=>{if(o!==e.target)o.scrollLeft=e.target.scrollLeft;});
    requestAnimationFrame(()=>syncing=false);
  },true);
  games.push(newGame('cs2'));games.push(newGame('valorant'));
  cloneRef();applyLang();syncAddonBodies();
});