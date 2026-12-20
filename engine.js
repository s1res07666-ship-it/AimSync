/* engine.js */
'use strict';

/* ═════════ ПЕРЕВОДЫ ═════════ */
const T={
ru:{
skipLink:"К основному действию",
tabConverter:"Конвертер",tabGuide:"Руководство",tabTheory:"Теория",tabConfigs:"Конфиги",hints:"Подсказки",on:"вкл",off:"выкл",
kicker:"НАСТРОЙКИ ИГРОВОГО ПРИЦЕЛИВАНИЯ",pageTitle:"Конвертер чувствительности",
pageSubtitle:"Переноси настройки между играми с учётом FOV, разрешения и DPI. Все числа выводятся полными цифрами.",
savePreset:"Сохранить пресет",generalSettings:"Общие настройки",generalNote:"Применяются к текущему переносу",
transferMethod:"Метод переноса чувствительности",methodSource:"Метод источника",methodCustom:"Пользовательский MDV",
customMdvPercent:"MDV, % (0–500)",customMdvHint:"Более 100% — точка за пределами экрана.",
monitorType:"Тип монитора",monitorNote:"В этой версии поддерживается только 16:9.",
fovSyncTitle:"Синхронизация FOV",targetFov:"Целевой H-FOV",targetVfov:"V-FOV",enabled:"Включена",disabled:"Выключена",fovSourceMode:"FOV источника",
fovNoteFov:"Замочки у полей решают, что подбирает сайт. Допуск 1°.",
fovNoteView:"Цель — фактический обзор источника. Замочки работают так же.",
gamesTitle:"Игры и настройки",gamesSub:"Источник, REFERENCE и целевые игры",addGame:"Добавить игру",
addonsTitle:"Дополнительные настройки",addonsSub:"Открой нужный раздел",
axisTitle:"Синхронизация осей",axisDesc:"Вертикальная чувствительность · метод основного переноса",
scopesTitle:"Синхронизация прицелов",scopesDesc:"ADS и прицелы · метод основного переноса",
scopesDisabled360:"Недоступно при 360° Distance",
dpiTitle:"Калькулятор DPI",dpiDesc:"Пересчёт при смене DPI · только источник",
dpiSourceOnly:"Калькулятор работает только с источником:",
currentDpi:"Текущий DPI",currentSens:"Текущая чувствительность",newDpi:"Новый DPI",
newSensExact:"Новая чувствительность (точная)",rounded:"Округлённая",accuracy:"Точность",cmDiff:"Разница см/360",
dpiTransfer:"Перенести в источник",dpiIdle:"Введи новый DPI — пересчёт идёт от см/360 источника.",
dpiNeedSource:"У источника должны быть заполнены чувствительность, DPI, FOV и корректное разрешение.",
dpiTransferred:"Значение перенесено в источник",
exportTitle:"Экспорт конфигурации",exportDesc:"Готовые конфиги после сохранения",
exportEmpty:"Нажми «Синхронизировать», затем «Сохранить в конфиг».",exportShow:"Показать конфиг",exportHide:"Скрыть конфиг",
readyTitle:"Всё готово к синхронизации",readySub:"Результаты появятся в каждой карточке после расчёта.",
sync:"Синхронизировать",saveToConfig:"Сохранить в конфиг",enterHint:"Enter — синхронизировать",delHint:"Del — сбросить",reset:"Сбросить настройки",
source:"Источник",target:"Цель",main:"МЕЙН",reference:"REFERENCE",refTitle:"Источник FOV Sync",
selectGame:"Игра",sensitivity:"Чувствительность",result:"Результат чувствительности",dpi:"DPI мыши",
resMode:"Тип отображения",resolution:"Разрешение",finalRes:"Итоговое разрешение",fov:"Внутриигровой FOV",finalFov:"Итоговый FOV",
bb:"Чёрные полосы",fullscreen:"Полноэкранный режим",stretched:"Stretched",
cm360:"см/360°",inch360:"дюймы/360°",visibleFov:"Видимый FOV",realH:"Real H-FOV",realV:"Real V-FOV",
sensAcc:"Точность переноса чувствительности",fovSyncAcc:"Точность синхронизации FOV",
axisAcc:"Точность синхронизации множителя",syncAcc:"Точность синхронизации",
paramAuto:"АВТО",paramManual:"ВРУЧНУЮ",paramFixed:"ФИКС",
lockAuto:"Сайт подбирает этот параметр",lockManual:"Параметр вводится вручную",
fovFixed:"В этой игре FOV фиксирован",resNoGeom:"Разрешение не влияет на обзор в этом режиме",
reachNote:"Достигнут максимум игры. Разрешение не расширяет обзор.",
apexLaunchNote:"Чтобы разрешения работали корректно, введите в параметр запуска:",
apexResErr:"Apex: разрешение вне проверенных правил.",
importConfig:"Импорт конфига ↗",importHint:"Вставь строки конфига или выбери файл. Комментарии и лишние строки игнорируются.",
cancel:"Отмена",parse:"Распознать",apply:"Применить",importPreview:"Распознанные значения:",
importFailed:"Не удалось распознать значения.",importClamped:"FOV приведён к диапазону игры.",
importResBad:"Разрешение не проходит правила игры — будет заменено на 1920×1080.",
importSensBad:"Чувствительность вне диапазона игры — проверь поле после применения.",
importDpiBad:"DPI вне диапазона 100–25600 — значение не применено.",
importIgnored:"Пропущено строк:",
copied:"Скопировано",copyLabel:"Копировать значение",convDone:"Синхронизация завершена",configSaved:"Конфиг сохранён",
presetSaved:"Пресет сохранён",presetLoaded:"Пресет загружен",presetDeleted:"Пресет удалён",resetDone:"Настройки сброшены",
presetBad:"Не удалось загрузить пресет: неподдерживаемый формат.",presetNeedSync:"Параметры загружены. Нажми «Синхронизировать».",
presetNoStore:"Не удалось сохранить пресет: хранилище недоступно.",
presetRevalidated:"Пресет загружен, часть значений пересчитана под текущие диапазоны игр.",
staleMsg:"⚠ Результат устарел. Нажми «Синхронизировать», чтобы пересчитать.",
staleCards:"Устарело:",staleBadge:"УСТАРЕЛО",
rangeBad:"Чувствительность вне допустимого диапазона игры",rangeSupported:"Допустимый диапазон",rangeExact:"Расчётное значение (до округления)",
rangeUp:"Увеличьте DPI цели.",rangeDown:"Уменьшите DPI цели.",rangeCheck:"Проверьте исходные настройки.",
rangeDpi:"Допустимый целочисленный DPI при текущей геометрии: ",rangeNoDpi:"В диапазоне 100–25600 подходящего DPI нет.",
errSens:"чувствительность должна быть в диапазоне",errDpi:"DPI должен быть 100–25600",errFov:"FOV вне диапазона игры",
errRes:"разрешение должно быть целыми числами больше нуля",
errEmpty:"поле не может быть пустым",errNumber:"введите число",
pubgResErr:"PUBG: только точные 16:9 или 16:10.",bbResErr:"Black Bars: разрешение не может быть шире монитора 16:9.",
valStretchErr:"Stretched: 1.45 ≤ ширина/высота ≤ 16:9.",valFullErr:"Полноэкранный Valorant: только разрешения 16:9.",
customMdvErr:"Введите MDV от 0 до 500%.",sourceMethodErr:"Метод источника доступен для CS2, Valorant и PUBG.",
noCandidate:"Не найдено допустимое разрешение для подбора геометрии.",
transferFailed:"Перенос невозможен: проверьте метод и геометрию игр.",
axisNoSetting:"В игре нет отдельной настройки вертикали",axisSetting:"Настройка",axisValue:"Верт. чувствительность",
axisUnavailable:"Для этих настроек расчёт недоступен.",axisNotVerified:"Настройка в игре есть, расчёт для этой игры не выполняется.",
scopeNotVerified:"Расчёт прицелов для этой игры пока не проверен.",scopeNoGeom:"Расчёт прицелов для этой геометрии недоступен.",
scopeShared:"Одна настройка на всю группу. Выбери прицел, под который считать — остальные значения станут справочными.",
scopeGroupNote:"Независимая настройка. Выбор внутри группы не влияет на другие группы.",
scopeRounded:"Округлено до шага игры.",scopeClamped:"Идеал вне диапазона — показана ближайшая граница.",
valRoundNote:"Округление до 0.001 по шагу меню.",
scopeChosen:"Применён",scopeChoose:"Выбрать",
available:"Доступна",unavailable:"Недоступна",notCalculated:"Не рассчитывается",
lockOn:"Участвует в FOV Sync",lockOff:"Не участвует в FOV Sync",afterCalc:"После расчёта",
footerTag:"Конвертер игровых настроек",
cfgKicker:"БАЗА НАСТРОЕК СООБЩЕСТВА",cfgTitle:"Конфиги игроков",cfgSub:"Публичные настройки. «Загрузить в источник» переносит только DPI, разрешение, FOV и чувствительность.",
cfgSearch:"Поиск по нику...",cfgAllGames:"Все игры",cfgSortName:"По нику А–Я",cfgSortGame:"По игре",cfgSortSens:"По чувствительности",
cfgLoad:"Загрузить в источник",cfgLoaded:"Конфиг загружен в источник",cfgEmpty:"Ничего не найдено",
cfgEmptyHint:"В базе сейчас только skinpi — по одному конфигу на CS2 и PUBG.",
cfgNote:"Значения из открытых источников, могут меняться.",
cfgAdvancedShow:"Расширенные",cfgAdvancedHide:"Скрыть расширенные",cfgKing:"KING",cfgPinned:"Закреплён первым",
cfgAspect:"Формат",cfgLoadedOnly:"Перенесены DPI, разрешение, FOV и чувствительность",
catAll:"Все",catPro:"Про игроки",catStreamer:"Стримеры",catBlogger:"Блогеры",catUser:"Пользователи",
helpTitle:"Открыть раздел справки",tocTitle:"Содержание",
tierLow:"Низкое качество",tierMid:"Среднее качество",tierHigh:"Высокое качество",recommended:"★ Рекомендуемое",
bandFhd:"До FHD",band2k:"До 2K",bandQhd:"До QHD+/WQHD+",band4k:"До 4K",band5k:"До 5K",band8k:"До 8K",bandAbove:"Выше 8K",
range:"Диапазон",calcWarn:"Расчёт выполнен, но есть значения вне диапазона игры."
},
en:{
skipLink:"Skip to main action",
tabConverter:"Converter",tabGuide:"Guide",tabTheory:"Theory",tabConfigs:"Configs",hints:"Hints",on:"on",off:"off",
kicker:"GAMING AIM SETTINGS",pageTitle:"Sensitivity Converter",
pageSubtitle:"Transfer settings between games with FOV, resolution and DPI awareness. All numbers are shown with full digits.",
savePreset:"Save preset",generalSettings:"General settings",generalNote:"Applied to the current transfer",
transferMethod:"Sensitivity transfer method",methodSource:"Source method",methodCustom:"Custom MDV",
customMdvPercent:"MDV, % (0–500)",customMdvHint:"Above 100% matches a point beyond the screen.",
monitorType:"Monitor type",monitorNote:"Only 16:9 is supported in this version.",
fovSyncTitle:"FOV synchronization",targetFov:"Target H-FOV",targetVfov:"V-FOV",enabled:"Enabled",disabled:"Disabled",fovSourceMode:"Source FOV",
fovNoteFov:"The field locks decide what the site solves. Tolerance 1°.",
fovNoteView:"The goal is the source's actual view. The locks work the same way.",
gamesTitle:"Games & settings",gamesSub:"Source, REFERENCE and target games",addGame:"Add game",
addonsTitle:"Additional settings",addonsSub:"Open the section you need",
axisTitle:"Axis sync",axisDesc:"Vertical sensitivity · main transfer method",
scopesTitle:"Scope sync",scopesDesc:"ADS and scopes · main transfer method",
scopesDisabled360:"Unavailable with 360° Distance",
dpiTitle:"DPI calculator",dpiDesc:"Recalculate when changing DPI · source only",
dpiSourceOnly:"The calculator works with the source only:",
currentDpi:"Current DPI",currentSens:"Current sensitivity",newDpi:"New DPI",
newSensExact:"New sensitivity (exact)",rounded:"Rounded",accuracy:"Accuracy",cmDiff:"cm/360 difference",
dpiTransfer:"Transfer to source",dpiIdle:"Enter a new DPI — the calculation starts from the source's cm/360.",
dpiNeedSource:"The source needs sensitivity, DPI, FOV and a valid resolution.",
dpiTransferred:"Value transferred to the source",
exportTitle:"Export configuration",exportDesc:"Ready configs after saving",
exportEmpty:"Press “Synchronize”, then “Save to config”.",exportShow:"Show config",exportHide:"Hide config",
readyTitle:"Ready to synchronize",readySub:"Results will appear in each card after calculation.",
sync:"Synchronize",saveToConfig:"Save to config",enterHint:"Enter — synchronize",delHint:"Del — reset",reset:"Reset settings",
source:"Source",target:"Target",main:"MAIN",reference:"REFERENCE",refTitle:"FOV Sync source",
selectGame:"Game",sensitivity:"Sensitivity",result:"Sensitivity result",dpi:"Mouse DPI",
resMode:"Display mode",resolution:"Resolution",finalRes:"Final resolution",fov:"In-game FOV",finalFov:"Final FOV",
bb:"Black Bars",fullscreen:"Fullscreen",stretched:"Stretched",
cm360:"cm/360°",inch360:"inch/360°",visibleFov:"Visible FOV",realH:"Real H-FOV",realV:"Real V-FOV",
sensAcc:"Sensitivity transfer accuracy",fovSyncAcc:"FOV sync accuracy",
axisAcc:"Multiplier sync accuracy",syncAcc:"Sync accuracy",
paramAuto:"AUTO",paramManual:"MANUAL",paramFixed:"FIXED",
lockAuto:"The site chooses this parameter",lockManual:"The parameter is entered manually",
fovFixed:"This game's FOV is fixed",resNoGeom:"Resolution does not affect the view in this mode",
reachNote:"Game maximum reached. Resolution does not widen the view.",
apexLaunchNote:"For resolutions to work correctly, enter this launch option:",
apexResErr:"Apex: resolution is outside the verified rules.",
importConfig:"Import config ↗",importHint:"Paste config lines or pick a file. Comments and unrelated lines are ignored.",
cancel:"Cancel",parse:"Parse",apply:"Apply",importPreview:"Recognized values:",
importFailed:"Could not recognize any values.",importClamped:"FOV clamped to the game's range.",
importResBad:"Resolution fails the game's rules — it will be replaced with 1920×1080.",
importSensBad:"Sensitivity is outside the game's range — check the field after applying.",
importDpiBad:"DPI is outside 100–25600 — the value was not applied.",
importIgnored:"Lines skipped:",
copied:"Copied",copyLabel:"Copy value",convDone:"Synchronization complete",configSaved:"Config saved",
presetSaved:"Preset saved",presetLoaded:"Preset loaded",presetDeleted:"Preset deleted",resetDone:"Settings reset",
presetBad:"Could not load preset: unsupported format.",presetNeedSync:"Settings loaded. Click “Synchronize”.",
presetNoStore:"Could not save preset: storage unavailable.",
presetRevalidated:"Preset loaded; some values were re-checked against the current game ranges.",
staleMsg:"⚠ Result is stale. Click “Synchronize” to recalculate.",
staleCards:"Stale:",staleBadge:"STALE",
rangeBad:"Sensitivity is outside the game's supported range",rangeSupported:"Supported range",rangeExact:"Calculated value (before rounding)",
rangeUp:"Increase target DPI.",rangeDown:"Decrease target DPI.",rangeCheck:"Check the input settings.",
rangeDpi:"Supported integer DPI for this geometry: ",rangeNoDpi:"No suitable DPI exists in 100–25600.",
errSens:"sensitivity must be within range",errDpi:"DPI must be 100–25600",errFov:"FOV outside the game's range",
errRes:"resolution must be positive integers",
errEmpty:"field cannot be empty",errNumber:"enter a number",
pubgResErr:"PUBG: exact 16:9 or 16:10 only.",bbResErr:"Black Bars: resolution cannot be wider than a 16:9 monitor.",
valStretchErr:"Stretched: 1.45 ≤ width/height ≤ 16:9.",valFullErr:"Valorant fullscreen: 16:9 resolutions only.",
customMdvErr:"Enter MDV between 0 and 500%.",sourceMethodErr:"Source method is available for CS2, Valorant and PUBG.",
noCandidate:"No valid resolution candidate found for geometry matching.",
transferFailed:"Transfer is not possible: check the method and the games' geometry.",
axisNoSetting:"This game has no separate vertical setting",axisSetting:"Setting",axisValue:"Vertical sensitivity",
axisUnavailable:"Calculation unavailable for these settings.",axisNotVerified:"The setting exists in game; calculation is not performed for this game.",
scopeNotVerified:"Scope calculation for this game is not verified yet.",scopeNoGeom:"Scope calculation unavailable for this geometry.",
scopeShared:"One setting for the whole group. Choose the optic to solve for — the rest become reference values.",
scopeGroupNote:"Independent setting. A choice inside this group does not affect other groups.",
scopeRounded:"Rounded to the game's step.",scopeClamped:"Ideal outside range — nearest limit shown.",
valRoundNote:"Rounded to the 0.001 menu step.",
scopeChosen:"Applied",scopeChoose:"Choose",
available:"Available",unavailable:"Unavailable",notCalculated:"Not calculated",
lockOn:"Participates in FOV Sync",lockOff:"Excluded from FOV Sync",afterCalc:"After calculation",
footerTag:"Game settings converter",
cfgKicker:"COMMUNITY SETTINGS LIBRARY",cfgTitle:"Player configs",cfgSub:"Public settings. “Load into source” transfers DPI, resolution, FOV and sensitivity only.",
cfgSearch:"Search by nickname...",cfgAllGames:"All games",cfgSortName:"Nickname A–Z",cfgSortGame:"By game",cfgSortSens:"By sensitivity",
cfgLoad:"Load into source",cfgLoaded:"Config loaded into source",cfgEmpty:"Nothing found",
cfgEmptyHint:"The library currently holds only skinpi — one config for CS2 and one for PUBG.",
cfgNote:"Values from public sources; may change over time.",
cfgAdvancedShow:"Advanced",cfgAdvancedHide:"Hide advanced",cfgKing:"KING",cfgPinned:"Pinned first",
cfgAspect:"Aspect",cfgLoadedOnly:"DPI, resolution, FOV and sensitivity transferred",
catAll:"All",catPro:"Pro players",catStreamer:"Streamers",catBlogger:"Bloggers",catUser:"Users",
helpTitle:"Open help section",tocTitle:"Contents",
tierLow:"Low quality",tierMid:"Medium quality",tierHigh:"High quality",recommended:"★ Recommended",
bandFhd:"Up to FHD",band2k:"Up to 2K",bandQhd:"Up to QHD+/WQHD+",band4k:"Up to 4K",band5k:"Up to 5K",band8k:"Up to 8K",bandAbove:"Above 8K",
range:"Range",calcWarn:"Calculated, but some values are outside the game's range."
}};
let lang='ru';
const t=k=>(T[lang][k]??T.ru[k]??k);
const tt=(ru,en)=>lang==='en'?en:ru;

/* ═════════ ИГРЫ ═════════ */
const MON=16/9, FOV_TOL=1.0, QUALITY_TOL=0.05;
const GAMES={
  cs2:{name:"CS2",minFov:90,maxFov:90,defaultFov:90,fixed:true,fovStep:1,fovDec:0,
    dec:6,step:.000001,range:[.0001,100],
    resAffects:true,rule:'any',modes:['black_bars','fullscreen'],
    axis:{exists:true,verified:true,path:"Console → sensitivity_y_scale",min:.1,max:2,step:.000001,dec:6},
    scopes:[
      {id:"aug_sg553",name:"AUG / SG 553",mag:"1×",baseH43:45},
      {id:"awp",name:"AWP",mag:"1×",baseH43:40},
      {id:"awp_zoom",name:"AWP — 2nd zoom",mag:"2×",baseH43:10},
      {id:"g3_ssg_scar",name:"G3SG1 / SSG 08 / SCAR-20",mag:"1×",baseH43:40},
      {id:"g3_ssg_scar_zoom",name:"G3SG1 / SSG 08 / SCAR-20 — 2nd zoom",mag:"2×",baseH43:15}]},
  valorant:{name:"Valorant",minFov:103,maxFov:103,defaultFov:103,fixed:true,fovStep:1,fovDec:0,
    dec:3,step:.001,range:[.01,10],
    resAffects:true,rule:'valorant',modes:['black_bars','fullscreen','gpu_scaling'],
    axis:{exists:false},scopes:null},
  pubg:{name:"PUBG",minFov:80,maxFov:103,defaultFov:90,fixed:false,fovStep:1,fovDec:0,
    dec:0,step:1,range:[0,100],
    resAffects:true,rule:'pubg',modes:['black_bars','fullscreen'],
    axis:{exists:true,verified:true,path:"Settings → Control → Vertical Sensitivity",min:0,max:2,step:.01,dec:2},scopes:null},
  apex:{name:"Apex Legends",minFov:70,maxFov:110,defaultFov:90,fixed:false,fovStep:1,fovDec:0,
    dec:2,step:.01,range:[.2,20],
    resAffects:true,rule:'apex',modes:['black_bars','fullscreen'],
    launch:'+mat_letterbox_aspect_min 1.0',axis:{exists:false},scopes:null},
  rust:{name:"Rust",minFov:70,maxFov:90,defaultFov:90,fixed:false,fovStep:1,fovDec:0,
    dec:4,step:.0001,range:[.0001,9999999],
    resAffects:true,rule:'any',modes:['black_bars','fullscreen'],
    axis:{exists:true,verified:false,path:"Console → input.sensitivity.vertical",min:.1,max:2,step:.001,dec:3},scopes:null}
};
const DEF={
  apex:{sens:{model:'yaw',yaw:.022},fov:{model:'apex43',hCap:true}},
  cs2:{sens:{model:'yaw',yaw:.022},fov:{model:'h43fixed',base:4/3,value:90}},
  valorant:{sens:{model:'yaw',yaw:.07},fov:{model:'h169fixed',base:MON,value:103,hCap:true}},
  pubg:{sens:{model:'pubg',K:914.4/(0.00005555*Math.sqrt(10)*103),b:Math.pow(10,1/50),ref:103},fov:{model:'h169'}},
  rust:{sens:{model:'rust'},fov:{model:'vertical',hCap:true}}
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
function scopeGroups(g){
  const list=scopeList(g);
  if(!list.length)return[];
  if(g.key==='cs2')return[{key:'zoom',label:'zoom_sensitivity_ratio',hint:'Console → zoom_sensitivity_ratio',scopes:list}];
  if(g.key==='valorant')return[
    {key:'ADS',label:'ADS Sensitivity Multiplier',hint:'ADS Sensitivity Multiplier',scopes:list.filter(s=>s.group==='ADS')},
    {key:'Scope',label:'Scoped Sensitivity Multiplier',hint:'Scoped Sensitivity Multiplier',scopes:list.filter(s=>s.group==='Scope')}];
  if(g.key==='pubg')return[{key:'per',label:'Per-scope sensitivity',hint:'Per-scope sensitivity',scopes:list}];
  return[];
}
function chosenInGroup(g,group){
  const id=g.scopeChoice?.[group.key];
  return group.scopes.some(s=>s.id===id)?id:group.scopes[0].id;
}

/* ═════════ РАЗРЕШЕНИЯ ═════════ */
const STD_169=[[1152,648],[1280,720],[1600,900],[1920,1080],[2560,1440],[3200,1800],
  [3840,2160],[5120,2880],[7680,4320],[10240,5760],[15360,8640]];
const STD_1610=[[1280,800],[1440,900],[1680,1050],[1920,1200],[2560,1600],[3840,2400],[5120,3200],[7680,4800]];
const STD_43=[[1024,768],[1152,864],[1280,960],[1440,1080],[1600,1200],[1920,1440],[2048,1536]];
const RUST_RES=[...STD_43,
  [1280,720],[1366,768],[1600,900],[1728,1080],[1920,1080],[2560,1440],[3840,2160],
  [1280,800],[1440,900],[1680,1050],[1920,1200],[2560,1600]];
const RUST_QUICK=[[1280,960],[1440,1080],[1728,1080],[1920,1080],[2560,1440]];
const STD=[[1280,720],[1920,1080],[2560,1440],[3840,2160]];
const ASPECT_FAMILIES=[{a:16/9,list:STD_169},{a:16/10,list:STD_1610},{a:4/3,list:STD_43}];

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
  const add=(w,h)=>{const k=w+'x'+h;if(!map.has(k))map.set(k,{w,h,aspect:w/h,px:w*h});};
  APEX_RULES.native.forEach(([w,h])=>add(w,h));
  for(let k=APEX_RULES.ladder.minK;k<=APEX_RULES.ladder.maxK;k++)add(4*k,3*k);
  for(let w=APEX_RULES.band.minW;w<=APEX_RULES.band.maxW;w++)add(w,APEX_RULES.band.h);
  APEX_CAT=[...map.values()].sort((a,b)=>a.px-b.px);
  return APEX_CAT;
}
const APEX_QUICK=[[1920,1080],[1728,1080],[1600,1024],[1440,1080],[1280,960]];

/* ═════════ МАТЕМАТИКА ═════════ */
const rad=d=>d*Math.PI/180, deg=r=>r*180/Math.PI;
const M={
  hFromV:(v,a)=>deg(2*Math.atan(Math.tan(rad(v)/2)*a)),
  vFromH:(h,a)=>deg(2*Math.atan(Math.tan(rad(h)/2)/a)),
  renderAspect:g=>(g&&g.resW>0&&g.resH>0)?g.resW/g.resH:MON,
  transferAspect(g){
    if(!g)return MON;
    if(!GAMES[g.key].resAffects)return MON;
    if(g.key==='valorant')return g.resolutionMode==='gpu_scaling'?this.renderAspect(g):MON;
    return g.resolutionMode==='black_bars'?MON:this.renderAspect(g);
  },
  aspectAffects(g){
    if(!g||!GAMES[g.key].resAffects)return false;
    const a=this.transferAspect({...g,resW:1280,resH:960}),b=this.transferAspect({...g,resW:1920,resH:1080});
    return Math.abs(a-b)>1e-9;
  },
  realFov(key,value,aspect){
    const f=DEF[key].fov,v=Number(value),a=aspect>0?aspect:MON;
    if(f.model==='apex43'){
      const base=70*(1+(v-70)*.01375),V=this.vFromH(base,4/3),h=this.hFromV(V,a);
      return{h:f.hCap?Math.min(h,this.hFromV(V,MON)):h,v:V,base};
    }
    if(f.model==='vertical'){
      const h=this.hFromV(v,a);
      return{h:f.hCap?Math.min(h,this.hFromV(v,MON)):h,v};
    }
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
  maxH(key){return this.realFov(key,GAMES[key].maxFov,MON).h;},
  cm360(key,s,dpi,fov){
    const m=DEF[key].sens,S=Number(s),D=Number(dpi),F=Number(fov);
    if(!Number.isFinite(S)||!Number.isFinite(D)||D<=0||S<0||(S===0&&m.model!=='pubg'))return 0;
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
const isCapped=k=>!!DEF[k].fov.hCap;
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

/* ═════════ ФОРМАТ ═════════ */
const finite=v=>(v===null||v===undefined||v==='')?null:(Number.isFinite(Number(v))?Number(v):null);
function num(v){const n=finite(v);return n===null?'--':(Object.is(n,-0)?'0':String(n));}
const fov=v=>{const n=finite(v);return n===null?'--°':num(n)+'°';};
const acc=v=>{const n=finite(v);return n===null?'--%':num(Math.min(100,Math.max(0,n)))+'%';};
const attr=s=>String(s??'').replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
function gcd(a,b){a=Math.abs(Math.round(a));b=Math.abs(Math.round(b));while(b){const n=a%b;a=b;b=n;}return a||1;}
const ASPECT_NAMES=[[4/3,'4:3'],[5/4,'5:4'],[16/9,'16:9'],[16/10,'16:10'],[3/2,'3:2'],
  [21/9,'21:9'],[32/9,'32:9'],[2/1,'2:1'],[1,'1:1']];
function aspectLabel(w,h){
  const a=Number(w)/Number(h);
  if(!Number.isFinite(a)||a<=0)return '—';
  for(const[ratio,name]of ASPECT_NAMES)if(Math.abs(a-ratio)<1e-6)return name;
  const g=gcd(w,h);
  return (w/g)+':'+(h/g);
}
function valueAccuracy(i,a){
  const I=Number(i),A=Number(a);
  if(!(I>0)||!(A>0))return 0;
  if(Math.abs(A-I)<=Math.max(1e-12,I*1e-12))return 100;
  return Math.max(0,100-Math.abs(A-I)/I*100);
}
function accColor(v){
  const n=finite(v);
  if(n===null)return '';
  return n>=99.9?'var(--accent)':n>=95?'var(--lime)':n>=90?'var(--warn)':n>=85?'var(--amber)':'var(--error)';
}
function roundSens(key,s){
  const d=GAMES[key],v=finite(s);
  if(!d||v===null)return s;
  return Number((Math.round(v/d.step)*d.step).toFixed(d.dec));
}
function rangeIssue(key,exact,rounded){
  const d=GAMES[key];if(!d)return null;
  const[min,max]=d.range,r=finite(rounded);
  if(finite(exact)===null||r===null)return{reason:'invalid',min,max,exact,rounded};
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

/* ═════════ СЫРОЙ ТЕКСТ ПОЛЕЙ ═════════ */
const RAW_FIELDS=['sens','dpi','resW','resH','fov'];
const RAW_SUFFIX={sens:'-sens',dpi:'-dpi',fov:'-fov',resW:'-rw',resH:'-rh'};
const ERR_KEY=f=>(f==='resW'||f==='resH')?'res':f;
function rawIssue(g,f){
  const r=g&&g.raw&&typeof g.raw[f]==='string'?g.raw[f]:null;
  if(r===null)return null;
  const s=r.trim();
  if(s==='')return 'empty';
  return Number.isFinite(Number(s.replace(',','.')))?null:'nan';
}
function hasRawIssue(g){return RAW_FIELDS.some(f=>rawIssue(g,f));}
function errIssue(g,key){return key==='res'?(rawIssue(g,'resW')||rawIssue(g,'resH')):rawIssue(g,key);}
function errText(g,key){const i=errIssue(g,key);return i?t(i==='empty'?'errEmpty':'errNumber'):'';}
function setRaw(g,f,text){
  if(!g)return;
  if(!g.raw||typeof g.raw!=='object')g.raw={};
  const s=String(text??''),trimmed=s.trim();
  if(trimmed!==''&&Number.isFinite(Number(trimmed.replace(',','.'))))delete g.raw[f];
  else g.raw[f]=s;
}
function clearRaw(g,...fields){
  if(!g||!g.raw)return;
  (fields.length?fields:RAW_FIELDS).forEach(f=>{delete g.raw[f];});
}
function fieldText(g,f,fallback){
  const r=g&&g.raw&&typeof g.raw[f]==='string'?g.raw[f]:null;
  if(r!==null)return r;
  const v=finite(g?g[f]:null);
  return v===null?(fallback??''):String(v);
}
function fieldErrHTML(g,f){
  const key=ERR_KEY(f),txt=errText(g,key);
  return txt?'<span class="field-err" data-err="'+key+'" role="alert">'+txt+'</span>':'';
}
function syncFieldUI(g,f){
  const el=$((isRef(g)?'ref':g.id)+RAW_SUFFIX[f]);
  if(!el)return;
  el.classList.toggle('error',!!rawIssue(g,f));
  const key=ERR_KEY(f),txt=errText(g,key),group=el.closest('.fgroup');
  if(group){
    let node=group.querySelector('.field-err[data-err="'+key+'"]');
    if(txt){
      if(!node){
        node=document.createElement('span');
        node.className='field-err';node.dataset.err=key;node.setAttribute('role','alert');
        (el.closest('.irow')||el).after(node);
      }
      node.textContent=txt;
    }else if(node)node.remove();
  }
  const card=el.closest('.gcard');
  if(card)card.classList.toggle('has-error',hasRawIssue(g));
}
function syncQuickUI(g){
  const card=$((isRef(g)?'ref':g.id)+'-dpi')?.closest('.gcard');
  if(!card)return;
  const dpiOk=!rawIssue(g,'dpi');
  card.querySelectorAll('[data-dpi]').forEach(b=>
    b.classList.toggle('on',dpiOk&&g.dpi===+b.dataset.dpi.split(':')[1]));
  const resOk=!rawIssue(g,'resW')&&!rawIssue(g,'resH');
  card.querySelectorAll('[data-res]').forEach(b=>{
    const[,w,h]=b.dataset.res.split(':');
    b.classList.toggle('on',resOk&&g.resW===+w&&g.resH===+h);
  });
}
function syncAllFieldUI(g){RAW_FIELDS.forEach(f=>syncFieldUI(g,f));syncQuickUI(g);}
function rawProblem(g,prefix,name){
  const labels={sens:t('sensitivity'),dpi:t('dpi'),fov:t('fov'),resW:t('resolution'),resH:t('resolution')};
  for(const f of RAW_FIELDS){
    const el=$(prefix+RAW_SUFFIX[f]);
    if(!el||el.disabled||el.readOnly)continue;
    const issue=rawIssue(g,f);
    if(!issue)continue;
    return{msg:name+': '+labels[f]+' — '+t(issue==='empty'?'errEmpty':'errNumber'),el};
  }
  return null;
}

/* ═════════ ГЕОМЕТРИЯ ═════════ */
const pubgResOk=(w,h)=>Number.isInteger(w)&&Number.isInteger(h)&&w>0&&h>0&&(9*w===16*h||10*w===16*h);
const is169=(w,h)=>Number.isInteger(w)&&Number.isInteger(h)&&w>0&&h>0&&9*w===16*h;
const valStretchOk=(w,h)=>Number.isInteger(w)&&Number.isInteger(h)&&w>0&&h>0&&w<=16384&&h<=16384&&20*w>=29*h&&9*w<=16*h;
function geomError(g,w=g.resW,h=g.resH){
  if(!Number.isInteger(w)||!Number.isInteger(h)||!(w>0)||!(h>0))return t('errRes');
  const rule=GAMES[g.key].rule;
  if(rule==='pubg'&&!pubgResOk(w,h))return t('pubgResErr');
  if(rule==='apex'&&g.resolutionMode!=='black_bars'&&!apexFamily(w,h))return t('apexResErr');
  if(rule==='valorant'){
    if(g.resolutionMode==='gpu_scaling'){if(!valStretchOk(w,h))return t('valStretchErr');}
    else if(g.resolutionMode!=='black_bars'&&!is169(w,h))return t('valFullErr');
  }
  if(g.key==='cs2'&&g.resolutionMode==='black_bars'&&w/h>MON+1e-12)return t('bbResErr');
  return '';
}
function resolutionAllowed(g,w,h){
  if(!Number.isInteger(w)||!Number.isInteger(h)||w<640||h<480||w>16384||h>16384)return false;
  return !geomError(g,w,h);
}
const splitScopeHV=g=>Math.abs(M.renderAspect(g)-MON)>=1e-9&&g.resolutionMode!=='black_bars'&&
  !(g.key==='valorant'&&g.resolutionMode!=='gpu_scaling');

/* ═════════ СОСТОЯНИЕ ═════════ */
let games=[],ref=null,maxGames=10;
let hasConverted=false,isStale=false,refReady=false,hasSavedConfig=false,hintsOn=true;
let importTarget=null,parsedImport=null,sideScheduled=false,dpiTransfer=null,lastFocus=null;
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
    fovAuto:true,resAuto:true,
    resolutionMode:'fullscreen',participates:true,raw:{},
    idealCm:null,idealSens:null,actualCm:null,sensAcc:null,fovH:null,fovV:null,issue:null,
    options:[],resolved:false,dirty:true,calDirty:true,scopeDirty:true,quality:null,plan:null,
    axisIdeal:null,axisScale:null,axisAcc:null,scopeCalcs:{},scopeChoice:{},exportOpen:false};
}
const isRef=g=>g===ref;
const pfx=g=>isRef(g)?'ref':g.id;

/* ═════════ ЗАМКИ ═════════ */
function canAutoFov(g){return !!g&&!GAMES[g.key].fixed;}
function canAutoResolution(g){return !!g&&!!GAMES[g.key].resAffects;}
function autoFovEnabled(g){return canAutoFov(g)&&g.fovAuto!==false;}
function autoResolutionEnabled(g){return canAutoResolution(g)&&g.resAuto!==false;}
function syncParticipationState(g){
  if(!g||isRef(g)||g===games[0])return false;
  g.participates=autoFovEnabled(g)||autoResolutionEnabled(g);
  return g.participates;
}
function fovSyncParticipation(g){
  if(!g||isRef(g)||g===games[0]||!fovOn())return false;
  return syncParticipationState(g);
}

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
  ref=m?{...m,id:'ref-'+m.id,originalSourceId:m.id,sens:null,raw:{},
    fovAuto:true,resAuto:true,participates:true,
    idealCm:null,idealSens:null,actualCm:null,
    sensAcc:null,fovH:null,fovV:null,issue:null,options:[],resolved:false,
    dirty:true,calDirty:true,scopeDirty:true,quality:null,plan:null,
    axisIdeal:null,axisScale:null,axisAcc:null,scopeCalcs:{},scopeChoice:{},exportOpen:false,
    fov:GAMES[m.key].defaultFov}:null;
  refReady=false;
}
const geoReady=g=>hasConverted&&!g.dirty;
const geoShown=g=>geoReady(g)&&!hasRawIssue(g);
const resultReady=g=>geoReady(g)&&!g.issue&&!hasRawIssue(g)&&finite(g.sens)!==null;
const calReady=(g,scope=false)=>hasConverted&&!g.calDirty&&!hasRawIssue(g)&&
  (!scope||(!g.scopeDirty&&!g.issue))&&(!isRef(g)||refReady);

/* ═════════ ЦЕЛЬ ═════════ */
function enteredTargetH(){
  const raw=$('target-hfov').value.trim();
  if(raw==='')return null;
  const v=Number(raw);
  return Number.isInteger(v)&&v>=60&&v<=135?v:null;
}
function currentGoalH(){
  if(!fovOn())return null;
  if(fovMode()==='sync_view'){const s=games[0];return s?Number(M.fovOf(s).h):null;}
  return enteredTargetH();
}
function currentGoalV(){
  if(!fovOn())return null;
  if(fovMode()==='sync_view'){const s=games[0];return s?Number(M.fovOf(s).v):null;}
  const h=enteredTargetH();
  return h===null?null:M.vFromH(h,MON);
}
function updateTargetV(){
  const el=$('target-vfov');if(!el)return;
  const h=enteredTargetH();
  el.textContent=h===null?'--°':fov(M.vFromH(h,MON));
}

/* ═════════ КЛАССЫ КАЧЕСТВА ═════════ */
const FHD=1920*1080,K2=2560*1440,QHD=3200*1800,K4=3840*2160,K5=5120*2880,K8=7680*4320;
const BANDS=[
  {k:'fhd',min:500000,max:FHD},{k:'2k',min:FHD+1,max:K2},{k:'qhd',min:K2+1,max:QHD},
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
function pickRecommended(options,srcPx){
  const srcRef=Number(srcPx)>0?Number(srcPx):FHD;
  options.forEach(o=>{o.qErr=Math.abs(o.px-srcRef);});
  const minErr=Math.min(...options.map(o=>o.err));
  const fit=options.filter(o=>o.err<=minErr+QUALITY_TOL);
  const sel=(fit.length?fit:options).slice().sort((a,b)=>a.qErr-b.qErr||a.err-b.err||a.px-b.px)[0];
  options.forEach(o=>{o.recommended=o===sel;});
  return sel;
}
function packOptions(pool,srcPx){
  const byBand=new Map();
  pool.forEach(o=>{if(!byBand.has(o.band))byBand.set(o.band,[]);byBand.get(o.band).push(o);});
  const options=[];
  BANDS.forEach(b=>{
    const arr=(byBand.get(b.k)||[]).sort((a,c)=>a.px-c.px);
    if(!arr.length)return;
    let picks;
    if(arr.length===1)picks=[[arr[0],'high']];
    else if(arr.length===2)picks=[[arr[0],'low'],[arr[1],'high']];
    else picks=[[arr[0],'low'],[arr[Math.floor((arr.length-1)/2)],'medium'],[arr[arr.length-1],'high']];
    picks.forEach(([o,tier])=>{o.tier=tier;options.push(o);});
  });
  if(!options.length)return null;
  return{selected:pickRecommended(options,srcPx),options};
}

/* ═════════ ПОДБОР FOV ═════════ */
function fovGridValue(d,index){return Number((d.minFov+index*d.fovStep).toFixed(d.fovDec));}
function sliderSolve(key,goal,aspect){
  const d=GAMES[key];
  const count=Math.max(0,Math.floor((d.maxFov-d.minFov)/d.fovStep+1e-9));
  const at=index=>{
    const f=fovGridValue(d,index);
    const real=M.realFov(key,f,aspect);
    return{fov:f,err:Math.abs(real.h-goal),real};
  };
  let lo=0,hi=count;
  while(lo<hi){
    const mid=Math.floor((lo+hi)/2);
    if(M.realFov(key,fovGridValue(d,mid),aspect).h<goal)lo=mid+1;else hi=mid;
  }
  const idx=[...new Set([0,count,lo-1,lo,lo+1].filter(i=>i>=0&&i<=count))];
  return idx.map(at).sort((a,b)=>a.err-b.err||a.fov-b.fov)[0];
}
function aspectSeedsFor(g,goal){
  const seeds=[];
  const cap=isCapped(g.key)?MON:Infinity;
  const add=v=>{
    let a=Number(v);
    if(!Number.isFinite(a)||a<=0)return;
    if(a>cap)a=cap;
    if(!seeds.some(s=>Math.abs(s-a)<=1e-6))seeds.push(a);
  };
  if(g.key==='rust'&&finite(g.fov)!==null&&g.fov>0)add(Math.tan(rad(goal)/2)/Math.tan(rad(g.fov)/2));
  else if(g.key==='cs2')add(Math.tan(rad(goal)/2)/.75);
  else if(g.key==='valorant')add(Math.max(1.45,Math.min(MON,Math.tan(rad(Math.min(goal,103))/2)/.75)));
  if(!seeds.length){
    if(games[0]?.resW>0)add(games[0].resW/games[0].resH);
    if(g.resW>0)add(g.resW/g.resH);
    [4/3,16/10,16/9].forEach(add);
  }
  return seeds;
}
function aspectBase(aspect){
  let best=null;
  for(let h=1;h<=1200;h++){
    const w=Math.round(aspect*h);
    if(w<1)continue;
    const err=Math.abs(w/h-aspect);
    const d=gcd(w,h),rw=w/d,rh=h/d,px=rw*rh;
    if(!best||err<best.err-1e-14||(Math.abs(err-best.err)<=1e-14&&px<best.px))best={w:rw,h:rh,err,px};
    if(err<1e-12)break;
  }
  return best;
}
function standardOptions(g,goal,srcPx,families,opts={}){
  const key=g.key;
  const autoFov=opts.autoFov!==false;
  const fixedFov=finite(opts.fov)!==null?Number(opts.fov):Number(g.fov);
  if(!autoFov&&!(fixedFov>0))return null;
  const fovValue=autoFov
    ?(GAMES[key].fixed?GAMES[key].defaultFov:sliderSolve(key,goal,MON).fov)
    :fixedFov;
  const pool=[],seen=new Set();
  families.forEach(list=>list.forEach(([w,h])=>{
    const ck=w+'x'+h;if(seen.has(ck))return;seen.add(ck);
    if(!resolutionAllowed(g,w,h))return;
    const px=w*h;if(px>BANDS[BANDS.length-1].max)return;
    const real=M.realFov(key,fovValue,M.transferAspect({...g,resW:w,resH:h}));
    pool.push({w,h,fov:fovValue,aspect:w/h,realH:real.h,realV:real.v,px,
      band:bandOf(px),err:Math.abs(real.h-goal),gameKey:key});
  }));
  return pool.length?packOptions(pool,srcPx):null;
}
function qualityOptions(g,goal,srcPx,fovValue,aspect){
  const key=g.key,srcRef=Number(srcPx)>0?Number(srcPx):FHD;
  const pool=[],seen=new Set();
  const push=(w,h)=>{
    const ck=w+'x'+h;if(seen.has(ck))return;seen.add(ck);
    if(!resolutionAllowed(g,w,h))return;
    if(Math.abs(w/h-aspect)>1e-6)return;
    const px=w*h;if(px>BANDS[BANDS.length-1].max)return;
    const real=M.realFov(key,fovValue,M.transferAspect({...g,resW:w,resH:h}));
    pool.push({w,h,fov:fovValue,aspect:w/h,realH:real.h,realV:real.v,px,
      band:bandOf(px),err:Math.abs(real.h-goal),gameKey:key});
  };
  const fam=ASPECT_FAMILIES.find(f=>Math.abs(f.a-aspect)<1e-6);
  if(fam)fam.list.forEach(([w,h])=>push(w,h));
  if(key==='apex')apexCatalog().forEach(r=>push(r.w,r.h));
  if(!fam&&key!=='apex'){
    const base=aspectBase(aspect);
    if(base){
      BANDS.forEach(b=>{
        const kMin=Math.max(1,Math.ceil(Math.sqrt(b.min/base.px)));
        const kMax=Math.floor(Math.sqrt(b.max/base.px));
        if(kMin>kMax)return;
        const kNear=Math.max(kMin,Math.min(kMax,Math.round(Math.sqrt(srcRef/base.px))));
        [...new Set([kMin,kNear,kMax])].forEach(k=>push(base.w*k,base.h*k));
      });
    }
  }
  return pool.length?packOptions(pool,srcPx):null;
}
function jointSearch(g,goal,srcPx,opts={}){
  const key=g.key,fixed=GAMES[key].fixed;
  const autoFov=opts.autoFov!==false;
  const fixedFov=finite(opts.fov)!==null?Number(opts.fov):Number(g.fov);
  if(!autoFov&&!(fixedFov>0))return null;
  const maxPx=BANDS[BANDS.length-1].max;
  const catalog=key==='apex'?apexCatalog():null;
  const seeds=catalog||key==='pubg'?[]:aspectSeedsFor(g,goal);
  const cache=new Map();
  const solveAt=(w,h)=>{
    const ck=w+'x'+h;
    if(cache.has(ck))return cache.get(ck);
    const aspect=M.transferAspect({...g,resW:w,resH:h});
    let s;
    if(autoFov)s=sliderSolve(key,goal,aspect);
    else{const real=M.realFov(key,fixedFov,aspect);s={fov:fixedFov,err:Math.abs(real.h-goal),real};}
    const out={fov:s.fov,err:s.err,aspect,real:s.real};
    cache.set(ck,out);
    return out;
  };
  const options=[];
  BANDS.forEach(band=>{
    const zones=zonesOf(band);
    TIERS.forEach(tier=>{
      const zone=zones[tier];if(zone.min>zone.max)return;
      const mid=(zone.min+zone.max)/2;
      let best=null;const seen=new Set();
      const consider=(w,h)=>{
        if(!resolutionAllowed(g,w,h))return;
        const px=w*h;if(px<zone.min||px>zone.max||px>maxPx)return;
        const ck=w+'x'+h;if(seen.has(ck))return;seen.add(ck);
        const s=solveAt(w,h);
        const c={w,h,fov:s.fov,aspect:s.aspect,realH:s.real.h,realV:s.real.v,px,
          band:band.k,tier,err:s.err,tierDist:Math.abs(px-mid),gameKey:key};
        if(!best||c.err<best.err-1e-12||
          (Math.abs(c.err-best.err)<=1e-12&&c.tierDist<best.tierDist))best=c;
      };
      if(catalog)catalog.forEach(r=>{if(r.px>=zone.min&&r.px<=zone.max)consider(r.w,r.h);});
      else if(key==='pubg'){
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
  if(!options.length)return null;
  return{selected:pickRecommended(options,srcPx),options};
}

/* ═════════ КЭШ ═════════ */
const PLAN_CACHE=new Map(),PLAN_CACHE_MAX=60;
function planKey(g,goal,srcPx){
  const s=games[0];
  return JSON.stringify([g.key,g.resolutionMode,Number(goal),Number(srcPx),
    g.resW,g.resH,g.fov,g.fovAuto,g.resAuto,s?s.resW:0,s?s.resH:0]);
}
function cachedGenerate(kind,g,goal,srcPx,produce){
  const k=kind+'|'+planKey(g,goal,srcPx);
  if(PLAN_CACHE.has(k)){
    const v=PLAN_CACHE.get(k);
    PLAN_CACHE.delete(k);PLAN_CACHE.set(k,v);
    return v;
  }
  const v=produce();
  if(v){
    PLAN_CACHE.set(k,v);
    if(PLAN_CACHE.size>PLAN_CACHE_MAX)PLAN_CACHE.delete(PLAN_CACHE.keys().next().value);
  }
  return v;
}
function standardFamilies(g){
  if(g.key==='pubg')return[STD_169,STD_1610];
  if(g.key==='apex')return[APEX_QUICK,STD_169];
  if(g.key==='rust')return[RUST_RES,STD_169,STD_1610];
  return[STD_169];
}
const genVal169=(g,goal,srcPx)=>cachedGenerate('val169',g,goal,srcPx,()=>standardOptions(g,goal,srcPx,[STD_169]));
const genPubgStd=(g,goal,srcPx)=>cachedGenerate('pubgStd',g,goal,srcPx,()=>standardOptions(g,goal,srcPx,[STD_169,STD_1610]));
const genJoint=(g,goal,srcPx)=>cachedGenerate('joint',g,goal,srcPx,()=>jointSearch(g,goal,srcPx));
const genJointFixed=(g,goal,srcPx)=>cachedGenerate('jointFixed',g,goal,srcPx,()=>jointSearch(g,goal,srcPx,{autoFov:false,fov:g.fov}));
const genStandard=(g,goal,srcPx,autoFov)=>cachedGenerate(autoFov?'stdAuto':'stdFixed',g,goal,srcPx,
  ()=>standardOptions(g,goal,srcPx,standardFamilies(g),{autoFov,fov:g.fov}));
const genQuality=(g,goal,srcPx,fv,asp)=>cachedGenerate('quality:'+fv+':'+Number(asp).toFixed(6),g,goal,srcPx,
  ()=>qualityOptions(g,goal,srcPx,fv,asp));

function qualityContext(g){
  const s=games[0];
  return JSON.stringify({key:g.key,mode:g.resolutionMode,fovAuto:g.fovAuto,resAuto:g.resAuto,
    sync:fovOn(),mode2:fovMode(),goal:currentGoalH(),method:method(),opts:methodOpts(),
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

/* ═════════ РЕШАТЕЛЬ ═════════ */
function optionPlan(g,gen,applyFov,applyRes,mode,applyMode=false,extra={}){
  if(!gen||!gen.selected)return null;
  const s=gen.selected;
  return{fov:s.fov,resW:s.w,resH:s.h,resolutionMode:mode||g.resolutionMode,
    options:gen.options,err:s.err,approx:s.err>FOV_TOL,
    real:{h:s.realH,v:s.realV},applyFov,applyRes,applyMode,...extra};
}
function planAboveCeiling(g,goal,srcPx,autoFov,autoRes){
  const key=g.key,d=GAMES[key];
  const state={...g,resW:1920,resH:1080};
  const fovValue=d.fixed?d.defaultFov:(autoFov?d.maxFov:Number(g.fov));
  const real=M.realFov(key,fovValue,M.transferAspect(state));
  const gen=autoRes?retainQuality(g,genStandard(state,goal,srcPx,autoFov)):null;
  const s=gen?.selected;
  return{fov:fovValue,resW:s?s.w:1920,resH:s?s.h:1080,
    resolutionMode:g.resolutionMode,options:gen?gen.options:[],
    err:Math.abs(real.h-goal),approx:true,real,
    applyFov:autoFov,applyRes:autoRes,applyMode:false,unreachable:'above'};
}
function planFovOnly(g,goal){
  const s=sliderSolve(g.key,goal,M.transferAspect(g));
  return{fov:s.fov,resW:g.resW,resH:g.resH,resolutionMode:g.resolutionMode,options:[],
    err:s.err,approx:s.err>FOV_TOL,real:s.real,applyFov:true,applyRes:false,applyMode:false};
}
function planResolutionOnly(g,goal,srcPx){
  const asp=M.transferAspect(g);
  const gen=M.aspectAffects(g)
    ?retainQuality(g,genJointFixed(g,goal,srcPx))
    :retainQuality(g,genQuality(g,goal,srcPx,Number(g.fov),asp));
  return optionPlan(g,gen,false,true,g.resolutionMode,false);
}
function planValorant(g,goal,srcPx,autoRes){
  if(!autoRes)return null;
  if(goal>=103-FOV_TOL){
    const state={...g,resolutionMode:'fullscreen'};
    const gen=retainQuality(g,genVal169(state,goal,srcPx));
    if(!gen)return null;
    const s=gen.selected;
    return{fov:103,resW:s.w,resH:s.h,resolutionMode:'fullscreen',options:gen.options,
      err:s.err,approx:s.err>FOV_TOL,real:{h:s.realH,v:s.realV},
      applyFov:false,applyRes:true,applyMode:true};
  }
  const state={...g,resolutionMode:'gpu_scaling'};
  const gen=retainQuality(g,genJoint(state,goal,srcPx));
  if(!gen)return null;
  const s=gen.selected;
  return{fov:103,resW:s.w,resH:s.h,resolutionMode:'gpu_scaling',options:gen.options,
    err:s.err,approx:s.err>FOV_TOL,real:{h:s.realH,v:s.realV},
    applyFov:false,applyRes:true,applyMode:true};
}
function planFovSync(g,goal,srcPx,forced={}){
  const key=g.key,d=GAMES[key];
  const goalH=Number(goal);
  if(!Number.isFinite(goalH))return null;
  const autoFov=!d.fixed&&(forced.autoFov!==undefined?!!forced.autoFov:g.fovAuto!==false);
  const autoRes=!!d.resAffects&&(forced.autoRes!==undefined?!!forced.autoRes:g.resAuto!==false);
  if(!autoFov&&!autoRes)return null;
  if(key==='valorant')return planValorant(g,goalH,srcPx,autoRes);

  const ceiling=M.maxH(key);
  if(isCapped(key)&&goalH>ceiling+FOV_TOL)return planAboveCeiling(g,goalH,srcPx,autoFov,autoRes);
  if(autoFov&&!autoRes)return planFovOnly(g,goalH);
  if(!autoFov&&autoRes){
    const p=planResolutionOnly(g,goalH,srcPx);
    if(p&&isCapped(key)&&goalH>ceiling+FOV_TOL)p.unreachable='above';
    return p;
  }

  const already169=Math.abs(g.resW/g.resH-MON)<1e-9;
  const baseW=already169?g.resW:1920,baseH=already169?g.resH:1080;
  const attempt={...g,resW:baseW,resH:baseH};
  const asp=M.transferAspect(attempt);
  const first=sliderSolve(key,goalH,asp);
  if(first.err<=FOV_TOL){
    const gen=retainQuality(g,genQuality(g,goalH,srcPx,first.fov,asp));
    const s=gen?.selected;
    return{fov:first.fov,resW:s?s.w:baseW,resH:s?s.h:baseH,resolutionMode:g.resolutionMode,
      options:gen?gen.options:[],err:first.err,approx:false,real:first.real,
      applyFov:true,applyRes:true,applyMode:false};
  }
  const fallback={fov:first.fov,resW:baseW,resH:baseH,resolutionMode:g.resolutionMode,options:[],
    err:first.err,approx:true,real:first.real,applyFov:true,applyRes:true,applyMode:false};
  if(key==='pubg'&&g.resolutionMode!=='black_bars'){
    const gen=retainQuality(g,genPubgStd(g,goalH,srcPx));
    if(gen)return optionPlan(g,gen,true,true,g.resolutionMode,false);
  }
  if(!M.aspectAffects(g)){
    const gen=retainQuality(g,genStandard(g,goalH,srcPx,true));
    return gen?optionPlan(g,gen,true,true,g.resolutionMode,false):fallback;
  }
  const gen=retainQuality(g,genJoint(g,goalH,srcPx));
  return gen?optionPlan(g,gen,true,true,g.resolutionMode,false):fallback;
}

/* ═════════ ПЕРЕНОС ═════════ */
function convertSens(src,g){
  if(GAMES[g.key].fixed)g.fov=GAMES[g.key].defaultFov;
  const srcCm=M.cm360(src.key,src.sens,src.dpi,src.fov);
  if(!(srcCm>0))return null;
  const r=MM.ratio(M.fovOf(src),M.fovOf(g),method(),methodOpts());
  if(r===null||!(r>0))return null;
  const ideal=srcCm*r,exact=M.sensFromCm(g.key,ideal,g.dpi,g.fov),rounded=roundSens(g.key,exact);
  if(finite(exact)===null)return null;
  g.idealCm=ideal;g.idealSens=exact;g.sens=rounded;g.actualCm=M.cm360(g.key,rounded,g.dpi,g.fov);
  g.issue=rangeIssue(g.key,exact,rounded);
  g.sensAcc=g.issue?null:valueAccuracy(ideal,g.actualCm);
  g.resolved=true;g.dirty=false;
  return g;
}
function updateFovAcc(g){
  if(!fovOn()){g.fovH=null;g.fovV=null;return;}
  const real=M.fovOf(g);
  const goalH=currentGoalH(),goalV=currentGoalV();
  g.fovH=Number.isFinite(goalH)?valueAccuracy(goalH,real.h):null;
  g.fovV=Number.isFinite(goalV)?valueAccuracy(goalV,real.v):null;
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
  let optic,native,lo,hi,step,dec;
  if(g.key==='cs2'){
    native=scope.baseH43/GAMES.cs2.defaultFov;
    const v=M.vFromH(scope.baseH43,4/3);
    optic={h:M.hFromV(v,M.transferAspect(g)),v};
    lo=.01;hi=3;step=1e-7;dec=7;
  }else{
    native=scope.hFov/GAMES.valorant.defaultFov;
    const sc=Math.tan(rad(hipH)/2)/Math.tan(rad(103)/2);
    optic={h:Math.abs(hipH-103)<1e-10?scope.hFov:deg(2*Math.atan(Math.tan(rad(scope.hFov)/2)*sc)),
      v:M.vFromH(scope.hFov,MON)};
    lo=.01;hi=10;step=.001;dec=3;
  }
  const hip={h:hipH,v:g.key==='valorant'?M.vFromH(103,MON):hipR.v};
  const r=scopeRatio(hip,optic);
  if(!(r>0))return null;
  const idealZoom=(1/r)/native;
  const clamped=idealZoom<lo||idealZoom>hi;
  const zoom=Number((Math.round(Math.max(lo,Math.min(hi,idealZoom))/step)*step).toFixed(dec));
  const eff=zoom*native;
  return{scope,zoom,eff,clamped,scopeH:optic.h,scopeV:optic.v,scopeCm:cm/eff,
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
  const exact=M.sensFromCm('pubg',cm*r,g.dpi,sh);
  if(finite(exact)===null)return null;
  const applied=Math.max(0,Math.min(100,Math.round(exact))),actualCm=M.cm360('pubg',applied,g.dpi,sh);
  return{scope,applied,inRange:exact>=0&&exact<=100,scopeH:sh,scopeV:optic.v,scopeCm:actualCm,
    acc:scopeAxisAcc(g,hip,optic,cm/actualCm,nat)};
}

/* ═════════ ВЫПАДАЮЩИЕ СПИСКИ · клавиатура ═════════ */
const ddReg=new Map();
function closeAllDd(except){
  document.querySelectorAll('.dd-list.active').forEach(l=>{
    if(l===except)return;
    l.classList.remove('active');
    const inp=l.parentElement?.querySelector('.dd-input');
    if(inp){inp.setAttribute('aria-expanded','false');inp.removeAttribute('aria-activedescendant');}
  });
}
function dd(baseId,items,onPick,placeholder){
  const cont=$(baseId+'-dd');if(!cont)return;
  const input=cont.querySelector('.dd-input'),list=cont.querySelector('.dd-list');
  const listId=baseId+'-dd-list';
  list.id=listId;
  list.setAttribute('role','listbox');
  input.setAttribute('role','combobox');
  input.setAttribute('aria-haspopup','listbox');
  input.setAttribute('aria-controls',listId);
  input.setAttribute('aria-expanded','false');
  input.setAttribute('autocomplete','off');
  input.placeholder=placeholder||'';
  const selectable=items.map((it,i)=>({it,i})).filter(x=>!x.it.group);
  let nodes=[],active=-1;
  const setActive=n=>{
    nodes.forEach(x=>x.el.classList.remove('active'));
    active=n;
    if(n<0||n>=nodes.length){input.removeAttribute('aria-activedescendant');return;}
    const node=nodes[n];
    node.el.classList.add('active');
    input.setAttribute('aria-activedescendant',node.el.id);
    node.el.scrollIntoView({block:'nearest'});
  };
  const build=()=>{
    list.innerHTML='';nodes=[];
    items.forEach((it,k)=>{
      const div=document.createElement('div');
      if(it.group){
        div.className='dd-group';div.textContent=it.label;
        div.setAttribute('role','presentation');
      }else{
        div.className='dd-item'+(it.rec?' rec':'');
        div.textContent=it.label;
        div.id=listId+'-opt-'+k;
        div.setAttribute('role','option');
        div.setAttribute('aria-selected',input.value===it.label?'true':'false');
        const idx=nodes.length;
        nodes.push({el:div,it});
        div.addEventListener('mouseenter',()=>setActive(idx));
        div.addEventListener('click',ev=>{ev.stopPropagation();choose(idx);});
      }
      list.appendChild(div);
    });
  };
  const open=()=>{
    if(input.disabled)return;
    closeAllDd(list);
    build();
    list.classList.add('active');
    input.setAttribute('aria-expanded','true');
    const cur=nodes.findIndex(n=>n.it.label===input.value);
    setActive(cur>=0?cur:(nodes.length?0:-1));
  };
  const close=()=>{
    list.classList.remove('active');
    input.setAttribute('aria-expanded','false');
    input.removeAttribute('aria-activedescendant');
    active=-1;
  };
  const choose=idx=>{
    const node=nodes[idx];if(!node)return;
    input.value=node.it.label;
    nodes.forEach(n=>n.el.setAttribute('aria-selected',n===node?'true':'false'));
    close();
    onPick?.(node.it);
  };
  ddReg.set(baseId,{items,onPick,open,close});
  input.onclick=e=>{
    e.stopPropagation();
    if(list.classList.contains('active'))close();else open();
  };
  input.addEventListener('keydown',e=>{
    const isOpen=list.classList.contains('active');
    if(e.key==='ArrowDown'||e.key==='ArrowUp'){
      e.preventDefault();
      if(!isOpen){open();return;}
      if(!nodes.length)return;
      const next=e.key==='ArrowDown'
        ?(active+1)%nodes.length
        :(active-1+nodes.length)%nodes.length;
      setActive(next);return;
    }
    if(e.key==='Home'&&isOpen){e.preventDefault();setActive(0);return;}
    if(e.key==='End'&&isOpen){e.preventDefault();setActive(nodes.length-1);return;}
    if(e.key==='Enter'||e.key===' '){
      if(isOpen){e.preventDefault();e.stopPropagation();choose(active);}
      else if(e.key===' '){e.preventDefault();open();}
      return;
    }
    if(e.key==='Escape'&&isOpen){e.preventDefault();e.stopPropagation();close();return;}
    if(e.key==='Tab'&&isOpen){close();return;}
    if(e.key.length===1&&/\S/.test(e.key)){
      if(!isOpen)open();
      const ch=e.key.toLowerCase();
      const start=active+1;
      for(let n=0;n<nodes.length;n++){
        const idx=(start+n)%nodes.length;
        if(nodes[idx].it.label.toLowerCase().includes(ch)){setActive(idx);break;}
      }
    }
  });
  input.addEventListener('blur',()=>{setTimeout(()=>{
    if(!cont.contains(document.activeElement))close();
  },0);});
}
const ddHTML=(id,value,extra='')=>'<div class="dd" id="'+id+'-dd"><input type="text" class="dd-input" value="'+attr(value)+'" readonly '+extra+'><div class="dd-list"></div></div>';
function optionLabel(o){
  const rec=o.recommended?t('recommended')+' · ':'';
  const tier=o.tier?tierLabel(o.tier)+' · ':'';
  const f=!GAMES[o.gameKey]?.fixed&&finite(o.fov)!==null?' · FOV '+num(o.fov):'';
  return rec+tier+o.w+'×'+o.h+f+' · H '+num(o.realH)+'°';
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
document.addEventListener('click',()=>{closeAllDd();closeHelp();});

/* ═════════ ЗАМКИ В ИНТЕРФЕЙСЕ ═════════ */
function paramLockHTML(g,param){
  const can=param==='fov'?canAutoFov(g):canAutoResolution(g);
  if(!can){
    const title=param==='fov'?t('fovFixed'):t('resNoGeom');
    return '<span class="param-lock-wrap" title="'+attr(title)+'">'+
      '<button type="button" class="param-lock" disabled aria-label="'+attr(title)+'">🔒</button>'+
      '<span class="auto-chip disabled">'+t('paramFixed')+'</span></span>';
  }
  const auto=param==='fov'?g.fovAuto!==false:g.resAuto!==false;
  const title=auto?t('lockAuto'):t('lockManual');
  return '<span class="param-lock-wrap" title="'+attr(title)+'">'+
    '<button type="button" class="param-lock '+(auto?'auto':'manual')+'" data-param-lock="'+param+'" '+
    'aria-pressed="'+(auto?'true':'false')+'" aria-label="'+attr(title)+'">'+(auto?'🔒':'🔓')+'</button>'+
    '<span class="auto-chip '+(auto?'auto':'manual')+'">'+(auto?t('paramAuto'):t('paramManual'))+'</span></span>';
}
function syncTopLockHTML(g){
  const active=fovSyncParticipation(g);
  const title=active?t('lockOn'):t('lockOff');
  return '<button type="button" class="tool-btn sync-lock '+(active?'locked':'')+'" data-lock="'+g.id+'" '+
    'aria-pressed="'+(active?'true':'false')+'" title="'+attr(title)+'" aria-label="'+attr(title)+'">'+(active?'🔒':'🔓')+'</button>';
}
function toggleParticipation(g){
  const next=!fovSyncParticipation(g);
  if(next){
    if(canAutoResolution(g))g.resAuto=true;
    else if(canAutoFov(g))g.fovAuto=true;
  }else{
    if(canAutoFov(g))g.fovAuto=false;
    if(canAutoResolution(g))g.resAuto=false;
  }
  syncParticipationState(g);
  g.options=[];g.quality=null;g.plan=null;
  markStale(g);renderAll();
}
function quickResList(g){
  if(g.key==='apex')return APEX_QUICK;
  if(g.key==='rust')return RUST_QUICK;
  return STD;
}

/* ═════════ КАРТОЧКИ ═════════ */
function modeItems(g){
  return GAMES[g.key].modes.map(m=>({value:m,label:m==='black_bars'?t('bb'):m==='gpu_scaling'?t('stretched'):t('fullscreen')}));
}
function infoBox(p){
  const line=(label,id)=>'<div class="ibox-line"><span>'+label+'</span><span class="val" id="'+p+'-'+id+'">--</span></div>';
  return '<div class="infobox">'+line(t('cm360'),'cm')+line(t('inch360'),'inch')+
    line(t('visibleFov'),'vis')+line(t('realH'),'realh')+line(t('realV'),'realv')+'</div>';
}
function accBox(g,p,part){
  const ready=resultReady(g);
  const sa=ready?g.sensAcc:null;
  const showFov=fovOn()&&(part||isRef(g))&&geoShown(g);
  return '<div class="accbox">'+
    '<div class="acc-block"><span class="acc-title">'+t('sensAcc')+'</span>'+
    '<span class="acc-big" id="'+p+'-sa" style="color:'+accColor(sa)+'">'+acc(sa)+'</span></div>'+
    '<div class="acc-block" id="'+p+'-fovblock" style="display:'+(showFov?'flex':'none')+'">'+
    '<span class="acc-title">'+t('fovSyncAcc')+'</span>'+
    '<span class="acc-pair"><span><em>H:</em><span id="'+p+'-fh" style="color:'+accColor(g.fovH)+'">'+acc(g.fovH)+'</span></span>'+
    '<span><em>V:</em><span id="'+p+'-fv" style="color:'+accColor(g.fovV)+'">'+acc(g.fovV)+'</span></span></span></div></div>';
}
function launchHTML(g,p){
  const l=GAMES[g.key].launch;
  if(!l)return '';
  return '<div class="launch-note"><span>'+t('apexLaunchNote')+'</span>'+
    '<div class="irow"><input type="text" id="'+p+'-launch" value="'+attr(l)+'" readonly aria-label="'+attr(t('apexLaunchNote'))+'">'+
    '<button class="copy-btn" data-copy="'+p+'-launch" aria-label="'+attr(t('copyLabel'))+'">⧉</button></div></div>';
}
function reachNoteHTML(g){
  return g.plan?.unreachable==='above'?'<div class="geom-note">'+t('reachNote')+'</div>':'';
}
function fovHintHTML(d){
  return '<span class="hint">'+t('range')+': '+d.minFov+'–'+d.maxFov+'</span>';
}
function finalResHTML(g,p,shown,lock){
  const has=g.options.length>0;
  const body=has
    ?ddHTML(p+'-res',shown?g.resW+'×'+g.resH:'',shown?'':'disabled',t('afterCalc'))
    :'<input type="text" class="out" id="'+p+'-res-wait" value="'+(shown?attr(g.resW+'×'+g.resH):'')+
      '" placeholder="'+attr(t('afterCalc'))+'" aria-label="'+attr(t('finalRes'))+'" readonly disabled>';
  return '<div class="fgroup"><label>'+t('finalRes')+lock+'</label>'+body+'</div>';
}
function manualResHTML(g,lock){
  const quick=quickResList(g);
  const clean=!rawIssue(g,'resW')&&!rawIssue(g,'resH');
  return '<div class="fgroup"><label>'+t('resolution')+lock+'</label><div class="irow">'+
    '<input type="number" id="'+g.id+'-rw" inputmode="numeric" aria-label="'+attr(t('resolution'))+' W" value="'+attr(fieldText(g,'resW',''))+'"'+(rawIssue(g,'resW')?' class="error"':'')+'>'+
    '<input type="number" id="'+g.id+'-rh" inputmode="numeric" aria-label="'+attr(t('resolution'))+' H" value="'+attr(fieldText(g,'resH',''))+'"'+(rawIssue(g,'resH')?' class="error"':'')+'></div>'+
    fieldErrHTML(g,'resW')+
    '<div class="quick">'+quick.map(([w,h])=>'<button class="qbtn '+(clean&&g.resW===w&&g.resH===h?'on':'')+
      '" data-res="'+g.id+':'+w+':'+h+'">'+w+'×'+h+'</button>').join('')+'</div></div>';
}
function renderGames(){
  const grid=$('games-grid'),scroll=$('games-scroll').scrollLeft;
  grid.innerHTML='';
  const sync=fovOn(),cards=[];
  games.forEach((g,i)=>{
    const d=GAMES[g.key],isMain=i===0;
    if(d.fixed){g.fov=d.defaultFov;clearRaw(g,'fov');}
    if(!d.modes.includes(g.resolutionMode))g.resolutionMode=d.modes[0];
    const part=!isMain&&fovSyncParticipation(g);
    const autoFov=autoFovEnabled(g),autoRes=autoResolutionEnabled(g);
    const ready=resultReady(g),shown=geoShown(g);
    const finalFov=part&&autoFov,finalRes=part&&autoRes;
    const bad=hasRawIssue(g);
    const stale=!isMain&&isStale&&g.dirty;
    const card=document.createElement('div');
    card.className='gcard'+(bad?' has-error':'')+(stale?' stale':'')+(!isMain&&sync&&!part?' excluded':'');
    card.style.animationDelay=(i*55)+'ms';
    const sensField=isMain
      ?'<div class="fgroup"><label for="'+g.id+'-sens">'+t('sensitivity')+'</label>'+
        '<input type="number" id="'+g.id+'-sens" inputmode="decimal" value="'+attr(fieldText(g,'sens','1'))+'" step="'+d.step+'"'+
        (rawIssue(g,'sens')?' class="error"':'')+'>'+fieldErrHTML(g,'sens')+'</div>'
      :'<div class="fgroup"><label for="'+g.id+'-sens">'+t('result')+'</label><div class="irow">'+
        '<input type="text" id="'+g.id+'-sens" class="out" value="'+(ready?num(g.sens):'')+'" placeholder="--" readonly>'+
        '<button class="copy-btn" data-copy="'+g.id+'-sens" aria-label="'+attr(t('copyLabel'))+'" '+(ready?'':'disabled')+'>⧉</button></div>'+
        '<span class="hint err" id="'+g.id+'-range" style="display:none"></span></div>';
    const dpiClean=!rawIssue(g,'dpi');
    const resLock=(!isMain&&sync)?paramLockHTML(g,'res'):'';
    const resField=finalRes?finalResHTML(g,g.id,shown,resLock):manualResHTML(g,resLock);
    const fovLock=(!isMain&&sync)?paramLockHTML(g,'fov'):'';
    const fovValueAttr=d.fixed?String(d.defaultFov):(finalFov?(shown?String(g.fov):''):fieldText(g,'fov',''));
    const fovField='<div class="fgroup"><label for="'+g.id+'-fov">'+(finalFov?t('finalFov'):t('fov'))+fovLock+'</label>'+
      '<input type="number" id="'+g.id+'-fov" inputmode="numeric" value="'+attr(fovValueAttr)+'" step="'+d.fovStep+'" '+
      (d.fixed||finalFov?'disabled':'')+
      ' placeholder="'+attr(finalFov?t('afterCalc'):'')+'"'+
      ' class="'+(finalFov?'out':'')+(rawIssue(g,'fov')?' error':'')+'">'+
      fieldErrHTML(g,'fov')+fovHintHTML(d)+'</div>';
    card.innerHTML=
      '<div class="gcard-head"><span class="gcard-title">'+(isMain?t('source'):t('target')+' '+i)+
      (isMain?'<span class="badge">'+t('main')+'</span>':'')+
      (stale?'<span class="badge stale">'+t('staleBadge')+'</span>':'')+'</span>'+
      '<div class="gcard-tools">'+
      (!isMain&&sync?syncTopLockHTML(g):'')+
      (!isMain?'<button class="tool-btn" data-main="'+g.id+'" aria-label="'+attr(t('main'))+'">←</button>'+
        '<button class="tool-btn danger" data-del="'+g.id+'" aria-label="'+attr(t('reset'))+'">✕</button>':'')+
      '</div></div>'+
      '<div class="fgroup"><label>'+t('selectGame')+'</label>'+ddHTML(g.id+'-game',d.name)+
      '<button class="import-btn" data-import="'+g.id+'">'+t('importConfig')+'</button></div>'+
      sensField+
      '<div class="fgroup"><label for="'+g.id+'-dpi">'+t('dpi')+'</label>'+
      '<input type="number" id="'+g.id+'-dpi" inputmode="numeric" value="'+attr(fieldText(g,'dpi','800'))+'"'+(rawIssue(g,'dpi')?' class="error"':'')+'>'+
      fieldErrHTML(g,'dpi')+
      '<div class="quick">'+[400,800,1600,3200].map(v=>'<button class="qbtn '+(dpiClean&&g.dpi===v?'on':'')+'" data-dpi="'+g.id+':'+v+'">'+v+'</button>').join('')+'</div></div>'+
      '<div class="fgroup"><label>'+t('resMode')+'<button class="help-btn" data-help="resmode" aria-label="Help">i</button></label>'+
      ddHTML(g.id+'-mode',modeItems(g).find(m=>m.value===g.resolutionMode)?.label||t('fullscreen'))+
      '<span class="hint err" id="'+g.id+'-gerr" style="display:none"></span></div>'+
      resField+fovField+reachNoteHTML(g)+launchHTML(g,g.id)+infoBox(g.id)+(!isMain?accBox(g,g.id,part):'');
    grid.appendChild(card);cards.push({g,card});
  });
  if(sync&&fovMode()==='fov_sync'&&ref&&games[0]){
    const g=ref,d=GAMES[g.key];
    const ready=refReady&&resultReady(g),shown=refReady&&geoShown(g);
    const bad=hasRawIssue(g),stale=isStale&&g.dirty;
    const card=document.createElement('div');
    card.className='gcard reference'+(bad?' has-error':'')+(stale?' stale':'');
    card.style.animationDelay='55ms';
    const refFovValue=d.fixed?String(d.defaultFov):(shown?String(g.fov):'');
    card.innerHTML=
      '<div class="gcard-head"><span class="gcard-title">'+t('refTitle')+'<span class="badge ref">'+t('reference')+'</span>'+
      (stale?'<span class="badge stale">'+t('staleBadge')+'</span>':'')+'</span></div>'+
      '<div class="fgroup"><label for="ref-game">'+t('selectGame')+'</label><input type="text" id="ref-game" value="'+attr(d.name)+'" readonly></div>'+
      '<div class="fgroup"><label for="ref-sens">'+t('result')+'</label><div class="irow">'+
      '<input type="text" id="ref-sens" class="out" value="'+(ready?num(g.sens):'')+'" placeholder="--" readonly>'+
      '<button class="copy-btn" data-copy="ref-sens" aria-label="'+attr(t('copyLabel'))+'" '+(ready?'':'disabled')+'>⧉</button></div>'+
      '<span class="hint err" id="ref-range" style="display:none"></span></div>'+
      '<div class="fgroup"><label for="ref-dpi">'+t('dpi')+'</label>'+
      '<input type="number" id="ref-dpi" inputmode="numeric" value="'+attr(fieldText(g,'dpi','800'))+'"'+(rawIssue(g,'dpi')?' class="error"':'')+'>'+
      fieldErrHTML(g,'dpi')+
      '<div class="quick">'+[400,800,1600,3200].map(v=>'<button class="qbtn '+(!rawIssue(g,'dpi')&&g.dpi===v?'on':'')+'" data-dpi="ref:'+v+'">'+v+'</button>').join('')+'</div></div>'+
      '<div class="fgroup"><label>'+t('resMode')+'</label>'+ddHTML('ref-mode',modeItems(g).find(m=>m.value===g.resolutionMode)?.label||t('fullscreen'))+'</div>'+
      finalResHTML(g,'ref',shown,'')+
      '<div class="fgroup"><label for="ref-fov">'+(d.fixed?t('fov'):t('finalFov'))+'</label>'+
      '<input type="number" id="ref-fov" value="'+attr(refFovValue)+'" placeholder="'+attr(t('afterCalc'))+'" disabled class="out">'+
      fovHintHTML(d)+'</div>'+
      reachNoteHTML(g)+launchHTML(g,'ref')+infoBox('ref')+accBox(g,'ref',true);
    const mainCard=grid.children[0];
    grid.insertBefore(card,mainCard?mainCard.nextSibling:null);
    bindRefCard(card);
  }
  cards.forEach(({g,card})=>bindCard(g,card));
  bindCopies(grid);
  $('games-scroll').scrollLeft=scroll;
  refreshReadouts();
}
function bindCard(g,card){
  const isMain=games[0]===g;
  dd(g.id+'-game',Object.keys(GAMES).map(k=>({value:k,label:GAMES[k].name})),it=>{
    const d=GAMES[it.value];
    g.key=it.value;g.fov=d.defaultFov;g.resW=1920;g.resH=1080;
    g.resolutionMode='fullscreen';g.fovAuto=true;g.resAuto=true;g.participates=true;g.raw={};
    g.quality=null;g.options=[];g.scopeCalcs={};g.scopeChoice={};g.plan=null;
    if(isMain){g.sens=1;cloneRef();}else g.sens=null;
    invalidateAll();renderAll();
  });
  dd(g.id+'-mode',modeItems(g),it=>{
    g.resolutionMode=it.value;g.quality=null;g.options=[];g.plan=null;
    if(g.key==='valorant'&&it.value==='fullscreen'&&!is169(g.resW,g.resH)){
      g.resW=1920;g.resH=1080;clearRaw(g,'resW','resH');
    }
    markStale(g);renderAll();
  });
  bindResDropdown(g);
  const live=(suffix,field,fn)=>{
    const el=$(g.id+suffix);if(!el||el.disabled||el.readOnly)return;
    el.addEventListener('input',()=>{
      const raw=el.value;
      setRaw(g,field,raw);
      const trimmed=raw.trim(),n=Number(trimmed.replace(',','.'));
      if(trimmed!==''&&Number.isFinite(n))fn(n);
      syncFieldUI(g,field);syncQuickUI(g);
      markStale(g);refreshReadouts();scheduleSide();
    });
  };
  live('-sens','sens',n=>{g.sens=n;});
  live('-dpi','dpi',n=>{
    g.dpi=n;
    if(!isMain&&geoReady(g)&&!hasRawIssue(g)){
      if(convertSens(games[0],g)){
        updateFovAcc(g);
        g.calDirty=false;g.scopeDirty=false;
        if(!calStates().some(x=>x!==games[0]&&x.dirty)){isStale=false;updateStaleBanner();}
        hasSavedConfig=false;
      }
    }
  });
  live('-rw','resW',n=>{g.resW=Math.round(n);g.quality=null;g.plan=null;});
  live('-rh','resH',n=>{g.resH=Math.round(n);g.quality=null;g.plan=null;});
  live('-fov','fov',n=>{g.fov=GAMES[g.key].fixed?GAMES[g.key].defaultFov:Math.round(n);g.quality=null;g.plan=null;});
  card.querySelectorAll('[data-dpi]').forEach(b=>b.addEventListener('click',()=>{
    const[,v]=b.dataset.dpi.split(':');const el=$(g.id+'-dpi');el.value=v;el.dispatchEvent(new Event('input'));}));
  card.querySelectorAll('[data-res]').forEach(b=>b.addEventListener('click',()=>{
    const[,w,h]=b.dataset.res.split(':');
    const wi=$(g.id+'-rw'),hi=$(g.id+'-rh');
    if(wi){wi.value=w;wi.dispatchEvent(new Event('input'));}
    if(hi){hi.value=h;hi.dispatchEvent(new Event('input'));}
  }));
  card.querySelectorAll('[data-param-lock]').forEach(b=>b.addEventListener('click',()=>{
    const param=b.dataset.paramLock;
    if(param==='fov'){
      if(!canAutoFov(g))return;
      g.fovAuto=g.fovAuto===false;
      if(!g.fovAuto&&finite(g.fov)!==null)g.fov=Math.round(g.fov);
    }else{
      if(!canAutoResolution(g))return;
      g.resAuto=g.resAuto===false;
    }
    syncParticipationState(g);
    g.options=[];g.quality=null;g.plan=null;
    markStale(g);renderAll();
  }));
  card.querySelector('[data-lock]')?.addEventListener('click',()=>toggleParticipation(g));
  card.querySelector('[data-main]')?.addEventListener('click',()=>{
    if(g.issue){toast(rangeMessage(g),'err');return;}
    games=games.filter(x=>x!==g);games.unshift(g);cloneRef();invalidateAll();renderAll();});
  card.querySelector('[data-del]')?.addEventListener('click',()=>{
    games=games.filter(x=>x!==g);invalidateAll();renderAll();});
  card.querySelector('[data-import]')?.addEventListener('click',()=>{importTarget=g.id;openImport();});
}
function bindResDropdown(g){
  if(!g.options?.length)return;
  dd(g.id+'-res',resItems(g,g.options),it=>{
    const o=g.options[it.value];if(!o)return;
    g.resW=o.w;g.resH=o.h;clearRaw(g,'resW','resH');
    if(autoFovEnabled(g)&&finite(o.fov)!==null){g.fov=Number(o.fov);clearRaw(g,'fov');}
    if(g.plan){g.plan.err=o.err;g.plan.approx=o.err>FOV_TOL;g.plan.real={h:o.realH,v:o.realV};}
    rememberQuality(g);recalcAfterChoice(g);
  });
}
function bindRefCard(card){
  const g=ref;
  dd('ref-mode',modeItems(g),it=>{
    g.resolutionMode=it.value;g.quality=null;g.options=[];g.plan=null;refReady=false;
    if(g.key==='valorant'&&it.value==='fullscreen'&&!is169(g.resW,g.resH)){
      g.resW=1920;g.resH=1080;clearRaw(g,'resW','resH');
    }
    markStale(g);renderAll();});
  if(g.options?.length){
    dd('ref-res',resItems(g,g.options),it=>{
      const o=g.options[it.value];if(!o)return;
      g.resW=o.w;g.resH=o.h;if(finite(o.fov)!==null)g.fov=Number(o.fov);
      clearRaw(g,'resW','resH','fov');
      if(g.plan){g.plan.err=o.err;g.plan.approx=o.err>FOV_TOL;g.plan.real={h:o.realH,v:o.realV};}
      rememberQuality(g);refReady=true;recalcAfterChoice(g);
    });
  }
  const refLive=(id,field,round)=>{
    const el=$(id);if(!el||el.disabled||el.readOnly)return;
    el.addEventListener('input',()=>{
      const raw=el.value;
      setRaw(g,field,raw);
      const trimmed=raw.trim(),n=Number(trimmed.replace(',','.'));
      const ok=trimmed!==''&&Number.isFinite(n);
      if(ok){
        g[field]=round?Math.round(n):n;
        if(field==='dpi'&&refReady&&!hasRawIssue(g)&&convertSens(games[0],g)){
          updateFovAcc(g);g.calDirty=false;g.scopeDirty=false;g.dirty=false;hasSavedConfig=false;
          if(!calStates().some(x=>x!==games[0]&&x.dirty)){isStale=false;updateStaleBanner();}
          syncFieldUI(g,field);syncQuickUI(g);refreshReadouts();scheduleSide();return;
        }
        if(field!=='dpi'){g.quality=null;g.plan=null;refReady=false;}
      }else if(field!=='dpi'){g.quality=null;g.plan=null;refReady=false;}
      markStale(g);
      syncFieldUI(g,field);syncQuickUI(g);
      refreshReadouts();scheduleSide();
    });
  };
  refLive('ref-dpi','dpi',false);
  refLive('ref-rw','resW',true);
  refLive('ref-rh','resH',true);
  card.querySelectorAll('[data-dpi]').forEach(b=>b.addEventListener('click',()=>{
    const[,v]=b.dataset.dpi.split(':');const el=$('ref-dpi');el.value=v;el.dispatchEvent(new Event('input'));}));
}
function recalcAfterChoice(g){
  if(!games[0])return;
  if(hasRawIssue(g)){syncAllFieldUI(g);refreshReadouts();return;}
  if(!convertSens(games[0],g)){toast(t('transferFailed'),'err');return;}
  updateFovAcc(g);
  g.dirty=false;g.calDirty=false;g.scopeDirty=false;
  hasConverted=true;hasSavedConfig=false;
  if(isRef(g))refReady=true;
  if(!calStates().some(x=>x!==games[0]&&x.dirty))isStale=false;
  updateStaleBanner();
  renderGames();renderAxis();renderScopes();renderExport();updateDpi();updateSaveBtn();
}
function staleRoles(){
  return calStates().filter(g=>g!==games[0]&&g.dirty).map(roleOf);
}
function updateStaleBanner(){
  const el=$('stale-banner');if(!el)return;
  if(!isStale){el.classList.remove('active');el.textContent='';return;}
  const roles=staleRoles();
  el.innerHTML=attr(t('staleMsg'))+(roles.length?' <b>'+attr(t('staleCards'))+'</b> '+attr(roles.join(', ')):'');
  el.classList.add('active');
}
function refreshReadouts(){
  updateTargetV();updateStaleBanner();
  calStates().forEach(g=>{
    const p=pfx(g),isSource=g===games[0],d=GAMES[g.key];
    const part=isRef(g)?true:fovSyncParticipation(g);
    const bad=hasRawIssue(g);
    const shown=isRef(g)?(refReady&&geoShown(g)):geoShown(g);
    const ready=isRef(g)?(refReady&&resultReady(g)):(isSource?!bad:resultReady(g));
    const geoOk=!geomError(g)&&!bad;
    const cm=M.cm360(g.key,g.sens,g.dpi,g.fov),real=M.fovOf(g),vis=M.visibleFov(g);
    const set=(id,v)=>{const el=$(p+'-'+id);if(el)el.textContent=v;};
    const showGeo=isSource?geoOk:shown;
    set('cm',(isSource?(cm>0&&!bad):ready)?num(cm)+' '+tt('см','cm'):'--');
    set('inch',(isSource?(cm>0&&!bad):ready)?num(cm/2.54)+' '+tt('дюйм','inch'):'--');
    set('vis',showGeo?fov(vis.h):'--°');
    set('realh',showGeo?fov(real.h):'--°');
    set('realv',showGeo?fov(real.v):'--°');
    const ownFov=$(p+'-fov');
    if(ownFov&&ownFov.disabled)ownFov.value=d.fixed?d.defaultFov:(shown?g.fov:'');
    const wait=$(p+'-res-wait');
    if(wait)wait.value=shown?g.resW+'×'+g.resH:'';
    const picker=$(p+'-res-dd');
    if(picker){const inp=picker.querySelector('.dd-input');inp.value=shown?g.resW+'×'+g.resH:'';inp.disabled=!shown;}
    if(!isSource){
      const sa=ready?g.sensAcc:null;
      const saEl=$(p+'-sa');
      if(saEl){saEl.textContent=acc(sa);saEl.style.color=accColor(sa);}
      const fb=$(p+'-fovblock');
      const showFov=fovOn()&&part&&shown;
      if(fb)fb.style.display=showFov?'flex':'none';
      const fh=$(p+'-fh'),fv=$(p+'-fv');
      if(fh){fh.textContent=acc(showFov?g.fovH:null);fh.style.color=accColor(showFov?g.fovH:null);}
      if(fv){fv.textContent=acc(showFov?g.fovV:null);fv.style.color=accColor(showFov?g.fovV:null);}
      const sens=$(p+'-sens');
      if(sens){
        sens.classList.remove('out','range-bad');
        if(geoReady(g)&&g.issue&&!bad){
          sens.value=finite(g.issue.rounded)!==null?num(g.issue.rounded):'—';
          sens.classList.add('range-bad');
        }else{sens.value=ready?num(g.sens):'';sens.classList.add('out');}
      }
      const rng=$(p+'-range');
      if(rng){const show=geoReady(g)&&g.issue&&!bad;
        rng.textContent=show?rangeMessage(g):'';rng.style.display=show?'block':'none';}
      const cp=document.querySelector('[data-copy="'+p+'-sens"]');
      if(cp)cp.disabled=!ready;
    }
    const gerr=$(g.id+'-gerr');
    if(gerr){const e=bad?'':geomError(g);gerr.textContent=e;gerr.style.display=e?'block':'none';
      ['rw','rh'].forEach(s=>{
        const el=$(g.id+'-'+s);if(!el)return;
        const field=s==='rw'?'resW':'resH';
        el.classList.toggle('error',!!rawIssue(g,field)||(!bad&&!!e));
      });}
    const cardEl=gerr?gerr.closest('.gcard'):null;
    if(cardEl){
      cardEl.classList.toggle('has-error',bad);
      cardEl.classList.toggle('stale',isStale&&g.dirty);
    }
  });
}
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
        '<div class="scope-item"><div class="scope-note">'+t('axisSetting')+': '+attr(a.path)+'</div>'+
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
      '<div class="scope-item"><div class="scope-note">'+t('axisSetting')+': '+attr(a.path)+'</div>'+
      '<div class="scope-top"><span class="scope-name">'+t('axisValue')+'</span></div>'+
      '<div class="scope-row"><input type="text" id="'+iid+'" value="'+attr(val)+'" aria-label="'+attr(t('axisValue'))+'" readonly>'+
      '<button class="copy-btn" data-copy="'+iid+'" aria-label="'+attr(t('copyLabel'))+'" '+(val?'':'disabled')+'>⧉</button></div>'+
      (calReady(g)&&!val?'<div class="scope-note">'+t('axisUnavailable')+'</div>':'')+
      '<div class="scope-note">'+t('range')+': '+a.min+'–'+a.max+'</div>'+
      '<div class="scope-acc">'+t('axisAcc')+': <span style="color:'+accColor(ac)+'">'+acc(ac)+'</span></div></div>';
    grid.appendChild(card);
  });
  bindCopies(grid);
}

/* ═════════ ПРИЦЕЛЫ ═════════ */
function renderScopes(){
  const grid=$('scopes-grid');if(!grid)return;grid.innerHTML='';
  if(method()==='360'){
    grid.innerHTML='<div class="cal-card"><div class="scope-note">'+t('scopesDisabled360')+'</div></div>';return;
  }
  calStates().forEach((g,idx)=>{
    const d=GAMES[g.key];
    const card=document.createElement('div');card.className='cal-card';card.style.animationDelay=(idx*45)+'ms';
    card.innerHTML='<div class="cal-head">'+roleOf(g)+'<span class="g">'+d.name+'</span></div>';
    const note=(txt,err=false)=>{const n=document.createElement('div');n.className='scope-note'+(err?' err':'');n.textContent=txt;card.appendChild(n);};
    g.scopeCalcs={};
    if(scopeClosed(g.key)){note(t('scopeNotVerified'));grid.appendChild(card);return;}
    if(!scopeGeomOk(g)){note(t('scopeNoGeom'),true);grid.appendChild(card);return;}
    const ready=calReady(g,true)&&finite(g.sens)!==null;
    const split=splitScopeHV(g);
    const accHTML=r=>!r?.acc
      ?'<div class="scope-acc">'+t('syncAcc')+': —</div>'
      :split
        ?'<div class="scope-acc">'+t('syncAcc')+' — H: '+acc(r.acc.h)+' · V: '+acc(r.acc.v)+'</div>'
        :'<div class="scope-acc">'+t('syncAcc')+': '+acc(r.acc.h)+'</div>';
    const meta=r=>'<div class="scope-meta"><span>'+t('realH')+' <b>'+fov(r.scopeH)+'</b></span>'+
      '<span>'+t('realV')+' <b>'+fov(r.scopeV)+'</b></span>'+
      '<span>'+t('cm360')+' <b>'+num(r.scopeCm)+'</b></span></div>';
    const groups=scopeGroups(g);
    const all=scopeList(g);
    const calcs=ready?all.map(s=>g.key==='pubg'?perScopeCalc(g,s):ratioScope(g,s)).filter(Boolean):[];
    calcs.forEach(r=>{g.scopeCalcs[r.scope.id]=r;});
    if(!g.scopeChoice||typeof g.scopeChoice!=='object')g.scopeChoice={};
    groups.forEach(group=>{
      const head=document.createElement('div');
      head.className='scope-group';
      head.innerHTML=attr(group.label)+'<span>'+attr(group.hint)+'</span>';
      card.appendChild(head);
      const shared=g.key!=='pubg'&&group.scopes.length>1;
      if(shared)note(t('scopeShared'));
      else if(g.key==='valorant')note(t('scopeGroupNote'));
      const chosen=chosenInGroup(g,group);
      group.scopes.forEach(s=>{
        const r=calcs.find(c=>c.scope.id===s.id),id=g.id+'-sc-'+s.id;
        const value=r?(g.key==='pubg'?num(r.applied):num(r.zoom)):'';
        const item=document.createElement('div');
        item.className='scope-item'+(shared&&s.id===chosen?' chosen':'');
        const chooseBtn=shared&&r
          ?'<button class="scope-choose'+(s.id===chosen?' on':'')+'" data-choose="'+g.id+'|'+group.key+'|'+s.id+'" '+
            'aria-pressed="'+(s.id===chosen?'true':'false')+'">'+(s.id===chosen?t('scopeChosen'):t('scopeChoose'))+'</button>'
          :'';
        item.innerHTML='<div class="scope-top"><span class="scope-name">'+attr(s.name)+'</span><span class="scope-mag">'+attr(s.mag)+'</span></div>'+
          '<div class="scope-row"><input type="text" id="'+id+'" value="'+attr(value)+'" aria-label="'+attr(s.name)+'" readonly>'+
          '<button class="copy-btn" data-copy="'+id+'" aria-label="'+attr(t('copyLabel'))+'" '+(r?'':'disabled')+'>⧉</button>'+chooseBtn+'</div>'+
          (r?meta(r):'')+
          (g.key==='pubg'&&r?'<div class="scope-note">'+(r.inRange?t('scopeRounded'):t('scopeClamped'))+'</div>':'')+
          (g.key!=='pubg'&&r?.clamped?'<div class="scope-note err">'+t('scopeClamped')+'</div>':'')+accHTML(r);
        card.appendChild(item);
      });
    });
    if(g.key==='valorant')note(t('valRoundNote'));
    grid.appendChild(card);
  });
  grid.querySelectorAll('[data-choose]').forEach(b=>b.addEventListener('click',()=>{
    const[gid,gkey,sid]=b.dataset.choose.split('|');
    const g=calStates().find(x=>x.id===gid);if(!g)return;
    if(!g.scopeChoice||typeof g.scopeChoice!=='object')g.scopeChoice={};
    g.scopeChoice[gkey]=sid;hasSavedConfig=false;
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
      '<button class="btn btn-ghost btn-sm" id="'+g.id+'-export-btn" aria-expanded="'+(g.exportOpen?'true':'false')+'">'+
      (g.exportOpen?t('exportHide'):t('exportShow'))+'</button>'+
      '<pre class="export-pre'+(g.exportOpen?' active':'')+'" id="'+g.id+'-export-pre" tabindex="0"></pre>';
    grid.appendChild(card);
    $(g.id+'-export-pre').textContent=exportText(g);
    $(g.id+'-export-btn').addEventListener('click',()=>{
      g.exportOpen=!g.exportOpen;
      $(g.id+'-export-pre').classList.toggle('active',g.exportOpen);
      const btn=$(g.id+'-export-btn');
      btn.textContent=g.exportOpen?t('exportHide'):t('exportShow');
      btn.setAttribute('aria-expanded',g.exportOpen?'true':'false');
    });
  });
}
function exportText(g){
  if(g.issue)return rangeMessage(g);
  const d=GAMES[g.key];
  const cfg={game:d.name,sensitivity:g.sens,dpi:g.dpi,resolution:g.resW+'x'+g.resH,
    fov:g.fov,resolutionMode:g.resolutionMode};
  if(d.launch)cfg.launchOption=d.launch;
  if(finite(g.axisScale)!==null)cfg.verticalSensitivity=g.axisScale;
  const calcs=g.scopeCalcs||{};
  const groups=scopeGroups(g);
  if(g.key==='pubg'){
    const entries={};
    groups.forEach(gr=>gr.scopes.forEach(s=>{
      const r=calcs[s.id];if(r)entries[s.name]=r.applied;
    }));
    if(Object.keys(entries).length)cfg.scopes=entries;
  }else if(groups.length){
    const list=[];
    groups.forEach(gr=>{
      const id=chosenInGroup(g,gr),c=calcs[id];
      if(!c)return;
      const entry={setting:gr.label,appliedTo:c.scope.name,value:c.zoom};
      if(gr.scopes.length>1){
        const alt={};
        gr.scopes.forEach(s=>{const r=calcs[s.id];if(r&&s.id!==id)alt[s.name]=r.zoom;});
        if(Object.keys(alt).length)entry.referenceAlternatives=alt;
      }
      list.push(entry);
    });
    if(list.length===1)cfg.scopeSetting=list[0];
    else if(list.length>1)cfg.scopeSettings=list;
  }
  return JSON.stringify(cfg,null,2);
}
function saveToConfig(){
  if(!canSave())return;
  hasSavedConfig=true;
  if(!$('toggle-export').checked){$('toggle-export').checked=true;syncAddonBodies();}
  renderExport();updateSaveBtn();toast(t('configSaved'));
}
const canSave=()=>hasConverted&&!isStale&&!calStates().some(g=>hasRawIssue(g)||(geoReady(g)&&g.issue));
function updateSaveBtn(){const b=$('save-config-btn');if(b)b.disabled=!canSave();}

/* ═════════ СИНХРОНИЗАЦИЯ ═════════ */
function readDom(){
  games.forEach(g=>{
    RAW_FIELDS.forEach(f=>{
      const el=$(g.id+RAW_SUFFIX[f]);
      if(!el||el.disabled||el.readOnly){clearRaw(g,f);return;}
      const raw=el.value;
      setRaw(g,f,raw);
      const trimmed=raw.trim(),n=Number(trimmed.replace(',','.'));
      if(trimmed!==''&&Number.isFinite(n)){
        g[f]=(f==='resW'||f==='resH'||f==='fov')?Math.round(n):n;
      }
    });
    if(GAMES[g.key].fixed){g.fov=GAMES[g.key].defaultFov;clearRaw(g,'fov');}
    if(!GAMES[g.key].modes.includes(g.resolutionMode))g.resolutionMode=GAMES[g.key].modes[0];
  });
  if(ref&&fovOn()&&fovMode()==='fov_sync'){
    ['dpi','resW','resH'].forEach(f=>{
      const el=$('ref'+RAW_SUFFIX[f]);
      if(!el||el.disabled||el.readOnly){clearRaw(ref,f);return;}
      const raw=el.value;
      setRaw(ref,f,raw);
      const trimmed=raw.trim(),n=Number(trimmed.replace(',','.'));
      if(trimmed!==''&&Number.isFinite(n))ref[f]=(f==='dpi')?n:Math.round(n);
    });
    if(GAMES[ref.key].fixed){ref.fov=GAMES[ref.key].defaultFov;clearRaw(ref,'fov');}
  }
}
function resErrorEl(g){
  const p=pfx(g);
  return $(p+'-rw')||$(p+'-res-dd')?.querySelector('.dd-input')||$(p+'-res-wait')||null;
}
function validateAll(){
  if(method()==='customMdv'&&mdvPercent()===null){$('main-mdv-percent').classList.add('error');return{msg:t('customMdvErr'),el:$('main-mdv-percent')};}
  $('main-mdv-percent').classList.remove('error');
  if(method()==='source'&&!sourceAspect(games[0]?.key))return{msg:t('sourceMethodErr')};
  if(!games.length)return{msg:t('errRes')};
  for(const g of games){
    const d=GAMES[g.key],name=d.name;
    const rp=rawProblem(g,g.id,name);
    if(rp)return rp;
    if(g===games[0]){
      const el=$(g.id+'-sens');
      if(finite(g.sens)===null||g.sens<d.range[0]||g.sens>d.range[1]||(g.sens===0&&g.key!=='pubg'))
        return{msg:name+': '+t('errSens')+' '+d.range[0]+'–'+d.range[1],el};
    }
    const de=$(g.id+'-dpi');
    if(finite(g.dpi)===null||g.dpi<100||g.dpi>25600)return{msg:name+': '+t('errDpi'),el:de};
    const fe=$(g.id+'-fov');
    if(fe&&!fe.disabled&&(finite(g.fov)===null||g.fov<d.minFov||g.fov>d.maxFov))
      return{msg:name+': '+t('errFov')+' '+d.minFov+'–'+d.maxFov,el:fe};
    const ge=geomError(g);
    if(ge)return{msg:name+': '+ge,el:resErrorEl(g)};
  }
  if(fovOn()&&fovMode()==='fov_sync'){
    const th=$('target-hfov');
    if(th.value.trim()==='')return{msg:t('targetFov')+' — '+t('errEmpty'),el:th};
    if(enteredTargetH()===null)return{msg:t('targetFov')+': 60–135',el:th};
    if(ref){
      const rp=rawProblem(ref,'ref',t('refTitle'));
      if(rp)return rp;
      if(!(ref.dpi>=100&&ref.dpi<=25600))return{msg:t('refTitle')+': '+t('errDpi'),el:$('ref-dpi')};
      const ge=geomError(ref);
      if(ge)return{msg:t('refTitle')+': '+ge,el:resErrorEl(ref)};
    }
  }
  return null;
}
function applyPlan(g,p){
  if(p.applyFov!==false){g.fov=p.fov;clearRaw(g,'fov');}
  if(p.applyRes!==false){g.resW=p.resW;g.resH=p.resH;clearRaw(g,'resW','resH');}
  if(p.applyMode!==false&&p.resolutionMode)g.resolutionMode=p.resolutionMode;
  g.options=p.options||[];
  g.plan=p;
}
function convertAll(){
  readDom();
  const bad=validateAll();
  if(bad){
    toast(bad.msg,'err');
    calStates().forEach(g=>syncAllFieldUI(g));
    if(bad.el){bad.el.classList.add('error');bad.el.focus();}
    refreshReadouts();scheduleSide();
    return;
  }
  document.querySelectorAll('input.error').forEach(e=>e.classList.remove('error'));
  const src=games[0],srcPx=src.resW*src.resH,sync=fovOn();
  const goal=currentGoalH();
  const plan=[];
  if(sync&&fovMode()==='fov_sync'&&ref){
    const p=planFovSync(ref,goal,srcPx,{autoFov:true,autoRes:true});
    if(!p){toast(t('noCandidate'),'err');return;}
    plan.push({g:ref,p});
  }
  for(const g of games.slice(1)){
    syncParticipationState(g);
    if(sync&&fovSyncParticipation(g)){
      const p=planFovSync(g,goal,srcPx);
      if(!p){toast(t('noCandidate'),'err');return;}
      plan.push({g,p});
    }else{g.options=[];g.plan=null;}
  }
  plan.forEach(({g,p})=>applyPlan(g,p));
  if(ref&&plan.some(x=>x.g===ref)){
    if(!convertSens(src,ref)){toast(t('transferFailed'),'err');return;}
    updateFovAcc(ref);refReady=true;
  }
  for(const g of games.slice(1)){
    if(!convertSens(src,g)){toast(t('transferFailed'),'err');return;}
    updateFovAcc(g);
  }
  hasConverted=true;isStale=false;hasSavedConfig=false;
  calStates().forEach(g=>{g.dirty=false;g.calDirty=false;g.scopeDirty=false;});
  updateStaleBanner();
  renderGames();renderAxis();renderScopes();renderExport();updateDpi();updateSaveBtn();
  document.querySelectorAll('.gcard').forEach(c=>{c.classList.remove('result-flash');void c.offsetWidth;c.classList.add('result-flash');});
  const warn=calStates().some(g=>g.issue&&geoReady(g));
  toast(warn?t('calcWarn'):t('convDone'),warn?'err':undefined);
}
function markStale(changed=null){
  const states=changed&&changed!==games[0]?[changed]:calStates();
  states.forEach(g=>{if(g!==games[0]){g.dirty=true;g.calDirty=true;g.scopeDirty=true;}});
  hasSavedConfig=false;
  if(!hasConverted){refreshReadouts();updateSaveBtn();return;}
  isStale=true;
  updateStaleBanner();
  updateSaveBtn();
}
function invalidateAll(){
  hasConverted=false;isStale=false;refReady=false;hasSavedConfig=false;
  updateStaleBanner();
  calStates().forEach(g=>{g.dirty=true;g.calDirty=true;g.scopeDirty=true;g.plan=null;});
}
function renderAll(){
  if(fovOn()&&fovMode()==='fov_sync'&&(!ref||ref.id!=='ref-'+games[0]?.id))cloneRef();
  if(!fovOn()||fovMode()!=='fov_sync'){ref=null;refReady=false;}
  renderGames();renderAxis();renderScopes();renderExport();
  updateDpi();updateScopeAvailability();updateFovChip();updateMethodNotes();updateSaveBtn();updateTargetV();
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
  updateTargetV();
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

/* ═════════ DPI ═════════ */
function dpiReady(g){
  if(!g)return false;
  if(hasRawIssue(g))return false;
  const d=GAMES[g.key];
  if(finite(g.dpi)===null||g.dpi<100||g.dpi>25600)return false;
  if(finite(g.sens)===null||g.sens<d.range[0]||g.sens>d.range[1]||(g.sens===0&&g.key!=='pubg'))return false;
  if(finite(g.fov)===null||g.fov<d.minFov||g.fov>d.maxFov)return false;
  return !geomError(g);
}
function updateDpi(){
  const g=games[0];if(!g)return;
  $('dpi-source-name').textContent=GAMES[g.key].name;
  const blocked=hasRawIssue(g);
  if(document.activeElement!==$('current-dpi'))
    $('current-dpi').value=(!blocked&&finite(g.dpi)!==null)?g.dpi:'';
  if(document.activeElement!==$('current-sens'))
    $('current-sens').value=(!blocked&&finite(g.sens)!==null)?num(g.sens):'';
  calcDpi();
}
function mostAccurateSens(key,ideal,dpi,fov,refCm){
  const d=GAMES[key];
  if(finite(ideal)===null||(ideal<=0&&key!=='pubg'))return ideal;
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
function calcDpi(){
  const g=games[0],out=$('dpi-result-value'),rnd=$('dpi-rounded'),a=$('dpi-accuracy'),
    df=$('dpi-cmdiff'),note=$('dpi-note'),btn=$('dpi-transfer-btn');
  out.textContent='--';out.style.color='';rnd.textContent='--';a.textContent='--';a.style.color='';df.textContent='--';
  btn.disabled=true;dpiTransfer=null;
  if(!g){note.textContent='';return;}
  note.textContent=t('dpiIdle');note.className='hint';
  const raw=$('new-dpi').value.trim(),nd=Number(raw);
  if(raw===''||!Number.isFinite(nd)||nd<100||nd>25600){$('new-dpi').classList.toggle('error',raw!=='');return;}
  $('new-dpi').classList.remove('error');
  const csRaw=$('current-sens').value.trim(),cs=Number(csRaw.replace(',','.'));
  const d=GAMES[g.key];
  if(!dpiReady(g)){note.textContent=t('dpiNeedSource');note.className='hint err';return;}
  if(csRaw===''||!Number.isFinite(cs)||cs<d.range[0]||cs>d.range[1]||(cs===0&&g.key!=='pubg'))return;
  const baseCm=M.cm360(g.key,cs,g.dpi,g.fov);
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
  dpiTransfer={dpi:nd,sens:rounded};
  btn.disabled=false;
}
function transferDpi(){
  const g=games[0];
  if(!g||!dpiTransfer||!dpiReady(g)){calcDpi();return;}
  const{dpi,sens}=dpiTransfer;
  $('new-dpi').value='';
  g.dpi=dpi;g.sens=sens;clearRaw(g,'dpi','sens');
  const di=$(g.id+'-dpi'),si=$(g.id+'-sens');
  if(di){di.value=dpi;di.classList.remove('error');}
  if(si){si.value=num(sens);si.classList.remove('error');}
  if(ref){ref.dpi=dpi;clearRaw(ref,'dpi');}
  invalidateAll();renderAll();toast(t('dpiTransferred'));
}

/* ═════════ ПРЕСЕТЫ ═════════ */
const store={
  get(k,f){try{const v=localStorage.getItem(k);return v===null?f:JSON.parse(v);}catch{return f;}},
  set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true;}catch{return false;}}
};
const PRESET_SCHEMA=23;
const PRESET_RESULTS='models-7';
const READABLE_SCHEMAS=[12,13,14,15,16,17,18,19,20,21,22,23];
function capturePreset(){
  const rawInputs={},inputErrors={};
  document.querySelectorAll('#games-grid input,#axis-grid input,#scopes-grid input').forEach(inp=>{
    if(inp.id&&!inp.readOnly&&!inp.disabled&&['number','text'].includes(inp.type)&&!inp.classList.contains('dd-input')){
      rawInputs[inp.id]=inp.value;inputErrors[inp.id]=inp.classList.contains('error');
    }
  });
  return JSON.parse(JSON.stringify({
    schema:PRESET_SCHEMA,results:PRESET_RESULTS,savedAt:new Date().toISOString(),games,ref,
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
  if(!store.set('aimsync-presets',ps)){toast(t('presetNoStore'),'err');return;}
  renderPresets();toast(t('presetSaved'));
}
function hydrateGame(raw){
  if(!raw||!Object.hasOwn(GAMES,raw.key))return null;
  const base=newGame(raw.key);
  const g={...base,...raw};
  g.id=typeof raw.id==='string'&&raw.id?raw.id:base.id;
  const legacyPart=raw.participates!==false;
  g.fovAuto=typeof raw.fovAuto==='boolean'?raw.fovAuto:legacyPart;
  g.resAuto=typeof raw.resAuto==='boolean'?raw.resAuto:legacyPart;
  g.participates=autoFovEnabled(g)||autoResolutionEnabled(g);
  g.resolutionMode=GAMES[g.key].modes.includes(raw.resolutionMode)?raw.resolutionMode:'fullscreen';
  g.options=[];g.quality=null;g.plan=null;g.scopeCalcs={};g.exportOpen=false;
  g.dirty=true;g.calDirty=true;g.scopeDirty=true;g.resolved=false;
  g.issue=null;g.sensAcc=null;g.fovH=null;g.fovV=null;
  g.axisIdeal=null;g.axisScale=null;g.axisAcc=null;
  g.raw={};
  if(raw.raw&&typeof raw.raw==='object'){
    RAW_FIELDS.forEach(f=>{
      const v=raw.raw[f];
      if(typeof v!=='string')return;
      const s=v.trim();
      if(s===''||!Number.isFinite(Number(s.replace(',','.'))))g.raw[f]=v;
    });
  }
  if(finite(g.dpi)===null)g.dpi=800;
  if(!Number.isInteger(Number(g.resW)))g.resW=1920;
  if(!Number.isInteger(Number(g.resH)))g.resH=1080;
  const d=GAMES[g.key];
  g.fov=d.fixed?d.defaultFov:Math.max(d.minFov,Math.min(d.maxFov,Math.round(Number(g.fov))||d.defaultFov));
  if(d.fixed)delete g.raw.fov;
  g.scopeChoice={};
  const groups=scopeGroups(g);
  if(raw.scopeChoice&&typeof raw.scopeChoice==='object'){
    groups.forEach(gr=>{
      const id=raw.scopeChoice[gr.key];
      if(gr.scopes.some(s=>s.id===id))g.scopeChoice[gr.key]=id;
    });
  }else if(typeof raw.chosenScope==='string'){
    groups.forEach(gr=>{if(gr.scopes.some(s=>s.id===raw.chosenScope))g.scopeChoice[gr.key]=raw.chosenScope;});
  }
  if(geomError(g)&&!rawIssue(g,'resW')&&!rawIssue(g,'resH')){g.resW=1920;g.resH=1080;}
  return g;
}
function revalidateResult(g){
  const s=finite(g.sens);
  if(s===null){g.resolved=false;g.sensAcc=null;return false;}
  const rounded=roundSens(g.key,s);
  const exact=finite(g.idealSens)!==null?Number(g.idealSens):rounded;
  const issue=rangeIssue(g.key,exact,rounded);
  g.sens=rounded;g.issue=issue;
  const cm=M.cm360(g.key,rounded,g.dpi,g.fov);
  g.actualCm=cm>0?cm:null;
  const ideal=finite(g.idealCm);
  g.sensAcc=(!issue&&ideal!==null&&ideal>0&&cm>0)?valueAccuracy(ideal,cm):null;
  g.resolved=!issue;
  return !issue;
}
function normalizePreset(p){
  if(!p||typeof p!=='object'||!Array.isArray(p.games)||!p.games.length||p.games.length>maxGames)return null;
  const schema=Number(p.schema??p.version??0);
  if(!READABLE_SCHEMAS.includes(schema))return null;
  const list=p.games.map(hydrateGame);
  if(list.some(g=>!g))return null;
  const c=p.controls||{},radios=c.radios||{},toggles=c.toggles||{};
  let m=c.method||radios['main-method']||'linear100';
  if(m==='mdhReference')m=(c.mdhReference==='4:3')?'mdh75':'linear100';
  if(!['360','md0','mdh75','linear100','mdv100','source','customMdv'].includes(m))m='linear100';
  const controls={
    method:m,
    fovMode:(c.fovMode||radios['fov-sync-mode'])==='sync_view'?'sync_view':'fov_sync',
    fovOn:c.fovOn!==undefined?!!c.fovOn:!!toggles['toggle-sync-fov'],
    target:String(c.target??c.targetHfov??'103'),
    mdv:String(c.mdv??c.mainMdvPercent??'100'),
    axis:c.axis!==undefined?!!c.axis:!!toggles['toggle-axis-calib'],
    scopes:(c.scopes!==undefined?!!c.scopes:!!toggles['toggle-scopes'])&&m!=='360',
    dpi:c.dpi!==undefined?!!c.dpi:!!toggles['toggle-dpi-calculator'],
    export:c.export!==undefined?!!c.export:!!toggles['toggle-export'],
    lang:['ru','en'].includes(c.lang||c.language)?(c.lang||c.language):lang,
    theme:['dark','light'].includes(c.theme)?c.theme:(document.documentElement.getAttribute('data-theme')||'dark'),
    hints:typeof c.hints==='boolean'?c.hints:hintsOn
  };
  const compatible=schema===PRESET_SCHEMA&&String(p.results??'')===PRESET_RESULTS;
  const want=compatible&&!!p.flags?.hasConverted;
  let reference=null;
  const rawRef=p.ref||p.reference;
  if(rawRef&&Object.hasOwn(GAMES,rawRef.key)){
    reference=hydrateGame({...rawRef,id:'ref-'+list[0].id});
    if(reference){
      reference.originalSourceId=list[0].id;
      reference.fovAuto=true;reference.resAuto=true;reference.participates=true;
      if(!want||finite(rawRef.sens)===null){reference.sens=null;reference.resolved=false;}
    }
  }
  if(controls.fovOn&&controls.fovMode==='fov_sync'&&!reference)
    reference={...list[0],id:'ref-'+list[0].id,originalSourceId:list[0].id,sens:null,raw:{},
      fovAuto:true,resAuto:true,participates:true,resolved:false,scopeChoice:{}};
  const anyRaw=[...list,...(reference?[reference]:[])].some(g=>hasRawIssue(g));
  const restore=want&&!anyRaw;
  return{
    games:list,ref:reference,controls,restore,
    flags:{hasConverted:restore,isStale:restore?!!p.flags?.isStale:false,
      refReady:restore?!!p.flags?.refReady:false,hasSavedConfig:restore?!!p.flags?.hasSavedConfig:false},
    rawInputs:p.rawInputs||{},inputErrors:p.inputErrors||{},
    exportPreviews:restore?(p.exportPreviews||[]):[],
    dpiState:p.dpiState||null,ui:p.ui||null
  };
}
function loadPreset(raw){
  const p=normalizePreset(raw);
  if(!p){toast(t('presetBad'),'err');return;}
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
  document.querySelectorAll('.lang-btn').forEach(b=>{
    const on=b.dataset.lang===lang;
    b.classList.toggle('active',on);b.setAttribute('aria-pressed',on?'true':'false');
  });
  applyTheme(c.theme);
  hintsOn=c.hints;store.set('aimsync-hints',hintsOn);
  document.body.classList.toggle('hints-off',!hintsOn);
  $('hints-toggle').classList.toggle('on',hintsOn);
  $('hints-toggle').setAttribute('aria-pressed',hintsOn?'true':'false');
  syncAddonBodies();applyLang();
  Object.entries(p.rawInputs).forEach(([id,v])=>{
    const inp=$(id);
    if(inp&&!inp.readOnly&&!inp.disabled&&typeof v==='string')inp.value=v;
  });
  readDom();
  let dropped=0;
  if(hasConverted){
    games.slice(1).forEach(g=>{
      if(!revalidateResult(g))dropped++;
      else{g.dirty=false;g.calDirty=false;g.scopeDirty=false;updateFovAcc(g);}
    });
    if(games[0]){games[0].dirty=false;games[0].calDirty=false;games[0].scopeDirty=false;}
    if(ref){
      if(revalidateResult(ref)){ref.dirty=false;ref.calDirty=false;ref.scopeDirty=false;updateFovAcc(ref);}
      else{dropped++;refReady=false;}
    }
    if(dropped)hasSavedConfig=false;
  }
  Object.entries(p.inputErrors).forEach(([id,err])=>{const inp=$(id);if(inp)inp.classList.toggle('error',!!err);});
  updateStaleBanner();
  if(p.dpiState){
    $('current-sens').value=p.dpiState.currentSens??'';
    $('new-dpi').value=p.dpiState.newDpi??'';
  }
  renderGames();refreshReadouts();renderAxis();renderScopes();renderExport();updateDpi();updateSaveBtn();
  p.exportPreviews.forEach(e=>{
    const g=games.find(x=>x.id===e.id);if(!g)return;
    g.exportOpen=!!e.open;
    const pre=$(g.id+'-export-pre'),btn=$(g.id+'-export-btn');
    if(pre&&!hasSavedConfig){pre.textContent=e.text;pre.classList.toggle('active',g.exportOpen);}
    if(btn){btn.textContent=g.exportOpen?t('exportHide'):t('exportShow');
      btn.setAttribute('aria-expanded',g.exportOpen?'true':'false');}
  });
  const tab=document.querySelector('.tab-btn[data-tab="'+(p.ui?.tab||'converter')+'"]');if(tab)tab.click();
  (p.ui?.scrolls||[]).forEach(s=>{const el=$(s.id);if(el)el.scrollLeft=Number(s.left)||0;});
  window.scrollTo(Number(p.ui?.pageX)||0,Number(p.ui?.pageY)||0);
  renderPresets();
  if(!hasConverted)toast(t('presetNeedSync'));
  else if(dropped)toast(t('presetRevalidated'),'err');
  else toast(t('presetLoaded'));
}
function renderPresets(){
  const list=$('presets-list'),ps=store.get('aimsync-presets',[]);list.innerHTML='';
  ps.forEach((p,i)=>{
    const w=document.createElement('div');w.className='preset-chip';
    const b=document.createElement('button');b.className='preset-btn';
    b.textContent=Array.isArray(p.games)?p.games.map(g=>GAMES[g.key]?.name||'?').join(' → '):t('presetBad');
    b.addEventListener('click',()=>loadPreset(p));
    const x=document.createElement('button');x.className='preset-btn preset-del';x.textContent='✕';
    x.setAttribute('aria-label',t('presetDeleted'));
    x.addEventListener('click',e=>{e.stopPropagation();ps.splice(i,1);
      if(!store.set('aimsync-presets',ps)){toast(t('presetNoStore'),'err');return;}
      renderPresets();toast(t('presetDeleted'));});
    w.append(b,x);list.appendChild(w);
  });
}

/* ═════════ ИМПОРТ ═════════ */
const IMPORT_SKIP=/zoom|y_scale|vertical|ads|aim|tail|scope|optic|multiplier|ratio|windows|pointer|rawinput|raw_input|accel|sensitivity_y|cl_fovscale|fovscale/i;
function stripComment(line){
  return line.replace(/\/\/.*$/,'').replace(/#.*$/,'').replace(/;.*$/,'').trim();
}
function numOf(str){
  const m=String(str).match(/-?\d+(?:[.,]\d+)?/);
  if(!m)return null;
  const n=Number(m[0].replace(',','.'));
  return Number.isFinite(n)?n:null;
}
function openImport(){
  lastFocus=document.activeElement;
  $('import-modal').classList.add('active');
  $('import-textarea').value='';$('import-file').value='';
  $('import-preview').classList.remove('active');$('import-preview').innerHTML='';
  $('import-apply').style.display='none';parsedImport=null;
  setTimeout(()=>$('import-textarea').focus(),0);
}
function closeImport(){
  $('import-modal').classList.remove('active');
  parsedImport=null;
  if(lastFocus&&document.contains(lastFocus))lastFocus.focus();
  lastFocus=null;
}
function parseImport(){
  const text=$('import-textarea').value;
  const p={sens:null,dpi:null,fov:null,resW:null,resH:null,mode:null};
  let skipped=0;
  const lines=text.split(/\r?\n/);
  for(const rawLine of lines){
    const line=stripComment(rawLine);
    if(!line)continue;
    const l=line.toLowerCase();
    let used=false;
    if(p.resW===null){
      const m=line.match(/(\d{3,5})\s*[x×*]\s*(\d{3,5})/i);
      if(m){p.resW=+m[1];p.resH=+m[2];used=true;}
    }
    if(p.dpi===null&&/\bdpi\b/i.test(l)){
      const n=numOf(line.replace(/.*dpi["'\s:=]*/i,''));
      if(n!==null){p.dpi=Math.round(n);used=true;}
    }
    if(p.fov===null&&/\bfov\b/i.test(l)&&!IMPORT_SKIP.test(l)){
      const n=numOf(line.replace(/.*fov["'\s:=]*/i,''));
      if(n!==null){p.fov=n;used=true;}
    }
    if(p.sens===null&&/sens/i.test(l)&&!IMPORT_SKIP.test(l)&&!/^\s*\d+\s*[x×*]/.test(l)){
      const n=numOf(line.replace(/.*sens\w*["'\s:=]*/i,''));
      if(n!==null){p.sens=n;used=true;}
    }
    if(p.mode===null){
      if(/black|полос/i.test(l)){p.mode='black_bars';used=true;}
      else if(/stretch|gpu/i.test(l)){p.mode='gpu_scaling';used=true;}
      else if(/fullscreen|полноэкран/i.test(l)){p.mode='fullscreen';used=true;}
    }
    if(!used)skipped++;
  }
  const g=games.find(x=>x.id===importTarget);
  const d=g?GAMES[g.key]:null;
  const notes=[];
  if(d){
    if(p.fov!==null&&!d.fixed){
      const clamped=Math.max(d.minFov,Math.min(d.maxFov,Math.round(p.fov)));
      if(clamped!==p.fov){p.fov=clamped;notes.push(t('importClamped')+' '+d.minFov+'–'+d.maxFov);}
    }else if(p.fov!==null&&d.fixed){p.fov=null;}
    if(p.dpi!==null&&(p.dpi<100||p.dpi>25600)){p.dpi=null;notes.push(t('importDpiBad'));}
    if(p.sens!==null&&(p.sens<d.range[0]||p.sens>d.range[1]))notes.push(t('importSensBad')+' '+d.range[0]+'–'+d.range[1]);
    if(p.resW!==null){
      const mode=p.mode&&d.modes.includes(p.mode)?p.mode:(g.resolutionMode||'fullscreen');
      if(geomError({...g,resolutionMode:mode},p.resW,p.resH))notes.push(t('importResBad'));
    }
    if(p.mode&&!d.modes.includes(p.mode))p.mode=null;
  }
  parsedImport=p;
  const has=Object.values(p).some(v=>v!==null);
  const prev=$('import-preview');
  if(!has){
    prev.innerHTML='<div class="ip-bad">'+attr(t('importFailed'))+'</div>';
    prev.classList.add('active');$('import-apply').style.display='none';return;
  }
  const row=(label,value)=>'<div class="ip-row"><span>'+attr(label)+'</span><b>'+attr(value)+'</b></div>';
  prev.innerHTML='<div style="font-weight:700;margin-bottom:6px">'+attr(t('importPreview'))+'</div>'+
    (p.sens!==null?row(t('sensitivity'),num(p.sens)):'')+
    (p.dpi!==null?row('DPI',num(p.dpi)):'')+
    (p.fov!==null?row('FOV',num(p.fov)):'')+
    (p.resW!==null?row(t('resolution'),p.resW+'×'+p.resH):'')+
    (p.mode!==null?row(t('resMode'),p.mode==='black_bars'?t('bb'):p.mode==='gpu_scaling'?t('stretched'):t('fullscreen')):'')+
    (skipped?'<div class="ip-note">'+attr(t('importIgnored'))+' '+skipped+'</div>':'')+
    notes.map(n=>'<div class="ip-note">'+attr(n)+'</div>').join('');
  prev.classList.add('active');
  $('import-apply').style.display='inline-flex';
}
function applyImport(){
  const g=games.find(x=>x.id===importTarget);if(!g||!parsedImport)return;
  const p=parsedImport,d=GAMES[g.key];
  if(p.sens!==null){g.sens=p.sens;clearRaw(g,'sens');}
  if(p.dpi!==null){g.dpi=p.dpi;clearRaw(g,'dpi');}
  if(p.fov!==null&&!d.fixed){g.fov=Math.max(d.minFov,Math.min(d.maxFov,Math.round(p.fov)));clearRaw(g,'fov');}
  if(p.resW!==null){g.resW=p.resW;g.resH=p.resH;clearRaw(g,'resW','resH');}
  if(p.mode&&d.modes.includes(p.mode))g.resolutionMode=p.mode;
  if(geomError(g)&&!rawIssue(g,'resW')&&!rawIssue(g,'resH')){g.resW=1920;g.resH=1080;}
  g.quality=null;g.options=[];g.plan=null;
  closeImport();invalidateAll();renderAll();
}
function trapModalFocus(e){
  const box=$('import-modal').querySelector('.modal-box');
  const nodes=[...box.querySelectorAll('button,input,textarea,select,[tabindex]:not([tabindex="-1"])')]
    .filter(n=>!n.disabled&&n.offsetParent!==null);
  if(!nodes.length)return;
  const first=nodes[0],last=nodes[nodes.length-1];
  if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
  else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
}

/* ═════════ КОНФИГИ ═════════ */
const CONFIGS=[
  {nick:'skinpi',cat:'streamer',pinned:true,king:true,game:'cs2',
   sens:1.32,dpi:800,fov:90,resW:1280,resH:960,
   advanced:[{label:'Zoom',value:1}]},
  {nick:'skinpi',cat:'streamer',pinned:true,king:true,game:'pubg',
   sens:35,dpi:800,fov:100,resW:1728,resH:1080,
   advanced:[
     {label:'Vertical Sens',value:1},
     {label:'Aim Sens',value:35},
     {label:'ADS Sens',value:35},
     {label:'2× Sens',value:35},
     {label:'3× Sens',value:35},
     {label:'4× Sens',value:35},
     {label:'6× Sens',value:35},
     {label:'8× Sens',value:35},
     {label:'15× Sens',value:35}
   ]}
];
let cfgCat='all';
const cfgAdvancedOpen=new Set();
const cfgKey=c=>c.nick+'::'+c.game;
function cfgSort(arr,sort){
  return arr.slice().sort((a,b)=>{
    const pa=a.pinned?1:0,pb=b.pinned?1:0;
    if(pa!==pb)return pb-pa;
    if(sort==='game')return a.game.localeCompare(b.game)||a.nick.localeCompare(b.nick);
    if(sort==='sens')return(b.sens*b.dpi-a.sens*a.dpi)||a.nick.localeCompare(b.nick);
    return a.nick.localeCompare(b.nick)||a.game.localeCompare(b.game);
  });
}
function renderCfgCats(){
  const cats=[['all',t('catAll')],['pro',t('catPro')],['streamer',t('catStreamer')],['blogger',t('catBlogger')],['user',t('catUser')]];
  $('cfg-cats').innerHTML=cats.map(([k,label])=>{
    const n=k==='all'?CONFIGS.length:CONFIGS.filter(c=>c.cat===k).length;
    return '<button class="chip-btn'+(cfgCat===k?' on':'')+'" data-cat="'+k+'" aria-pressed="'+(cfgCat===k?'true':'false')+'">'+
      attr(label)+' · '+n+'</button>';
  }).join('');
  $('cfg-cats').querySelectorAll('[data-cat]').forEach(b=>b.addEventListener('click',()=>{
    cfgCat=b.dataset.cat;renderCfgCats();renderConfigs();}));
}
function renderConfigs(){
  const q=$('cfg-search').value.trim().toLowerCase(),gf=$('cfg-game-filter').value,sort=$('cfg-sort').value;
  const arr=cfgSort(CONFIGS.filter(c=>
    (cfgCat==='all'||c.cat===cfgCat)&&(!q||c.nick.toLowerCase().includes(q))&&(gf==='all'||c.game===gf)),sort);
  const grid=$('cfg-grid');grid.innerHTML='';
  if(!arr.length){
    grid.innerHTML='<div class="cfg-empty"><div class="ico" aria-hidden="true">👑</div>'+
      '<div class="ttl">'+attr(t('cfgEmpty'))+'</div><div class="sub">'+attr(t('cfgEmptyHint'))+'</div></div>';
    return;
  }
  const label={pro:t('catPro'),streamer:t('catStreamer'),blogger:t('catBlogger'),user:t('catUser')};
  arr.forEach((c,i)=>{
    const id=cfgKey(c),adv=c.advanced||[],open=cfgAdvancedOpen.has(id);
    const card=document.createElement('div');
    card.className='cfg-card'+(c.pinned?' pinned':'');
    card.style.animationDelay=(i*40)+'ms';
    const crown=c.king?'<span class="cfg-crown" title="'+attr(t('cfgPinned'))+'" aria-hidden="true">👑</span>':'';
    const tags='<span class="cfg-tag '+c.cat+'">'+attr(label[c.cat])+'</span>'+
      (c.king?'<span class="cfg-tag king">'+attr(t('cfgKing'))+'</span>':'');
    card.innerHTML=
      '<div class="cfg-nick"><span class="cfg-nick-name">'+crown+attr(c.nick)+'</span>'+
      '<span class="cfg-tags">'+tags+'</span></div>'+
      '<div class="cfg-game">'+attr(GAMES[c.game].name)+'</div>'+
      '<div class="cfg-stats">'+
        '<span>Sens <b>'+num(c.sens)+'</b></span>'+
        '<span>DPI <b>'+num(c.dpi)+'</b></span>'+
        '<span>FOV <b>'+num(c.fov)+'</b></span>'+
        '<span>'+attr(t('cfgAspect'))+' <b>'+aspectLabel(c.resW,c.resH)+'</b></span>'+
        '<span class="full">'+attr(t('resolution'))+' <b>'+c.resW+'×'+c.resH+'</b></span>'+
      '</div>'+
      (adv.length
        ?'<button class="cfg-adv-btn'+(open?' on':'')+'" data-adv="'+attr(id)+'" aria-expanded="'+(open?'true':'false')+'">'+
          (open?'▾ ':'▸ ')+attr(t(open?'cfgAdvancedHide':'cfgAdvancedShow'))+' · '+adv.length+'</button>'+
         '<div class="cfg-adv'+(open?' active':'')+'">'+
          adv.map(a=>'<div class="cfg-adv-row"><span>'+attr(a.label)+
            '</span><b>'+num(a.value)+'</b></div>').join('')+'</div>'
        :'')+
      '<div class="cfg-note">'+attr(t('cfgNote'))+'</div>'+
      '<button class="btn btn-ghost cfg-load">'+attr(t('cfgLoad'))+'</button>';
    card.querySelector('[data-adv]')?.addEventListener('click',()=>{
      if(cfgAdvancedOpen.has(id))cfgAdvancedOpen.delete(id);else cfgAdvancedOpen.add(id);
      renderConfigs();
    });
    card.querySelector('.cfg-load').addEventListener('click',()=>{
      const g=games[0];if(!g)return;
      const d=GAMES[c.game];
      Object.assign(g,{
        key:c.game,sens:c.sens,dpi:c.dpi,
        fov:d.fixed?d.defaultFov:c.fov,
        resW:c.resW,resH:c.resH,
        resolutionMode:'fullscreen',
        fovAuto:true,resAuto:true,participates:true,
        raw:{},quality:null,options:[],scopeCalcs:{},scopeChoice:{},plan:null
      });
      if(geomError(g)){g.resW=1920;g.resH=1080;}
      cloneRef();invalidateAll();renderAll();
      document.querySelector('.tab-btn[data-tab="converter"]').click();
      toast(t('cfgLoaded')+' · '+t('cfgLoadedOnly'));
    });
    grid.appendChild(card);
  });
}

/* ═════════ ДОКУМЕНТАЦИЯ ═════════ */
const HELP_MAP={
  methods:['methods','methods'],monitor:['interface','aspect'],fovsync:['locks','fov'],
  resmode:['games','resolution'],axis:['axis','axis'],scopes:['scopes','scopes'],
  dpi:['dpi','dpi'],export:['export','ingame'],games:['games','games']
};
function docs(){
  const RU={guide:[
['start','Быстрый старт',`<ol><li>В карточке <b>Источник</b> выбери игру и впиши её реальные настройки.</li>
<li>Добавь цели кнопкой <b>+ Добавить игру</b>.</li><li>Выбери <b>метод переноса</b>.</li>
<li>Включи <b>Синхронизацию FOV</b> и настрой замочки у полей цели.</li>
<li>Нажми <b>Синхронизировать</b> или Enter.</li></ol>
<div class="callout ok"><b>Важно.</b> Пока расчёт не выполнен, поля результатов пустые. После любой правки результат помечается устаревшим. Сообщения об ошибках показываются всегда, даже при выключенных подсказках.</div>`],
['interface','Интерфейс и подсказки',`<p>Значок <code>i</code> открывает выбор <b>Руководство</b> или <b>Теория</b>. <b>Enter</b> — синхронизировать, <b>Del</b> — сбросить.</p>
<p>Информационный блок показывает пять величин: см/360, дюймы/360, Видимый FOV, Real H-FOV и Real V-FOV. Все числа полными цифрами.</p>
<h4>Клавиатура</h4>
<ul><li>Списки открываются по <code>Enter</code>, <code>Space</code> или <code>↓</code>.</li>
<li><code>↑</code> / <code>↓</code> — переход по вариантам, <code>Home</code> / <code>End</code> — к первому и последнему.</li>
<li>Первая буква названия跳到 соответствующему варианту, <code>Esc</code> закрывает список.</li>
<li>В окне импорта <code>Tab</code> ходит по кругу, <code>Esc</code> закрывает окно и возвращает фокус.</li></ul>`],
['fovtypes','Три разных FOV',`<table><tr><th>Величина</th><th>Что это</th><th>Где используется</th></tr>
<tr><td><b>Внутриигровой FOV</b></td><td>число в настройках игры: CS2 — 90, Valorant — 103, Rust и Apex — значение ползунка</td><td>см/360°, экспорт конфига</td></tr>
<tr><td><b>Real H-FOV / Real V-FOV</b></td><td>рассчитанные углы обзора</td><td>FOV Sync, точность, перенос чувствительности</td></tr>
<tr><td><b>Видимый FOV</b></td><td>угол фактически видимой картинки</td><td>информационный блок</td></tr></table>
<div class="callout"><b>Пример.</b> CS2 с внутриигровыми 90° при 4:3 даёт Real H-FOV ровно 90°, а при 16:9 — около 106.26°.</div>`],
['locks','Замочки FOV и разрешения',`<ul><li>🔒 <b>АВТО</b> — параметр подбирает сайт, поле только для чтения.</li>
<li>🔓 <b>ВРУЧНУЮ</b> — значение вводите вы, сайт его не меняет.</li>
<li>🔒 <b>ФИКС</b> — рычага у игры нет, замок не нажимается.</li></ul>
<table><tr><th>FOV</th><th>Разрешение</th><th>Что делает сайт</th></tr>
<tr><td>🔒</td><td>🔒</td><td>подбирает FOV, при промахе больше 1° подключает разрешение</td></tr>
<tr><td>🔒</td><td>🔓</td><td>оставляет ваше разрешение и подбирает только FOV</td></tr>
<tr><td>🔓</td><td>🔒</td><td>оставляет ваш FOV и подбирает только разрешение</td></tr>
<tr><td>🔓</td><td>🔓</td><td>не участвует в FOV Sync</td></tr></table>
<div class="callout ok"><b>Пусто до расчёта.</b> Если замок стоит в АВТО и игра позволяет менять этот параметр, поле остаётся пустым с подписью «После расчёта». У CS2 и Valorant внутриигровой FOV фиксирован и виден всегда.</div>`],
['quality','Качества разрешения',`<p>Когда геометрия уже верна, разрешение становится <b>выбором качества</b>. Список качеств выдаётся и на 16:9, и на любом другом отношении сторон — аспект не меняется, поэтому Real H-FOV остаётся тем же.</p>
<table><tr><th>Класс</th><th>Примеры на 16:9</th></tr>
<tr><td>До FHD</td><td>1152×648 · 1280×720 · 1920×1080</td></tr>
<tr><td>До 2K / QHD+ / 4K</td><td>2560×1440 · 3200×1800 · 3840×2160</td></tr>
<tr><td>5K / 8K / выше</td><td>5120×2880 · 7680×4320 · 10240×5760</td></tr></table>
<p><b>★ Рекомендуемое</b> — вариант с числом пикселей, ближайшим к источнику.</p>`],
['ceiling','Потолок обзора',`<p>У <b>Apex</b>, <b>Rust</b> и <b>Valorant</b> разрешение не может <b>увеличить</b> горизонтальный обзор. Максимум — то, что даёт ползунок на мониторе 16:9.</p>
<div class="callout ok">Если целевой H-FOV выше потолка, подбор разрешения не запускается: применяется максимум ползунка, а в карточке появляется короткая пометка.</div>`],
['stale','Что считается устаревшим',`<p>Правка поля помечает устаревшими только те карточки, которых она касается. Баннер перечисляет их по роли, а сама карточка получает жёлтую рамку и метку <b>УСТАРЕЛО</b>.</p>
<p>Остальные карточки продолжают показывать действующие числа. «Сохранить в конфиг» остаётся заблокированным до синхронизации.</p>`],
['empty','Пустые поля',`<p>Стёртое вручную поле <b>остаётся пустым</b>, подсвечивается красным и требует заполнения. Синхронизация блокируется, курсор ставится в проблемное поле. Ввод в соседнем поле не пересобирает карточку.</p>
<div class="callout"><b>Пустое значение никогда не показывается как 0.</b></div>`],
['methods','Метод переноса',`<table><tr><th>Метод</th><th>Что совпадает</th></tr>
<tr><td>360° Distance</td><td>Физическая дистанция оборота; прицелы закрыты.</td></tr>
<tr><td>MD 0%</td><td>Скорость в центре экрана.</td></tr>
<tr><td>MDH 75%</td><td>75% ширины 16:9.</td></tr>
<tr><td>MDH 100%</td><td>Край экрана 16:9.</td></tr>
<tr><td>MDV 100%</td><td>Вертикаль на 100% высоты.</td></tr>
<tr><td>Метод источника</td><td>CS2 → 4:3, Valorant и PUBG → 16:9.</td></tr>
<tr><td>Пользовательский MDV</td><td>Любая вертикальная точка 0–500%.</td></tr></table>`],
['fovsync','FOV Sync · порядок подбора',`<ol><li><b>Ползунок FOV при 16:9.</b></li>
<li><b>Допуск 1°.</b> Геометрия принята — разрешение остаётся выбором качества.</li>
<li><b>Проверка потолка.</b> Выше максимума игры разрешение не подключается.</li>
<li><b>Разрешение.</b> Иначе подключается подбор в пределах, которые игра позволяет.</li>
<li><b>Ближайшее достижимое.</b> Помечается как приближённое.</li></ol>
<p>Подбор FOV идёт по сетке ползунка игры — целыми значениями во всех играх.</p>`],
['syncview','FOV источника',`<p>Цель берётся из фактического обзора источника. Замочки, потолок и порядок подбора работают так же.</p>`],
['accuracy','Что с чем сравнивается',`<p><b>Точность переноса чувствительности</b> — одно число: идеальная см/360 против полученной после округления до шага игры.</p>
<table><tr><th>Режим</th><th>Эталон H</th><th>Эталон V</th></tr>
<tr><td>FOV Sync</td><td>введённый целевой H-FOV</td><td>V из этого H на 16:9</td></tr>
<tr><td>FOV источника</td><td>Real H-FOV источника</td><td>Real V-FOV источника</td></tr></table>
<p>В блоке осей — <b>точность синхронизации множителя</b>, в блоке прицелов — <b>точность синхронизации</b>.</p>`],
['axis','Синхронизация осей',`<ul><li><b>CS2</b> — <code>sensitivity_y_scale</code>, 0.1–2.</li>
<li><b>PUBG</b> — Vertical Sensitivity, 0–2.</li>
<li><b>Valorant</b> и <b>Apex</b> — настройки нет.</li>
<li><b>Rust</b> — настройка есть, расчёт не выполняется.</li></ul>`],
['scopes','Синхронизация прицелов',`<p>Прицелы сгруппированы по <b>независимым настройкам игры</b>. Выбор внутри группы не влияет на другие группы.</p>
<table><tr><th>Игра</th><th>Группы настроек</th><th>Диапазон · шаг</th></tr>
<tr><td>CS2</td><td>одна: <code>zoom_sensitivity_ratio</code></td><td>0.01–3 · 0.0000001</td></tr>
<tr><td>Valorant</td><td>две: ADS и Scoped</td><td>0.01–10 · 0.001</td></tr>
<tr><td>PUBG</td><td>отдельная сенса на каждый прицел</td><td>0–100 · 1</td></tr></table>
<div class="callout ok">Если у группы одна настройка на несколько прицелов, значения для остальных остаются справочными. В экспорт попадает выбранное значение и справочные альтернативы.</div>
<div class="callout"><b>Apex и Rust.</b> Множители прицелов не рассчитаны, блок закрыт.</div>`],
['dpi','Калькулятор DPI',`<p>Работает <b>только с источником</b>. База — <b>введённая</b> чувствительность, а не округлённая до шага игры.</p>`],
['import','Импорт конфига',`<p>Вставь строки или выбери файл. Комментарии <code>//</code>, <code>#</code> и <code>;</code> отбрасываются, пустые строки игнорируются.</p>
<p>Распознаются чувствительность, DPI, FOV, разрешение и режим отображения. Строки про прицелы, ADS, вертикаль, ускорение и указатель Windows намеренно пропускаются — они не относятся к основному переносу.</p>
<div class="callout ok">Перед применением видно, что распознано, сколько строк пропущено и что будет приведено к правилам игры: FOV к диапазону, DPI к 100–25600, разрешение к правилам выбранного режима.</div>`],
['export','Экспорт конфигурации',`<p>Файл собирается после «Сохранить в конфиг» и содержит только то, что действительно рассчитано.</p>
<ul><li>Основные: игра, чувствительность, DPI, разрешение, внутриигровой FOV, режим отображения.</li>
<li>Apex: параметр запуска.</li><li>Оси: вертикальная чувствительность, если она рассчитана.</li>
<li><b>Valorant:</b> <code>scopeSettings</code> — по записи на каждую группу, ADS и Scoped отдельно.</li>
<li><b>CS2:</b> <code>scopeSetting</code> с выбранным прицелом и справочными альтернативами.</li>
<li><b>PUBG:</b> <code>scopes</code> — значение на каждый прицел.</li></ul>`],
['presets','Пресеты',`<p>Пресет хранит игры, REFERENCE с его посчитанной чувствительностью, состояния обоих замков, <b>выбор прицела в каждой группе</b>, метод, сырые значения полей, ошибки, состояние DPI, раскрытые конфиги, вкладку и прокрутку.</p>
<div class="callout ok">Версия структуры и поколение моделей разделены: правка диапазонов не обесценивает сохранённые результаты — они перепроверяются при загрузке.</div>`],
['configs','Конфиги · skinpi',`<p>В базе только <b>skinpi</b>: CS2 и PUBG. Корона и красный тег <b>KING</b>, всегда первый в любой категории и при любой сортировке.</p>
<div class="callout king"><b>Что переносится.</b> Только DPI, разрешение, FOV и чувствительность.</div>`],
['games','Игры и режимы',`<ul><li><b>CS2</b> — Fullscreen и Black Bars; FOV фиксирован 90°.</li>
<li><b>Valorant</b> — Fullscreen только 16:9, Stretched 1.45 … 16:9, Black Bars; FOV фиксирован 103°.</li>
<li><b>PUBG</b> — только точные 16:9 или 16:10.</li>
<li><b>Apex</b> — проверенные правила разрешений, обязателен параметр запуска.</li>
<li><b>Rust</b> — растянутое разрешение сужает горизонтальную геометрию обзора.</li></ul>
<div class="callout ok"><b>Apex · параметр запуска.</b> <code>+mat_letterbox_aspect_min 1.0</code></div>
<h4>Чувствительность</h4>
<table><tr><th>Игра</th><th>Диапазон</th><th>Шаг</th></tr>
<tr><td>CS2</td><td>0.0001 – 100</td><td>0.000001</td></tr>
<tr><td>Valorant</td><td>0.01 – 10</td><td>0.001</td></tr>
<tr><td>PUBG</td><td>0 – 100</td><td>1</td></tr>
<tr><td>Apex Legends</td><td>0.2 – 20</td><td>0.01</td></tr>
<tr><td>Rust</td><td>0.0001 – 9999999</td><td>0.0001</td></tr></table>`],
['faq','Частые вопросы',`<h4>Почему у Valorant две группы прицелов?</h4><p>ADS и Scoped — разные настройки в игре.</p>
<h4>Почему поле пустое до синхронизации?</h4><p>Замок стоит в АВТО, значит значение подбирает сайт.</p>
<h4>Почему качества есть даже на 16:9?</h4><p>Аспект фиксирован, но размер картинки — нет.</p>
<h4>Почему баннер перечисляет не все карточки?</h4><p>Устарели только те, которых коснулась правка.</p>`]
],theory:[
['sens','Чувствительность и движок',`<table><tr><th>Игра</th><th>Модель</th></tr>
<tr><td>CS2 / Apex</td><td>yaw 0.022°</td></tr><tr><td>Valorant</td><td>yaw 0.07°</td></tr>
<tr><td>PUBG</td><td>экспонента: +50 делит дистанцию на 10</td></tr>
<tr><td>Rust</td><td>обратно пропорциональна sens · DPI · внутриигровому FOV</td></tr></table>`],
['cm360','см/360',`<div class="formula">см/360 = 914.4 / (S · DPI · yaw)
PUBG:  K · b^(25 − S) / (DPI · F/103)
Rust:  609600 / (S · DPI · F)</div>
<p><code>F</code> — всегда внутриигровое значение FOV. Разрешение в формулы не входит.</p>`],
['dpi','DPI и eDPI',`<p>Смена DPI вдвое требует деления чувствительности вдвое.</p>`],
['fov','Внутриигровой FOV против Real H/V',`<div class="formula">H = 2·atan( tan(V/2) · aspect )
V = 2·atan( tan(H/2) / aspect )</div>
<table><tr><th>Игра</th><th>Что задаёт ползунок</th><th>Потолок H</th></tr>
<tr><td>CS2</td><td>горизонталь 90° при 4:3</td><td>нет</td></tr>
<tr><td>Valorant</td><td>горизонталь 103° при 16:9</td><td>103°</td></tr>
<tr><td>PUBG</td><td>точную горизонталь</td><td>значение ползунка</td></tr>
<tr><td>Apex</td><td>настройку через cl_fovScale</td><td>H ползунка при 16:9</td></tr>
<tr><td>Rust</td><td>точную вертикаль</td><td>H ползунка при 16:9</td></tr></table>`],
['ceiling','Формула потолка',`<div class="formula">Apex: H = min( hFromV(V, aspect), hFromV(V, 16/9) )
Rust: H = min( hFromV(FOV, aspect), hFromV(FOV, 16/9) )</div>`],
['aspect','Соотношение сторон',`<div class="formula">V_эталон = 2·atan( tan(H_цель/2) / (16/9) )</div>
<p>Формат приводится к имени монитора: 4:3, 5:4, 16:9, 16:10, 3:2, 21:9, 32:9.</p>`],
['resolution','Разрешение и рычаги',`<div class="formula">CS2:  a* = tan(H_цель/2) / 0.75
Rust: a* = tan(H_цель/2) / tan(V_игры/2)</div>`],
['quality','Масштабирование качеств',`<div class="formula">base = reduce(round(a·h), h)
option(k) = base.w·k × base.h·k</div>
<p>Каждое качество сохраняет тот же Real H-FOV.</p>`],
['engines','Зависимость от движка',`<table><tr><th>Игра</th><th>Рычаг FOV</th><th>Разрешение расширяет H</th></tr>
<tr><td>CS2</td><td>нет</td><td>да</td></tr><tr><td>Valorant</td><td>нет</td><td>нет</td></tr>
<tr><td>PUBG</td><td>80–103</td><td>нет</td></tr><tr><td>Apex</td><td>70–110</td><td>нет</td></tr>
<tr><td>Rust</td><td>70–90</td><td>нет</td></tr></table>`],
['blackbars','Чёрные полосы',`<p>Полосы убирают обзор: геометрия переноса считается по монитору.</p>`],
['stretched','Valorant Stretched',`<div class="formula">aspect ∈ [1.45, 16/9]</div>`],
['methods','Математика методов',`<div class="formula">θ(q) = atan( q · tan(FOV/2) )
ratio = θ_source(q) / θ_target(q)</div>`],
['generation','Генерация и кэш',`<div class="formula">рекомендация = argmin |pixels − pixels_источника|
среди вариантов с err ≤ min_err + 0.05°</div>
<p>Ключ кэша включает игру, режим, цель, пиксели источника, текущее разрешение, внутриигровой FOV и состояния обоих замков.</p>`],
['fovgrid','Сетка ползунка FOV',`<table><tr><th>Игра</th><th>Шаг FOV</th><th>Шаг сенсы</th></tr>
<tr><td>Apex</td><td>1</td><td>0.01</td></tr><tr><td>PUBG</td><td>1</td><td>1</td></tr>
<tr><td>Rust</td><td>1</td><td>0.0001</td></tr></table>
<p>Бинарный поиск по индексу сетки с проверкой соседей.</p>`],
['ingame','Встроенные методы игр',`<p>Каждая игра по-своему пересчитывает чувствительность при смене FOV.</p>`],
['scopes','Геометрия прицелов',`<div class="formula">CS2:      native = baseH43 / 90
Valorant: native = hFov / 103
zoom = (1 / ratio) / native</div>
<p>Группы настроек не смешиваются: Valorant ADS и Scoped считаются и экспортируются отдельно.</p>`],
['axis','Вертикальная ось',`<div class="formula">factor = θ(H_эталон_16:9, q) / θ(H_факт, q)</div>`],
['vertical','Почему вертикаль не по прицелам',`<p>Одна настройка на игру.</p>`],
['accuracy','Формула точности',`<div class="formula">точность = 100 − |факт − идеал| / идеал · 100</div>`],
['grid','Сетки значений',`<table><tr><th>Игра</th><th>Шаг сенсы</th><th>Знаков</th></tr>
<tr><td>CS2</td><td>0.000001</td><td>6</td></tr><tr><td>Valorant</td><td>0.001</td><td>3</td></tr>
<tr><td>PUBG</td><td>1</td><td>0</td></tr><tr><td>Apex</td><td>0.01</td><td>2</td></tr>
<tr><td>Rust</td><td>0.0001</td><td>4</td></tr></table>`],
['games','Особенности игр',`<h4>Apex</h4><p>Ползунок 70–110 целый, чувствительность 0.2–20.</p>
<h4>Rust</h4><p>Ползунок 70–90 задаёт вертикаль, чувствительность 0.0001–9999999.</p>`],
['glossary','Словарь',`<table><tr><td><b>Потолок H</b></td><td>максимум ползунка при 16:9</td></tr>
<tr><td><b>Группа настроек</b></td><td>независимая настройка игры для набора прицелов</td></tr>
<tr><td><b>Качество</b></td><td>число пикселей при неизменном аспекте</td></tr></table>`]
]};
  const EN={guide:[
['start','Quick start',`<ol><li>Set your game in the <b>Source</b> card.</li><li>Add targets.</li>
<li>Pick a <b>transfer method</b>.</li><li>Enable <b>FOV sync</b> and set the field locks.</li>
<li>Press <b>Synchronize</b> or Enter.</li></ol>
<div class="callout ok"><b>Note.</b> Results stay empty until you synchronize. Errors always appear, even with hints off.</div>`],
['interface','Interface and hints',`<p>The <code>i</code> icon opens the matching section. <b>Enter</b> synchronizes, <b>Del</b> resets.</p>
<h4>Keyboard</h4>
<ul><li>Lists open with <code>Enter</code>, <code>Space</code> or <code>↓</code>.</li>
<li><code>↑</code> / <code>↓</code> move through options, <code>Home</code> / <code>End</code> jump to the ends.</li>
<li>Typing a letter jumps to a matching option; <code>Esc</code> closes the list.</li>
<li>In the import dialog <code>Tab</code> cycles inside it and <code>Esc</code> closes it, restoring focus.</li></ul>`],
['fovtypes','Three different FOVs',`<table><tr><th>Quantity</th><th>Meaning</th><th>Used for</th></tr>
<tr><td><b>In-game FOV</b></td><td>the number in game settings</td><td>cm/360°, export</td></tr>
<tr><td><b>Real H/V-FOV</b></td><td>calculated view angles</td><td>FOV Sync, accuracy, transfer</td></tr>
<tr><td><b>Visible FOV</b></td><td>the angle you actually see</td><td>info block</td></tr></table>`],
['locks','FOV and resolution locks',`<ul><li>🔒 <b>AUTO</b> — the site solves it, read-only.</li>
<li>🔓 <b>MANUAL</b> — you enter it.</li>
<li>🔒 <b>FIXED</b> — the game has no such lever.</li></ul>
<table><tr><th>FOV</th><th>Resolution</th><th>Behaviour</th></tr>
<tr><td>🔒</td><td>🔒</td><td>solves FOV, resolution beyond 1°</td></tr>
<tr><td>🔒</td><td>🔓</td><td>keeps your resolution, solves FOV</td></tr>
<tr><td>🔓</td><td>🔒</td><td>keeps your FOV, solves resolution</td></tr>
<tr><td>🔓</td><td>🔓</td><td>excluded from FOV Sync</td></tr></table>
<div class="callout ok"><b>Empty until calculated.</b> AUTO fields stay empty with an “After calculation” placeholder. CS2 and Valorant have fixed in-game FOV, always visible.</div>`],
['quality','Resolution quality tiers',`<p>Once the geometry is correct, resolution becomes a quality choice — at 16:9 and at any other aspect. The aspect never changes, so Real H-FOV stays identical.</p>`],
['ceiling','View ceiling',`<p>In Apex, Rust and Valorant resolution cannot increase horizontal view. The maximum is what the slider gives at 16:9.</p>`],
['stale','What counts as stale',`<p>An edit marks stale only the cards it affects. The banner lists them by role and each card gets an amber border and a <b>STALE</b> badge.</p>
<p>Other cards keep showing valid numbers. Save to config stays blocked until you synchronize.</p>`],
['empty','Empty fields',`<p>A manually erased field stays empty, turns red and requires input. Synchronization is blocked. Typing nearby never rebuilds the card.</p>`],
['methods','Transfer methods',`<table><tr><th>Method</th><th>What matches</th></tr>
<tr><td>360° Distance</td><td>Physical turn distance</td></tr><tr><td>MD 0%</td><td>Screen center</td></tr>
<tr><td>MDH 75%</td><td>75% of 16:9 width</td></tr><tr><td>MDH 100%</td><td>Screen edge</td></tr>
<tr><td>MDV 100%</td><td>Vertical axis</td></tr><tr><td>Source method</td><td>Source native format</td></tr>
<tr><td>Custom MDV</td><td>Any vertical anchor 0–500%</td></tr></table>`],
['fovsync','FOV Sync · solving order',`<ol><li>Slider at 16:9.</li><li>1° tolerance — resolution becomes quality only.</li>
<li>Ceiling check.</li><li>Resolution otherwise.</li><li>Closest achievable, flagged.</li></ol>`],
['syncview','Source FOV',`<p>The goal is the source's Real H-FOV. Locks and order work the same way.</p>`],
['accuracy','What is compared',`<p>Sensitivity transfer accuracy is one number. FOV sync accuracy is H and V.</p>`],
['axis','Axis sync',`<p>CS2 and PUBG are calculated. Valorant and Apex have no setting. Rust is not calculated.</p>`],
['scopes','Scope sync',`<p>Scopes are grouped by the game's <b>independent settings</b>. A choice inside one group never affects another.</p>
<table><tr><th>Game</th><th>Setting groups</th><th>Range · step</th></tr>
<tr><td>CS2</td><td>one: <code>zoom_sensitivity_ratio</code></td><td>0.01–3 · 0.0000001</td></tr>
<tr><td>Valorant</td><td>two: ADS and Scoped</td><td>0.01–10 · 0.001</td></tr>
<tr><td>PUBG</td><td>separate sensitivity per optic</td><td>0–100 · 1</td></tr></table>`],
['dpi','DPI calculator',`<p>Source only. The baseline is the typed sensitivity.</p>`],
['import','Importing a config',`<p>Paste lines or pick a file. <code>//</code>, <code>#</code> and <code>;</code> comments are stripped and blank lines ignored.</p>
<p>Sensitivity, DPI, FOV, resolution and display mode are recognized. Scope, ADS, vertical, acceleration and Windows pointer lines are deliberately skipped.</p>
<div class="callout ok">Before applying you can see what was recognized, how many lines were skipped, and what will be clamped to the game's rules.</div>`],
['export','Export configuration',`<p>The file is built after “Save to config” and contains only what was actually calculated.</p>
<ul><li>Core: game, sensitivity, DPI, resolution, in-game FOV, display mode.</li>
<li>Apex: launch option.</li><li>Axis: vertical sensitivity when calculated.</li>
<li><b>Valorant:</b> <code>scopeSettings</code> — one entry per group.</li>
<li><b>CS2:</b> <code>scopeSetting</code> with the chosen optic and reference alternatives.</li>
<li><b>PUBG:</b> <code>scopes</code> — a value per optic.</li></ul>`],
['presets','Presets',`<p>Presets store games, REFERENCE with its result, both lock states, the chosen optic in every group and the full UI state.</p>`],
['configs','Configs · skinpi',`<p>Only <b>skinpi</b>: CS2 and PUBG. Crown and red <b>KING</b> tag, always first.</p>
<div class="callout king"><b>What transfers.</b> DPI, resolution, FOV and sensitivity only.</div>`],
['games','Games and modes',`<table><tr><th>Game</th><th>Sens range</th><th>Step</th></tr>
<tr><td>CS2</td><td>0.0001 – 100</td><td>0.000001</td></tr>
<tr><td>Valorant</td><td>0.01 – 10</td><td>0.001</td></tr>
<tr><td>PUBG</td><td>0 – 100</td><td>1</td></tr>
<tr><td>Apex Legends</td><td>0.2 – 20</td><td>0.01</td></tr>
<tr><td>Rust</td><td>0.0001 – 9999999</td><td>0.0001</td></tr></table>
<div class="callout ok"><b>Apex launch option.</b> <code>+mat_letterbox_aspect_min 1.0</code></div>`],
['faq','FAQ',`<h4>Why two Valorant scope groups?</h4><p>ADS and Scoped are separate in-game settings.</p>
<h4>Why is a field empty before sync?</h4><p>Its lock is AUTO, so the site owns the value.</p>`]
],theory:[
['sens','Sensitivity and engines',`<table><tr><th>Game</th><th>Model</th></tr>
<tr><td>CS2 / Apex</td><td>yaw 0.022</td></tr><tr><td>Valorant</td><td>yaw 0.07</td></tr>
<tr><td>PUBG</td><td>exponential</td></tr><tr><td>Rust</td><td>inverse in sens · DPI · in-game FOV</td></tr></table>`],
['cm360','cm/360',`<div class="formula">cm/360 = 914.4 / (S · DPI · yaw)
PUBG:  K · b^(25 − S) / (DPI · F/103)
Rust:  609600 / (S · DPI · F)</div>`],
['dpi','DPI and eDPI',`<p>Doubling DPI requires halving sensitivity.</p>`],
['fov','In-game FOV vs Real H/V',`<div class="formula">H = 2·atan( tan(V/2) · aspect )
V = 2·atan( tan(H/2) / aspect )</div>`],
['ceiling','Ceiling formula',`<div class="formula">Apex: H = min( hFromV(V, aspect), hFromV(V, 16/9) )
Rust: H = min( hFromV(FOV, aspect), hFromV(FOV, 16/9) )</div>`],
['aspect','Aspect ratio',`<div class="formula">V_reference = 2·atan( tan(H_target/2) / (16/9) )</div>`],
['resolution','Resolution and levers',`<div class="formula">CS2:  a* = tan(H_target/2) / 0.75
Rust: a* = tan(H_target/2) / tan(V_game/2)</div>`],
['quality','Quality scaling',`<div class="formula">base = reduce(round(a·h), h)
option(k) = base.w·k × base.h·k</div>`],
['engines','Engine dependence',`<table><tr><th>Game</th><th>FOV lever</th><th>Resolution widens H</th></tr>
<tr><td>CS2</td><td>none</td><td>yes</td></tr><tr><td>Valorant</td><td>none</td><td>no</td></tr>
<tr><td>PUBG</td><td>80–103</td><td>no</td></tr><tr><td>Apex</td><td>70–110</td><td>no</td></tr>
<tr><td>Rust</td><td>70–90</td><td>no</td></tr></table>`],
['blackbars','Black Bars',`<p>Bars remove view; transfer geometry uses the monitor.</p>`],
['stretched','Valorant Stretched',`<div class="formula">aspect ∈ [1.45, 16/9]</div>`],
['methods','Method mathematics',`<div class="formula">θ(q) = atan( q · tan(FOV/2) )</div>`],
['generation','Generation and cache',`<div class="formula">recommended = argmin |pixels − source_pixels|</div>`],
['fovgrid','FOV slider grid',`<table><tr><th>Game</th><th>FOV step</th><th>Sens step</th></tr>
<tr><td>Apex</td><td>1</td><td>0.01</td></tr><tr><td>PUBG</td><td>1</td><td>1</td></tr>
<tr><td>Rust</td><td>1</td><td>0.0001</td></tr></table>`],
['ingame','Built-in game methods',`<p>Each game rescales sensitivity its own way.</p>`],
['scopes','Scope geometry',`<div class="formula">zoom = (1 / ratio) / native</div>
<p>Setting groups are never merged.</p>`],
['axis','Vertical axis',`<div class="formula">factor = θ(H_ref, q) / θ(H_actual, q)</div>`],
['vertical','Why not per-scope',`<p>One vertical setting per game.</p>`],
['accuracy','Accuracy formula',`<div class="formula">accuracy = 100 − |actual − ideal| / ideal · 100</div>`],
['grid','Value grids',`<table><tr><th>Game</th><th>Sens step</th><th>Decimals</th></tr>
<tr><td>CS2</td><td>0.000001</td><td>6</td></tr><tr><td>Valorant</td><td>0.001</td><td>3</td></tr>
<tr><td>PUBG</td><td>1</td><td>0</td></tr><tr><td>Apex</td><td>0.01</td><td>2</td></tr>
<tr><td>Rust</td><td>0.0001</td><td>4</td></tr></table>`],
['games','Game specifics',`<h4>Apex</h4><p>Integer slider 70–110, sensitivity 0.2–20.</p>
<h4>Rust</h4><p>Slider 70–90 sets vertical, sensitivity 0.0001–9999999.</p>`],
['glossary','Glossary',`<table><tr><td><b>H ceiling</b></td><td>slider maximum at 16:9</td></tr>
<tr><td><b>Setting group</b></td><td>an independent in-game setting covering a set of optics</td></tr></table>`]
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
    const el=$(kind+'-'+anchor)||$(kind+'-locks')||$(kind+'-games');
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
  const above=r.top-h-8,below=r.bottom+8;
  pop.style.top=(below+h+8<=window.innerHeight?below:(above>=8?above:Math.max(8,window.innerHeight-h-8)))+'px';
  $('help-go-guide').focus();
}
function closeHelp(){const p=$('help-pop');if(p)p.classList.remove('active');helpAnchor=null;}

/* ═════════ ОБЩЕЕ ═════════ */
function applyLang(){
  const gf=$('cfg-game-filter').value||'all',so=$('cfg-sort').value||'name',q=$('cfg-search').value||'';
  document.querySelectorAll('[data-i18n]').forEach(el=>{el.innerHTML=t(el.dataset.i18n);});
  document.documentElement.setAttribute('lang',lang);
  document.title=lang==='en'?'AimSync — sensitivity converter':'AimSync — конвертер чувствительности';
  $('cfg-search').placeholder=t('cfgSearch');
  $('cfg-game-filter').innerHTML='<option value="all">'+t('cfgAllGames')+'</option>'+
    Object.keys(GAMES).map(k=>'<option value="'+k+'">'+GAMES[k].name+'</option>').join('');
  $('cfg-sort').innerHTML='<option value="name">'+t('cfgSortName')+'</option><option value="game">'+t('cfgSortGame')+'</option><option value="sens">'+t('cfgSortSens')+'</option>';
  $('cfg-game-filter').value=gf;$('cfg-sort').value=so;$('cfg-search').value=q;
  $('hints-state').textContent=hintsOn?t('on'):t('off');
  renderDocs();renderCfgCats();renderConfigs();renderPresets();renderAll();
}
function applyTheme(th){
  document.documentElement.setAttribute('data-theme',th);
  $('theme-toggle').textContent=th==='dark'?'🌙':'☀️';
  const meta=document.querySelector('meta[name="theme-color"]');
  if(meta)meta.setAttribute('content',th==='dark'?'#0a0f14':'#f3f6f9');
  store.set('aimsync-theme',th);
}
function toast(msg,kind){
  const isErr=kind==='err';
  if(!hintsOn&&!isErr)return;
  const el=$('toast');
  el.classList.toggle('err',isErr);
  $('toast-text').textContent=msg;
  el.classList.add('show');
  clearTimeout(toast._t);
  toast._t=setTimeout(()=>el.classList.remove('show'),isErr?6500:4600);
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
  $('hints-toggle').setAttribute('aria-pressed',hintsOn?'true':'false');
  document.querySelectorAll('.lang-btn').forEach(b=>{
    const on=b.dataset.lang===lang;
    b.classList.toggle('active',on);b.setAttribute('aria-pressed',on?'true':'false');
    b.addEventListener('click',()=>{
      lang=b.dataset.lang;store.set('aimsync-lang',lang);
      document.querySelectorAll('.lang-btn').forEach(x=>{
        const a=x===b;x.classList.toggle('active',a);x.setAttribute('aria-pressed',a?'true':'false');
      });
      applyLang();
    });
  });
  applyTheme(store.get('aimsync-theme','dark'));
  $('theme-toggle').addEventListener('click',()=>applyTheme(document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark'));
  $('hints-toggle').addEventListener('click',()=>{
    hintsOn=!hintsOn;store.set('aimsync-hints',hintsOn);
    document.body.classList.toggle('hints-off',!hintsOn);
    $('hints-toggle').classList.toggle('on',hintsOn);
    $('hints-toggle').setAttribute('aria-pressed',hintsOn?'true':'false');
    $('hints-state').textContent=hintsOn?t('on'):t('off');
    closeHelp();
  });
  document.querySelectorAll('.tab-btn').forEach(b=>b.addEventListener('click',()=>{
    document.querySelectorAll('.tab-btn').forEach(x=>{
      const on=x===b;x.classList.toggle('active',on);
      if(on)x.setAttribute('aria-current','page');else x.removeAttribute('aria-current');
    });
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
    calStates().forEach(g=>{g.options=[];g.quality=null;g.calDirty=true;g.scopeDirty=true;g.plan=null;});
    markStale();renderAll();
  }));
  $('main-mdv-percent').addEventListener('input',()=>{
    if(method()!=='customMdv')return;
    refReady=false;hasSavedConfig=false;
    calStates().forEach(g=>{g.options=[];g.quality=null;g.plan=null;});
    markStale();refreshReadouts();scheduleSide();
  });
  $('toggle-sync-fov').addEventListener('change',()=>{
    invalidateAll();cloneRef();
    games.forEach(g=>{g.options=[];g.quality=null;g.plan=null;});
    renderAll();
  });
  document.querySelectorAll('input[name="fov-sync-mode"]').forEach(r=>r.addEventListener('change',()=>{
    invalidateAll();
    if(fovMode()==='fov_sync')cloneRef();else ref=null;
    games.forEach(g=>{g.options=[];g.quality=null;g.plan=null;});
    renderAll();
  }));
  $('target-hfov').addEventListener('input',()=>{
    const raw=$('target-hfov').value,v=Number(raw);
    $('target-hfov').classList.toggle('error',raw.trim()===''||!(Number.isInteger(v)&&v>=60&&v<=135));
    updateTargetV();
    refReady=false;hasSavedConfig=false;
    calStates().forEach(g=>{g.options=[];g.quality=null;g.plan=null;});
    markStale();refreshReadouts();scheduleSide();
  });
  ['toggle-axis','toggle-scopes','toggle-dpi','toggle-export'].forEach(id=>$(id).addEventListener('change',()=>{
    syncAddonBodies();renderAxis();renderScopes();renderExport();updateDpi();
    if(id==='toggle-axis'){hasSavedConfig=false;updateSaveBtn();}
  }));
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
    const modalOpen=$('import-modal').classList.contains('active');
    if(modalOpen){
      if(e.key==='Escape'){e.preventDefault();closeImport();return;}
      if(e.key==='Tab'){trapModalFocus(e);return;}
      return;
    }
    if($('help-pop').classList.contains('active')&&e.key==='Escape'){
      e.preventDefault();closeHelp();return;
    }
    const typing=e.target.closest('input,textarea,select,[contenteditable]');
    if(e.key==='Delete'&&!typing){e.preventDefault();resetAll();return;}
    if(e.key!=='Enter'||e.repeat||e.isComposing||e.ctrlKey||e.altKey||e.metaKey||e.shiftKey)return;
    if(!$('tab-converter').classList.contains('active'))return;
    if(document.querySelector('.dd-list.active'))return;
    if(e.target.closest('button,select,textarea,a'))return;
    if(e.target.tagName==='INPUT'&&e.target.type!=='number')return;
    e.preventDefault();convertAll();
  });
  $('import-close').addEventListener('click',closeImport);
  $('import-cancel').addEventListener('click',closeImport);
  $('import-parse').addEventListener('click',parseImport);
  $('import-apply').addEventListener('click',applyImport);
  $('import-modal').addEventListener('click',e=>{if(e.target===$('import-modal'))closeImport();});
  $('import-file').addEventListener('change',e=>{
    const f=e.target.files[0];if(!f)return;
    const r=new FileReader();
    r.onload=ev=>{$('import-textarea').value=ev.target.result;parseImport();};
    r.readAsText(f);
  });
  $('toast-close').addEventListener('click',()=>$('toast').classList.remove('show'));
  $('cfg-search').addEventListener('input',renderConfigs);
  $('cfg-game-filter').addEventListener('change',renderConfigs);
  $('cfg-sort').addEventListener('change',renderConfigs);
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
