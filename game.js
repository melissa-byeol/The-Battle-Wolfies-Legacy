const STAT_ICONS_DIR = 'stat-icons/';
const DEFAULT_STAT_ICONS = {
  hp: 'health-icon.png', atk: 'damage-icon.png', armor: 'armor-icon.png',
  resistance: 'resistance-icon.png', speed: 'speed-icon.png', range: 'range-icon.png',
  reload: 'reload-icon.png', dcd: 'deploy-cooldown-icon.png', cost: 'cost-icon.png'
};
const SPECIAL_ITEM_LABELS = {
    canon_laser_santa: 'Cañón "Laser de Santa"', caja_de_santa: 'Caja de Santa',
    caja_almacenamiento: 'Tesoro "Caja de almacenamiento" (+400 Energía Max)',
    galleta_energetica: '🍪 Galleta Energética (+150 Energía inicial)',
    ovillo_lana_magica: '🧶 Ovillo de Lana Mágica',
    rueda_resortes_dorada: '🏆 Rueda de Resortes Dorada (Trofeo Secreto)'
};
const UNIT_CATEGORIES = ['Adventure', 'Special', 'Common', 'Rare', 'Epic', 'Legendary', 'Mythic'];
const CAMP_TABS = ['All', 'Adventure', 'Special', 'Common', 'Rare', 'Epic', 'Legendary', 'Mythic'];
const CAMP_SORT_OPTIONS = [
  { key: 'cost', label: 'Por Coste' }, { key: 'level', label: 'Por Nivel' },
  { key: 'hp', label: 'Por HP' }, { key: 'atk', label: 'Por ATK' },
  { key: 'speed', label: 'Por Velocidad' }, { key: 'dps', label: 'Por DPS' }
];
const CAMP_SPECIALTY_OPTIONS = [
  { key: 'neutral', label: 'Neutro' }, { key: 'traitless', label: 'Traitless' },
  { key: 'red', label: 'Rojos' }, { key: 'dark', label: 'Oscuros' },
  { key: 'angel', label: 'Angeles' }, { key: 'zombie', label: 'Zombies' },
  { key: 'multi', label: 'Multi-Especialidad' }
];
const GACHA_CATEGORY_WEIGHTS = { Common: 40, Rare: 20, Epic: 10, Legendary: 5 };
const STAGE_TRACKS = {
  menu: { src: 'menu-ost/initiation_meadows_menu.mp3', forcePlay: false },
  hardstage: { src: 'menu-ost/initiation_meadows_hardstage.mp3', forcePlay: true },
  outside_the_woodhouse: { src: 'menu-ost/outside_the_woodhouse.mp3', forcePlay: true },
  steelfang_battle1: { src: 'menu-ost/come_and_bite_hard_(steelfang_battle1).mp3', forcePlay: true },
  on_the_streets: { src: 'menu-ost/on_the_streets.mp3', forcePlay: true },
  its_challenge_time: { src: 'menu-ost/its_challenge_time.mp3', forcePlay: true },
  star_frenzy: { src: 'menu-ost/star_frenzy.mp3', forcePlay: true },
  coil_chaos_stage: { src: 'menu-ost/coil_chaos_stage.mp3', forcePlay: true },
  merry_but_fun: { src: 'menu-ost/merry_but_fun.mp3', forcePlay: true },
  nowhere_to_run: { src: 'menu-ost/nowhere_to_run_buddy.mp3', forcePlay: true},
  bloody_warcry: { src: 'menu-ost/bloody_warcry_(crimson_tempest_fight).mp3', forcePlay: true }, // ✅ NUEVO
  prank: { src: 'you-just-got-prank\'d.mp3', forcePlay: true }
};
const NORMAL_WHISTLE_POOL = [
  { unitId: 'lobito_vagabundo', weight: 60 },
  { unitId: 'lobito_bateador', weight: 25 },
  { unitId: 'lobito_primitivo', weight: 15 }
];
const DAILY_REWARDS = [
  { day: 1, wolfilletes: 25, normalWhistles: 1 }, { day: 2, wolfilletes: 25, normalWhistles: 1 },
  { day: 3, wolfilletes: 50, normalWhistles: 2 }, { day: 4, wolfilletes: 50, normalWhistles: 2 },
  { day: 5, wolfilletes: 75, normalWhistles: 2 }, { day: 6, wolfilletes: 75, normalWhistles: 2 },
  { day: 7, wolfilletes: 100, normalWhistles: 5 }
];
const SHOP_CATALOG = {
  strongerGenerator: { id: 'strongerGenerator', name: 'Generador Más Potente', maxLevel: 5, getCost: (lvl) => 350 + lvl * 300, currency: 'wolfichas', desc: 'Aumenta +3 de energía/s por nivel, pero sube +25 el incremento de coste de cada mejora de bolsa.' },
  bagCapacity: { id: 'bagCapacity', name: 'Capacidad de Bolsa', maxLevel: 5, getCost: (lvl) => 300 + lvl * 250, currency: 'wolfichas', desc: 'Aumenta +100 la capacidad máxima de energía de tu bolsa por nivel.' },
  budgetBoost: { id: 'budgetBoost', name: 'Impulso de Presupuesto', maxLevel: 5, getCost: (lvl) => 400 + lvl * 350, currency: 'wolfichas', desc: 'Suma +50 de energía inicial al empezar cada batalla por nivel.' },
  ballistaTower: { id: 'ballistaTower', name: 'Torreta Ballestera', cost: 100, currency: 'wolfilletes', desc: 'Cada 30s hace 50 DMG a 3 enemigos al azar (1.er tiro prioriza a un jefe).' },
  investorGenerator: { id: 'investorGenerator', name: 'Generador Inversionista', cost: 100, currency: 'wolfilletes', desc: 'Produce menos al principio (-4 energía/s base), pero permite hasta 10 niveles de bolsa en vez de 5.' },
  hammerTower: { id: 'hammerTower', name: 'Torreta Martillo', cost: 250, currency: 'wolfilletes', desc: 'Cada 12s empuja 20 studs atrás y hace 300 DMG a enemigos a hasta 20 studs de tu base. Tiene x1.5 HP.' },
  nextGenGenerator: { id: 'nextGenGenerator', name: 'Generador De Última Generación', cost: 250, currency: 'wolfilletes', desc: 'Genera x1.5 energía y llega a 7 niveles, pero el DCD entre invocaciones tarda +50%.' }
};
const UNIT_PATHS = {
  allies: {
    lobito: 'units/allies/lobito.json', lobito_obrero: 'units/allies/lobito_obrero.json',
    lobito_espadachin: 'units/allies/lobito_espadachin.json', lobito_resortero: 'units/allies/lobito_resortero.json',
    lobito_bateador: 'units/allies/lobito_bateador.json', lobito_vagabundo: 'units/allies/lobito_vagabundo.json',
    lobito_primitivo: 'units/allies/lobito_primitivo.json', lobita_daga_agil: 'units/allies/lobita_daga_agil.json',
    lobito_katana: 'units/allies/lobito_katana.json', lobito_dodgeball: 'units/allies/lobito_dodgeball.json',
    lobito_paintball: 'units/allies/lobito_paintball.json', lobito_callejero: 'units/allies/alt-forms/lobito_callejero.json',
    lil_steelfang: 'units/allies/lil_steelfang.json', lobita_volleyball: 'units/allies/lobita_volleyball.json',
    lobito_trainee: 'units/allies/lobito_trainee.json', gamma_w: 'units/allies/gamma_w.json',
    lobito_medico: 'units/allies/lobito_medico.json', lobito_demoledor: 'units/allies/lobito_demoledor.json',
    cachorrito_elfo: 'units/allies/cachorrito_elfo.json', lobito_regalo_sorpresa: 'units/allies/lobito_regalo_sorpresa.json',
    mini_tanque_dextroyer: 'units/allies/mini_tanque_dextroyer.json', lobito_operador: 'units/allies/lobito_operador.json',
    lobito_celebratorio: 'units/allies/lobito_celebratorio.json', lobito_reno: 'units/allies/lobito_reno.json', 
    lobito_snowtrooper: 'units/allies/lobito_snowtrooper.json'
  },
  enemies: {
    lobito: 'units/enemies/lobito.json', lobito_obrero: 'units/enemies/lobito_obrero.json',
    lobito_espadachin: 'units/enemies/lobito_espadachin.json', lobito_resortero: 'units/enemies/lobito_resortero.json',
    cachorrito_travieso: 'units/enemies/cachorrito_travieso.json', lobito_dodgeball: 'units/enemies/lobito_dodgeball.json',
    lobito_paintball: 'units/enemies/lobito_paintball.json', lobita_daga_agil: 'units/enemies/lobita_daga_agil.json',
    lobito_katana: 'units/enemies/lobito_katana.json', kitsunito_ninja: 'units/enemies/kitsunito_ninja.json',
    lobito_espadachin_dual: 'units/enemies/lobito_espadachin_dual.json', lobito_patinador: 'units/enemies/lobito_patinador.json',
    lobito_demoledor: 'units/enemies/lobito_demoledor.json', lobito_ragefuel: 'units/enemies/lobito_ragefuel.json',
    lobito_herboost: 'units/enemies/lobito_herboost.json', lobito_trickpound: 'units/enemies/lobito_trickpound.json',
    steelfang: 'units/enemies/steelfang.json',
    lobito_maratonero: 'units/enemies/lobito_maratonero.json',
    wintefluffy_empujador: 'units/enemies/wintefluffy_empujador.json',
    wintefluffy_jugueton: 'units/enemies/wintefluffy_jugueton.json',
    trineo_wintefluffies: 'units/enemies/trineo_wintefluffies.json',
    cachorro_jugador_hockey: 'units/enemies/cachorro_jugador_hockey.json',
    lobito_constructor: 'units/enemies/lobito_constructor.json',
    turbofury_wolf: 'units/enemies/turbofury_wolf.json',
    crimson_tempest: 'units/enemies/crimson_tempest.json'
  }
};
const FALLBACK_UNITS = {
allies: {
    lobito: { id: 'lobito', name: 'Lobito', faction: 'ALLY', category: 'Adventure', color: '#FDFDFD', stats: { hp: 50, atk: 10, armor: 0, resistance: 0, speed: 4, range: 3, reload: 2.0, dcd: 3.0, cost: 50 }, level10: { hp: 250, atk: 45 }, icons: { ...DEFAULT_STAT_ICONS }, description: 'Explorador ágil de la manada. Rápido, económico e ideal para presionar al Lobito Obrero.' },
    lobito_obrero: { id: 'lobito_obrero', name: 'Lobito Obrero', faction: 'ALLY', category: 'Adventure', color: '#F59E0B', unlockRequirement: { stageCleared: '0-2', cost: 0 }, stats: { hp: 30, atk: 4, armor: 0, resistance: 0, speed: 3, range: 4, reload: 4.0, dcd: 4.0, cost: 100 }, level10: { hp: 180, atk: 14 }, wallSkill: { wallId: 'pared_concreto', wallName: 'Pared de Concreto', everyAttacks: 3, startCharged: true, hpMultiplier: 3, durationSeconds: 11.0 }, icons: { ...DEFAULT_STAT_ICONS }, description: 'Construye una Pared de Concreto (x3 HP, 11s) cada 3 golpes. Arranca con la carga lista.' },
    lobito_espadachin: { id: 'lobito_espadachin', name: 'Lobito Espadachín', faction: 'ALLY', category: 'Adventure', color: '#DE6294', antiTraits: ['red'], antiTraitBonus: { dmgMultiplier: 1.5, defenseMultiplier: 1.25 }, unlockRequirement: { stageCleared: '0-3', cost: 750 }, stats: { hp: 70, atk: 15, armor: 0, resistance: 0, speed: 4, range: 5, reload: 1.0, dcd: 5.0, cost: 150 }, level10: { hp: 310, atk: 55 }, icons: { ...DEFAULT_STAT_ICONS }, description: 'Duelista veloz anti-Rojos con alcance medio (5) y ataques cada 1s. Ideal para limpiar enjambres y enemigos Rojos.' },
    lobito_resortero: { id: 'lobito_resortero', name: 'Lobito Resortero', faction: 'ALLY', category: 'Adventure', color: '#67C8F5', unlockRequirement: { stageCleared: '0-4', cost: 1200 }, projectile: { type: 'pelotita', speedPx: 480, radius: 4, color: '#67C8F5' }, stats: { hp: 40, atk: 8, armor: 0, resistance: 0, speed: 4, range: 12, reload: 0.5, dcd: 6.0, cost: 200 }, level10: { hp: 190, atk: 32 }, icons: { ...DEFAULT_STAT_ICONS }, description: 'Artillero de largo alcance (12). Lanza pelotitas cada 0.5s desde la retaguardia.' },
    lobito_bateador: { id: 'lobito_bateador', name: 'Lobito Bateador', faction: 'ALLY', category: 'Rare', rarity: 'Rare', color: '#14B8A6', unlockMethod: 'normal_whistle', antiTraits: ['angel'], antiTraitBonus: { dmgMultiplier: 1.5, defenseMultiplier: 1.25 }, knockbackImmune: true, batFrenzyVsKnockbackImmune: { enabled: true, frenzyReload: 0.5, aoeRadiusPx: 48, aoeDamageMultiplier: 0.5 }, stats: { hp: 70, atk: 15, armor: 0, resistance: 0, speed: 4, range: 5, reload: 1.5, dcd: 9.0, cost: 300 }, level10: { hp: 320, atk: 65 }, icons: { ...DEFAULT_STAT_ICONS }, description: 'Rare anti-ángeles e inmune al knockback. Contra enemigos inmunes acelera su recarga a 0.5s y golpea en área (x0.5 DMG) a los cercanos.' },
    lobito_vagabundo: { id: 'lobito_vagabundo', name: 'Lobito Vagabundo', faction: 'ALLY', category: 'Common', rarity: 'Common', color: '#DEDBD8', spotsColor: '#59514C', scale: 0.78, antiTraits: ['zombie'], antiZombieMode: 'normal_damage_no_revive', cannotBecomeZombie: true, stats: { hp: 30, atk: 5, armor: 0, resistance: -0.2, speed: 6, range: 2, reload: 0.75, dcd: 1.5, cost: 30 }, level10: { hp: 135, atk: 20 }, icons: { ...DEFAULT_STAT_ICONS }, description: 'Common anti-zombis: recibe daño normal de zombis y no revive como zombi, pero tiene -20% Resistance, Rango 2 y tamaño intermedio.' },
    lobito_primitivo: { id: 'lobito_primitivo', name: 'Lobito Primitivo', faction: 'ALLY', category: 'Epic', rarity: 'Epic', color: '#DFE3D3', scale: 1.5, walkStyle: 'gorilla', antiTraits: ['red'], antiTraitBonus: { dmgMultiplier: 1.5, defenseMultiplier: 1.25 }, stunOnHit: { enabled: true, durationSeconds: 0.5 }, aoeStuds: { width: 2, height: 2, dmgMultiplier: 1.0 }, immunities: { stun: true, knockback: true, freeze: true }, knockbackImmune: true, stats: { hp: 120, atk: 15, armor: 10, resistance: 0, speed: 9, range: 4, reload: 3.0, dcd: 15.0, cost: 540 }, level10: { hp: 540, atk: 60 }, icons: { ...DEFAULT_STAT_ICONS }, description: 'Epic por sus stats locos post-nerfeo: x1.5 tamaño, caminata tipo gorila, anti-Rojos, AoE de 2x2 studs que stunea 0.5s e inmune a stun, knockback y freeze.' },
    lobita_daga_agil: { id: 'lobita_daga_agil', name: 'Lobita Daga Ágil', faction: 'ALLY', category: 'Adventure', color: '#8074E7', unlockRequirement: { stageCleared: '0-7', currency: 'wolfilletes', cost: 50 }, daggerDashSkill: { everyAttacks: 10, startCharged: true, jumpStuds: 10, damageMultiplier: 3.0 }, stats: { hp: 40, atk: 10, armor: 0, resistance: 0, speed: 5, range: 4, reload: 1.0, dcd: 5.0, cost: 180 }, level10: { hp: 185, atk: 42 }, icons: { ...DEFAULT_STAT_ICONS }, description: 'Al atacar por primera vez y cada 10 golpes, salta 10 studs adelante e impacta con x3 DMG si hay un enemigo en el aterrizaje.' },
    lobito_katana: { id: 'lobito_katana', name: 'Lobito Katana', faction: 'ALLY', category: 'Adventure', color: '#F43F5E', antiTraits: ['dark'], antiTraitBonus: { dmgMultiplier: 1.5, defenseMultiplier: 1.25 }, unlockRequirement: { stageCleared: '0-10', currency: 'wolfilletes', cost: 100 }, stats: { hp: 80, atk: 10, armor: 0, resistance: 0, speed: 6, range: 4, reload: 1.0, dcd: 7.0, cost: 240 }, level10: { hp: 360, atk: 45 }, icons: { ...DEFAULT_STAT_ICONS }, description: 'Espadachín veloz (Speed 6) de corte preciso (Rango 4, Reload 1s) y anti-Oscuros. Se habilita tras superar la Stage 10 por 100 Wolfilletes.' },
    lobito_dodgeball: { id: 'lobito_dodgeball', name: 'Lobito Dodgeball', faction: 'ALLY', category: 'Adventure', color: '#FB7185', unlockRequirement: { stageCleared: '0-6', currency: 'wolfichas', cost: 2500 }, knockbackOnHit: { enabled: true, distancePx: 18 }, projectile: { type: 'dodgeball', speedPx: 440, radius: 6, color: '#FB7185' }, stats: { hp: 80, atk: 20, armor: 0, resistance: 0, speed: 2, range: 15, reload: 3.0, dcd: 8.0, cost: 300 }, level10: { hp: 360, atk: 85 }, icons: { ...DEFAULT_STAT_ICONS }, description: 'Artillero de largo alcance (15) con pelotazos que aplican knockback. Se habilita tras superar la Stage 6 por 2500 Wolfichas.' },
    lobito_paintball: { id: 'lobito_paintball', name: 'Lobito Paintball', faction: 'ALLY', category: 'Adventure', color: '#A855F7', antiTraits: ['red'], antiTraitBonus: { dmgMultiplier: 1.5, defenseMultiplier: 1.25 }, unlockRequirement: { stageCleared: '1-1', currency: 'wolfichas', cost: 400 }, projectile: { type: 'paintball', speedPx: 460, radius: 5, color: '#A855F7' }, stats: { hp: 30, atk: 20, armor: 0, resistance: 0, speed: 2, range: 30, reload: 4.0, dcd: 10.0, cost: 400 }, level10: { hp: 135, atk: 78 }, icons: { ...DEFAULT_STAT_ICONS }, description: 'Tirador de élite anti-Rojos: dispara pintura a 30 studs con 20 DMG cada 4s. Lento (Speed 2) y frágil (30 HP), pero letal desde la retaguardia. Se habilita tras superar End Of Beginning por 400 ¢.' },
    lobito_callejero: { id: 'lobito_callejero', name: 'Lobito Callejero', baseUnitId: 'lobito', isAltForm: true, faction: 'ALLY', category: 'Adventure', color: '#5BC0EB', quote: 'Eh?, ¿solo cabello? ¿NI SIQUIERA MUSCULATURA?', stats: { hp: 75, atk: 15, armor: 0, resistance: 0, speed: 4, range: 3, reload: 1.5, dcd: 3.0, cost: 50 }, level10: { hp: 310, atk: 58 }, icons: { ...DEFAULT_STAT_ICONS }, canvasRender: { enabled: true, rendererKey: 'lobito_callejero', palette: { baseColor: '#5BC0EB', furPrimary: '#8C96A6', furSecondary: '#646E7D', hairColor: '#3E4654', collarColor: '#5BC0EB', outline: '#1C2028' }, features: { messyHairOverEyes: true, lightBlueCollar: true } }, unlock: { type: 'mastery', targetUnitId: 'lobito', missions: { survive20sStreak: { targetSeconds: 20, requiredCompletions: 2, doubleCompletionProgress: 200 }, enemyLobitosDefeatedByLobito: { targetCount: 20, enemyUnitId: 'lobito', attackerUnitId: 'lobito' }, totalDamageDealt: { targetDamage: 20000, specialUnitId: 'lobito', specialMultiplier: 10 } } }, hiddenMechanics: { accidentalDropkick: { chance: 0.01, damageMultiplier: 10, knockbackForce: 18, announceInUi: false } }, description: 'Forma alternativa callejera de Lobito. Desbloqueable por maestría con cabello desordenado sobre los ojos y collarcito celeste.' },
    lil_steelfang: { id: 'lil_steelfang', name: 'Lil´ Steelfang', faction: 'ALLY', category: 'Special', rarity: 'Special', isLilBoss: true, motto: 'Ready For Anything, Master', color: '#2563EB', beltColor: '#7C4A21', scale: 0.92, antiTraits: ['traitless'], antiTraitBonus: { dmgMultiplier: 2.0, defenseMultiplier: 1.0 }, traitlessIncomingDamageMultiplier: 0.5, unlockChallenge: { bossId: 'steelfang', noGachaUnits: true, katanaUnitId: 'lobito_katana', minKatanaSpawns: 3, minKatanaBaseHits: 1, minKatanaBossHits: 1 }, lilSteelfangKit: { restSeconds: 5.0, backflipStuds: 10, airSlashTravelStuds: 30, airSlashDamageMultiplier: 0.45, airSlashKnockbackStuds: 4, enrageHpThresholdRatio: 0.4, enrageReload: 0.5, enrageRestSeconds: 2.0, combosPerSummon: 3, summonCount: 2 }, stats: { hp: 400, atk: 20, armor: 0, resistance: 0, speed: 4, range: 4, reload: 0.75, dcd: 30.0, cost: 500 }, level10: { hp: 1650, atk: 78 }, icons: { ...DEFAULT_STAT_ICONS }, description: '"Ready For Anything, Master". Heredero azur con cinta marrón: Anti-Traitless (x2 DMG / 0.5x daño recibido de sin rasgos), combo irregular de 4 pasos, descanso 5s, furia permanente ≤40% HP y cada 3 combos choca sus 3 katanas e invoca 2 Lobitos desbloqueados al nivel de Lil´ Steelfang sin gastar dinero.' },
    lobita_volleyball: { id: 'lobita_volleyball', name: 'Lobita Volleyball', subtitle: 'Precisión en la cancha', faction: 'ALLY', category: 'Common', rarity: 'Common', color: '#4AFFFF', targeting: 'furthest_or_boss', projectile: { type: 'volleyball', speedPx: 450, radius: 6, color: '#4AFFFF' }, stats: { hp: 40, atk: 15, armor: 0, resistance: 0, speed: 3, range: 32, reload: 2.0, dcd: 7.0, cost: 300 }, level10: { hp: 165, atk: 55 }, icons: { ...DEFAULT_STAT_ICONS }, description: 'Precisión Irregular: apunta al enemigo más retrasado dentro de su rango (32); si hay un jefe, prioriza automáticamente al jefe (Single Target).' },
    lobito_trainee: { id: 'lobito_trainee', name: 'Lobito Trainee', subtitle: '¿Cómo se disparaba? T~T', faction: 'ALLY', category: 'Common', rarity: 'Common', color: '#86A7B0', antiTraits: ['dark'], antiTraitBonus: { dmgMultiplier: 1.0, defenseMultiplier: 1.0 }, projectile: { type: 'bullet', speedPx: 540, radius: 3, color: '#86A7B0' }, stats: { hp: 30, atk: 5, armor: 0, resistance: 0, speed: 4, range: 12, reload: 0.6, reloadContraOscuros: 0.45, dcd: 2.0, cost: 50 }, level10: { hp: 125, atk: 20 }, icons: { ...DEFAULT_STAT_ICONS }, description: '"¿Cómo se disparaba? T~T". Económico y spameable. Su envidia competitiva frente a enemigos Oscuros reduce su recarga a 0.45s contra ellos.' },
    gamma_w: { id: 'gamma_w', name: 'Gamma-W', subtitle: 'Evan Morgan Walker - Gammalord Wolfbrid', faction: 'ALLY', category: 'Legendary', rarity: 'Legendary', color: '#048724', weakenOnHit: { enabled: true, durationSeconds: 3.0 }, offedefense: { enabled: true, healAmount: 15, counterMultiplier: 10, shieldCooldownSeconds: 5.0 }, stats: { hp: 100, atk: 15, armor: 0, resistance: -0.2, speed: 6, range: 5, reload: 1.0, dcd: 10.0, cost: 400 }, level10: { hp: 420, atk: 60 }, icons: { ...DEFAULT_STAT_ICONS }, description: 'Evan Morgan Walker - Gammalord Wolfbrid. Híbrido experimental con espada Biograft verde: aplica Weaken (+50% daño recibido) y Offedefense (+15 HP tras el primer golpe y contraataque x10 ATK, apagando su escudo 5s).' },
    lobito_medico: { id: 'lobito_medico', name: 'Lobito Medico', subtitle: '"¡Toma tu jarabe!"', faction: 'ALLY', category: 'Common', rarity: 'Common', color: '#EC4899', unlockRequirement: { stageCleared: '1-2', currency: 'wolfichas', cost: 600 }, manualHealSkill: { healAmountMultiplier: 1.0, rangeStuds: 15, cooldownSeconds: 2.0, projectileSpeedPx: 400, projectileColor: '#F472B6' }, stats: { hp: 30, atk: 6, armor: 0, resistance: 0, speed: 6, range: 15, reload: 2.0, dcd: 4.0, cost: 90 }, level10: { hp: 120, atk: 24 }, icons: { ...DEFAULT_STAT_ICONS }, description: 'Soporte táctico: no ataca. Lanza frascos de jarabe a aliados clickeados dentro de 15 studs. Cura cantidad igual a su ATK.' },
    lobito_demoledor: { id: 'lobito_demoledor', name: 'Lobito Demoledor', faction: 'ALLY', category: 'Adventure', color: '#7C3AED', scale: 1.15, structureDamageMultiplier: 3, baseDamageMultiplier: 3, aoeStuds: { width: 2, height: 2, dmgMultiplier: 1.0 }, unlockRequirement: { stageCleared: '1-4', cost: 3000 }, stats: { hp: 100, atk: 10, armor: 5, resistance: 0, speed: 3, range: 5, reload: 2.0, dcd: 6.0, cost: 250 }, level10: { hp: 400, atk: 60, armor: 30 }, icons: { ...DEFAULT_STAT_ICONS }, description: 'Tanque lento con martillo de trineo: x3 daño contra estructuras y base, plus AoE de 2x2 studs.' },
    cachorrito_elfo: { id: 'cachorrito_elfo', name: 'Cachorrito Elfo', subtitle: 'Espadita navideña y regalos curativos', faction: 'ALLY', category: 'Special', rarity: 'Special', color: '#22C55E', elfHealSkill: { lifestealRatio: 1.0, giftDropChance: 0.20, giftFuseSeconds: 1.6, giftHealRatio: 0.25, lowHpThresholdRatio: 0.25 }, stats: { hp: 50, atk: 15, armor: 0, resistance: 0, speed: 6, range: 4, reload: 0.75, dcd: 10.0, cost: 120 }, level10: { hp: 220, atk: 65, armor: 0 }, icons: { ...DEFAULT_STAT_ICONS }, description: 'Cura el 100% del daño infligido en cada golpe. Cada baja tiene 20% de soltar un regalo que estalla y cura 25% HP (o cura al 100% si el aliado tiene HP muy bajo).' },
    lobito_regalo_sorpresa: { id: 'lobito_regalo_sorpresa', name: 'Lobito Regalo Sorpresa', subtitle: '¡Sorpresa festiva en el campo!', faction: 'ALLY', category: 'Special', rarity: 'Special', color: '#EF4444', stats: { hp: 110, atk: 20, armor: 5, resistance: 0, speed: 5, range: 4, reload: 1.2, dcd: 12.0, cost: 180 }, level10: { hp: 460, atk: 80, armor: 15 }, icons: { ...DEFAULT_STAT_ICONS }, description: 'Unidad especial del Calendario de Adviento con espíritu navideño combativo.' },
    mini_tanque_dextroyer: { id: 'mini_tanque_dextroyer', name: 'Mini-Tanque Dextroyer', subtitle: 'Torre-Tanque de Cachorritos Constructores', faction: 'ALLY', category: 'Mythic', rarity: 'Mythic', exclusiveBanner: 'destruyelo_todo', color: '#78350F', scale: 1.6, stats: { hp: 420, atk: 140, armor: 18, resistance: 0.15, speed: 2, range: 30, reload: 8.0, dcd: 26.0, cost: 1200 }, level10: { hp: 1850, atk: 560, armor: 45 }, scaling: { finalExplosionBaseDmg: 100, finalExplosionPerLevel: 35 }, dextroyerKit: { volleyInterval: 8.0, detectionRangeStuds: 30, volleyZones: [ { id: 'close', minStuds: 0, maxStuds: 10, label: 'Frente/Ex-punto ciego' }, { id: 'mid', minStuds: 11, maxStuds: 20, label: 'Centro' }, { id: 'far', minStuds: 21, maxStuds: 30, label: 'Línea 30 studs' } ], everyVolleys: 2, volleySpawns: [ { unitId: 'cachorrito_obrero', count: 2 }, { unitId: 'cachorro_demoledor', count: 1 } ], lowHpRatio: 0.25, lowHpInterval: 1.6, lowHpGrenadeChance: 0.55, lowHpSpawnPool: [ { unitId: 'cachorrito_obrero', weight: 0.55 }, { unitId: 'cachorro_demoledor', weight: 0.20 }, { unitId: 'cachorrito_asaltante', weight: 0.15 }, { unitId: 'cachorrito_granadero', weight: 0.10 } ], onDestroySpawns: [ { unitId: 'cachorrito_asaltante', count: 3 }, { unitId: 'cachorrito_granadero', count: 3 }, { unitId: 'cachorro_demoledor', count: 5 }, { unitId: 'cachorrito_obrero', count: 10 } ], finalExplosionRadiusStuds: 6 }, icons: { ...DEFAULT_STAT_ICONS }, description: 'Torre-tanque de madera/bambú/hierro. Salva triple (0-10, 11-20, 21-30 studs) cada 8s. Invoca 2 Obreros + 1 Demoledor cada 2 descargas. Tambalea al 25% HP lanzando granadas/cachorritos. Explosión final + desbandada al morir.' },
    cachorrito_obrero: { id: 'cachorrito_obrero', name: 'Cachorrito Obrero', faction: 'ALLY', category: 'Common', color: '#F8FAFC', scale: 0.72, stats: { hp: 30, atk: 5, armor: 5, resistance: 0, speed: 8, range: 2, reload: 0.5, dcd: 4.0, cost: 0 }, level10: { hp: 120, atk: 20, armor: 15 }, icons: { ...DEFAULT_STAT_ICONS }, description: 'Obrero rápido de la tripulación del Dextroyer.' },
    cachorro_demoledor: { id: 'cachorro_demoledor', name: 'Cachorro Demoledor', faction: 'ALLY', category: 'Rare', color: '#F8FAFC', scale: 1.05, aoeStuds: { width: 2, height: 2, dmgMultiplier: 1.0 }, stats: { hp: 70, atk: 10, armor: 5, resistance: 0, speed: 5, range: 3, reload: 1.5, dcd: 8.0, cost: 0 }, level10: { hp: 280, atk: 40, armor: 15 }, icons: { ...DEFAULT_STAT_ICONS }, description: 'Demoledor con martillo de trineo de la tripulación.' },
    cachorrito_asaltante: { id: 'cachorrito_asaltante', name: 'Cachorrito Asaltante', faction: 'ALLY', category: 'Epic', color: '#F8FAFC', scale: 0.85, magazine: { capacity: 60, reloadSeconds: 3.0 }, stats: { hp: 30, atk: 4, armor: 5, resistance: 0, speed: 2, range: 10, reload: 0.15, dcd: 10.0, cost: 0 }, level10: { hp: 120, atk: 16, armor: 15 }, icons: { ...DEFAULT_STAT_ICONS }, description: 'Asaltante con rifle automático de la tripulación.' },
    cachorrito_granadero: { id: 'cachorrito_granadero', name: 'Cachorrito Granadero', faction: 'ALLY', category: 'Epic', color: '#F8FAFC', scale: 0.85, aoeStuds: { width: 4, height: 4, delaySeconds: 1.0, dmgMultiplier: 1.0 }, stats: { hp: 30, atk: 20, armor: 5, resistance: 0, speed: 4, range: 15, reload: 4.0, dcd: 12.0, cost: 0 }, level10: { hp: 120, atk: 80, armor: 15 }, icons: { ...DEFAULT_STAT_ICONS }, description: 'Granadero con AoE retardado de la tripulación.' },
    lobito_operador: { id: 'lobito_operador', name: 'Lobito Operador', subtitle: '"Cubierta aérea solicitada"', faction: 'ALLY', category: 'Legendary', rarity: 'Legendary', color: '#374151', antiTraits: ['dark'], antiTraitBonus: { dmgMultiplier: 1.5, defenseMultiplier: 1.25 }, operatorKit: { callDelaySeconds: 2.0, jetSpeedPx: 80, jetDamagePerSecond: 60, missileDamage: 50, missileInterval: 1, glockCritChance: 0.20, glockBaseDmg: 12, glockReload: 0.2 }, stats: { hp: 55, atk: 0, armor: 0, resistance: 0.20, speed: 3, range: 15, reload: 999, dcd: 20.0, cost: 500 }, level10: { hp: 280, atk: 0 }, icons: { ...DEFAULT_STAT_ICONS }, description: 'Legendario Anti-Oscuros. Inicialmente inofensivo (ATK 0), pero con 20% Resistencia para sobrevivir cargando su "Furious Airstrike". Tras 2s de llamada, invoca un Jet que recorre TODO el carril en 2s lanzando misiles (50 DMG c/0.2s). Tras esto, equipa Glock 17 permanentemente (20% crit x3).' },
    
    // ✅ NUEVAS UNIDADES FESTIVAS
    lobito_celebratorio: { 
        id: 'lobito_celebratorio', name: 'Lobito Celebratorio', subtitle: '"¡Guirnaldas y garrazos!"', faction: 'ALLY', category: 'Common', rarity: 'Common', color: '#EF4444', spotsColor: '#22C55E', scale: 0.9, antiTraits: ['traitless'], antiTraitBonus: { dmgMultiplier: 1.5, defenseMultiplier: 1.25 }, stats: { hp: 100, atk: 15, armor: 5, resistance: 0.2, speed: 3, range: 4, reload: 1.0, dcd: 4.0, cost: 80 }, level10: { hp: 420, atk: 60, armor: 20 }, icons: { ...DEFAULT_STAT_ICONS }, description: 'Unidad común con guirnalda navideña. x1.5 Daño y x1.25 Defensa contra enemigos sin rasgos (Traitless).' 
    },
    lobito_snowtrooper: { 
        id: 'lobito_snowtrooper', name: 'Lobito Snowtrooper', subtitle: '"El frío nunca se detiene... hasta que recarga"', faction: 'ALLY', category: 'Rare', rarity: 'Rare', color: '#A5D6FF', magazine: { capacity: 60, reloadSeconds: 3.0 }, chillOnHit: { enabled: true, durationSeconds: 2.0, speedMultiplier: 0.6, reloadMultiplier: 1.4 }, projectile: { type: 'snowball', speedPx: 480, radius: 5, color: '#E0F2FE' }, stats: { hp: 60, atk: 4, armor: 0, resistance: 0.2, speed: 3, range: 20, reload: 0.2, dcd: 10.0, cost: 400 }, level10: { hp: 240, atk: 16 }, icons: { ...DEFAULT_STAT_ICONS }, description: 'Artillero invernal con mag de 60 bolas. Aplica Chill (slow a Speed/Reload) al impactar. Tras vaciar su mag, recarga 3s.' 
    },
    lobito_reno: { 
        id: 'lobito_reno', name: 'Lobito Reno', subtitle: '"¡Astazos y regalos para la manada!"', faction: 'ALLY', category: 'Epic', rarity: 'Epic', color: '#D97706', beltColor: '#EF4444', giftDropChance: 0.25, giftHealAmount: 15, stats: { hp: 120, atk: 10, armor: 0, resistance: 0, speed: 10, range: 4, reload: 0.5, dcd: 12.0, cost: 750 }, level10: { hp: 500, atk: 40 }, icons: { ...DEFAULT_STAT_ICONS }, description: 'Rusher veloz (Speed 10) con astas. Al matar tiene 25% chance de soltar un regalo que cura +15 HP a aliados cercanos.' 
    },
  // ✅ AÑADIR ESTO EN FALLBACK_UNITS.allies, DESPUÉS DE lobito_reno
lobito_trineo_veloz: { 
    id: 'lobito_trineo_veloz', name: 'Lobito Trineo Veloz', subtitle: '"¡Nadie me alcanza con este trineo!"', 
    faction: 'ALLY', category: 'Epic', rarity: 'Epic', color: '#D97706', beltColor: '#EF4444', 
    stats: { hp: 140, atk: 12, armor: 0, resistance: 0, speed: 12, range: 4, reload: 0.45, dcd: 14.0, cost: 850 }, 
    level10: { hp: 580, atk: 48 }, icons: { ...DEFAULT_STAT_ICONS }, 
    description: 'Rusher definitivo (Speed 12) con trineo navideño. Ignora knockback leve y tiene +20% ATK vs enemigos ralentizados por Chill.' 
}
},
enemies: {
    lobito: { id: 'lobito', name: 'Lobito', faction: 'ENEMY', traits: [], color: '#E2E8F0', chapter0Multiplier: 0.5, stats: { hp: 50, atk: 10, armor: 0, resistance: 0, speed: 4, range: 3, reload: 2.0, dcd: 3.0, cost: 50 }, icons: { ...DEFAULT_STAT_ICONS } },
    lobito_obrero: { id: 'lobito_obrero', name: 'Lobito Obrero', faction: 'ENEMY', traits: [], color: '#F59E0B', chapter0Multiplier: 0.5, stats: { hp: 30, atk: 4, armor: 0, resistance: 0, speed: 3, range: 4, reload: 4.0, dcd: 4.0, cost: 100 }, wallSkill: { wallId: 'pared_concreto', wallName: 'Pared de Concreto', everyAttacks: 3, startCharged: true, hpMultiplier: 3, durationSeconds: 11.0 }, icons: { ...DEFAULT_STAT_ICONS } },
    lobito_espadachin: { id: 'lobito_espadachin', name: 'Lobito Espadachín', faction: 'ENEMY', traits: [], color: '#DE6294', chapter0Multiplier: 0.5, stats: { hp: 70, atk: 15, armor: 0, resistance: 0, speed: 4, range: 5, reload: 1.0, dcd: 5.0, cost: 150 }, icons: { ...DEFAULT_STAT_ICONS } },
    lobito_resortero: { id: 'lobito_resortero', name: 'Lobito Resortero', faction: 'ENEMY', traits: [], color: '#67C8F5', chapter0Multiplier: 0.5, projectile: { type: 'pelotita', speedPx: 480, radius: 4, color: '#67C8F5' }, stats: { hp: 40, atk: 8, armor: 0, resistance: 0, speed: 4, range: 12, reload: 0.5, dcd: 6.0, cost: 200 }, icons: { ...DEFAULT_STAT_ICONS } },
    cachorrito_travieso: { id: 'cachorrito_travieso', name: 'Cachorrito Travieso', faction: 'ENEMY', traits: [], color: '#FFF7F0', scale: 0.68, chapter0Multiplier: 0.5, stats: { hp: 20, atk: 4, armor: 0, resistance: 0, speed: 8, range: 2, reload: 0.4, dcd: 1.0, cost: 20 }, icons: { ...DEFAULT_STAT_ICONS } },
    lobito_dodgeball: { id: 'lobito_dodgeball', name: 'Lobito Dodgeball', faction: 'ENEMY', traits: [], color: '#FB7185', chapter0Multiplier: 0.5, knockbackOnHit: { enabled: true, distancePx: 18 }, projectile: { type: 'dodgeball', speedPx: 440, radius: 6, color: '#FB7185' }, stats: { hp: 80, atk: 20, armor: 0, resistance: 0, speed: 2, range: 15, reload: 3.0, dcd: 8.0, cost: 300 }, icons: { ...DEFAULT_STAT_ICONS } },
    lobito_paintball: { id: 'lobito_paintball', name: 'Lobito Paintball', faction: 'ENEMY', traits: [], color: '#A855F7', chapter0Multiplier: 0.5, projectile: { type: 'paintball', speedPx: 460, radius: 5, color: '#A855F7' }, stats: { hp: 30, atk: 20, armor: 0, resistance: 0, speed: 2, range: 30, reload: 4.0 }, icons: { ...DEFAULT_STAT_ICONS } },
    lobita_daga_agil: { id: 'lobita_daga_agil', name: 'Lobita Daga Ágil', faction: 'ENEMY', traits: [], color: '#8074E7', chapter0Multiplier: 0.5, daggerDashSkill: { everyAttacks: 10, startCharged: true, jumpStuds: 10, damageMultiplier: 3.0 }, stats: { hp: 40, atk: 10, armor: 0, resistance: 0, speed: 5, range: 4, reload: 1.0, dcd: 5.0, cost: 180 }, icons: { ...DEFAULT_STAT_ICONS } },
    lobito_katana: { id: 'lobito_katana', name: 'Lobito Katana', faction: 'ENEMY', traits: [], color: '#F43F5E', chapter0Multiplier: 0.5, stats: { hp: 80, atk: 10, armor: 0, resistance: 0, speed: 6, range: 4, reload: 1.0, dcd: 7.0, cost: 240 }, icons: { ...DEFAULT_STAT_ICONS } },
    lobito_patinador: { id: 'lobito_patinador', name: 'Lobito Patinador', faction: 'ENEMY', traits: [], color: '#38BDF8', chapter0Multiplier: 0.5, skaterRecoilSkill: { selfPushStuds: 4, targetPushStuds: 8 }, stats: { hp: 70, atk: 20, armor: 10, resistance: 0, speed: 8, range: 2, reload: 2.0, dcd: 6.0, cost: 200 }, icons: { ...DEFAULT_STAT_ICONS } },
    lobito_demoledor: { id: 'lobito_demoledor', name: 'Lobito Demoledor', faction: 'ENEMY', traits: [], color: '#7C3AED', scale: 1.15, structureDamageMultiplier: 3, baseDamageMultiplier: 3, aoeStuds: { width: 2, height: 2, dmgMultiplier: 1.0 }, stats: { hp: 100, atk: 10, armor: 5, resistance: 0, speed: 3, range: 5, reload: 2.0, dcd: 6.0, cost: 250 }, icons: { ...DEFAULT_STAT_ICONS }, description: 'Tanque lento con martillo de trineo: x3 daño contra estructuras y base, plus AoE de 2x2 studs.' },
    lobito_ragefuel: { id: 'lobito_ragefuel', name: 'Lobito Ragefuel', faction: 'ENEMY', traits: [], color: '#EA580C', dynamicReload: { baseReload: 0.75, minReload: 0.3, maxReload: 0.75, hpStep: 15, reloadChangePerStep: 0.05 }, stats: { hp: 300, atk: 15, armor: 10, resistance: 0, speed: 5, range: 3, reload: 0.75, dcd: 6.0, cost: 400 }, icons: { ...DEFAULT_STAT_ICONS }, description: 'Tanque agresivo: su recarga se acelera (-0.05s) cada 15 HP perdidos y se ralentiza (+0.05s) cada 15 HP recuperados. Rango: 0.3s - 0.75s.' },
    lobito_herboost: { id: 'lobito_herboost', name: 'Lobito Herboost', faction: 'ENEMY', traits: [], color: '#84CC16', subtitle: '"We are together and bulletproof"', burstHealSkill: { maxTicks: 60, tickInterval: 0.2, healPerTickMultiplier: 1.0, forcedRestSeconds: 5.0, restDurationPerTickUsed: 0.5 }, stats: { hp: 150, atk: 5, armor: 0, resistance: 0, speed: 8, range: 15, reload: 0.2, dcd: 15.0, cost: 400 }, icons: { ...DEFAULT_STAT_ICONS }, description: 'Soporte enemigo: cura aliados cercanos cada 0.2s. Si agota sus 60 ticks, se desmaya 5s + 0.5s por tick usado.' },
    lobito_trickpound: { id: 'lobito_trickpound', name: 'Lobito Trickpound', faction: 'ENEMY', traits: [], color: '#0655D4', subtitle: '"¿Me ves? ¡JAJA!"', trickJumpSkill: { airTimeSeconds: 2.0, dodgeChance: 0.5, landingDamage: 10, aoeRadiusStuds: 2, postLandRest: 1.0 }, stats: { hp: 225, atk: 10, armor: 0, resistance: 0, speed: 6, range: 2, reload: 3.0, dcd: 8.0, cost: 300 }, icons: { ...DEFAULT_STAT_ICONS }, description: 'Saltador evasivo: permanece en el aire 2s con 50% dodge. Al aterrizar hace 10 DMG fijo + AoE de 2 studs. Ciclo: 2s aire + 1s descanso.' },
    kitsunito_ninja: { id: 'kitsunito_ninja', name: 'Kitsunito Ninja', faction: 'ENEMY', traits: ['red'], color: '#EF4444', chapter0Multiplier: 0.5, projectile: { type: 'shuriken', speedPx: 520, radius: 5, color: '#F87171', burstCount: 3, burstInterval: 0.1 }, lowHpBurstSkill: { hpThresholdRatio: 0.5, atkMultiplier: 1.5, blastForwardStuds: 5, blastBackwardStuds: 5, blastDamageMultiplier: 3.0 }, stats: { hp: 100, atk: 5, armor: 0, resistance: 0, speed: 6, range: 9, reload: 1.0 }, icons: { ...DEFAULT_STAT_ICONS } },
    lobito_espadachin_dual: { id: 'lobito_espadachin_dual', name: 'Lobito Espadachín Dual', faction: 'ENEMY', enemyExclusive: true, traits: [], color: '#EC4899', chapter0Multiplier: 0.5, immunities: { stun: true, knockback: true, freeze: false }, knockbackImmune: true, stats: { hp: 250, atk: 20, armor: 0, resistance: 0, speed: 3, range: 5, reload: 0.75 }, icons: { ...DEFAULT_STAT_ICONS }, description: 'Enemigo exclusivo inmune al aturdimiento y empuje. Realiza un combo letal: Corte Derecho + Corte Izquierdo + Giro de 4 ticks (Daño total: ATK * 3).' },
    steelfang: { id: 'steelfang', name: 'Steelfang', faction: 'ENEMY', isBoss: true, traits: [], color: '#64748B', scale: 1.35, chapter0Multiplier: 1.0, immunities: { stun: true, knockback: true, freeze: false }, knockbackImmune: true, steelfangKit: { restSeconds: 5.0, backflipStuds: 10, airSlashTravelStuds: 30, airSlashDamageMultiplier: 0.45, airSlashKnockbackStuds: 4, enrageHpThresholdRatio: 0.2, enrageReload: 0.5, enrageRestSeconds: 2.0, enrageSummons: [ { unitId: 'lobito_espadachin_dual', count: 2 }, { unitId: 'kitsunito_ninja', count: 2 } ], summonComboThreshold: 2, summonPool: [ { unitId: 'lobito_katana', count: 2 }, { unitId: 'kitsunito_ninja', count: 2 } ], guaranteedSummon: { unitId: 'lobito_espadachin_dual', count: 1 } }, stats: { hp: 1000, atk: 50, armor: 0, resistance: 0, speed: 2, range: 5, reload: 1.0 }, icons: { ...DEFAULT_STAT_ICONS }, description: 'Jefe del Chapter 0. Tras completar 2 combos de espada, choca sus katanas para invocar refuerzos antes de descansar.' },
    lobito_maratonero: { id: 'lobito_maratonero', name: 'Lobito Maratonero', faction: 'ENEMY', traits: [], color: '#F97316', chapter0Multiplier: 1.0, stats: { hp: 60, atk: 12, armor: 0, resistance: 0, speed: 7, range: 3, reload: 0.4, dcd: 8.0, cost: 200 }, icons: { ...DEFAULT_STAT_ICONS }, description: 'Ignora a todas las unidades aliadas. Su único objetivo es llegar a tu base y darle zarpazos cada 0.4s sin parar.' },
// ✅ WINTERFLUFFIES - NUEVA RAZA INVERNAL
wintefluffy_empujador: {
    id: 'wintefluffy_empujador',
    name: 'Wintefluffy Empujador',
    faction: 'ENEMY',
    traits: ['winter'],
    color: '#E0F2FE', // Azul hielo muy claro
    scale: 0.85,
    chapter0Multiplier: 1.0,
    // ✅ INMUNIDADES COMPLETAS AL FRÍO
    immunities: { stun: false, knockback: true, freeze: true },
    knockbackImmune: true,
    chillImmune: true, // ✅ NUEVA PROPIEDAD: Inmune al Chill
    // Stats basados en Lobito Reno (melee rusher)
    stats: { 
        hp: 100, 
        atk: 12, 
        armor: 0, 
        resistance: 0.1, 
        speed: 8, // Rápido como el Reno
        range: 4, 
        reload: 0.5, 
        dcd: 10.0, 
        cost: 0 // No se spawnea directamente, solo desde el trineo
    },
    icons: { ...DEFAULT_STAT_ICONS },
    description: 'Wintefluffy que empuja el trineo. Inmune a slow, chill y freeze. Ataca como melee rusher.'
},
wintefluffy_jugueton: {
    id: 'wintefluffy_jugueton',
    name: 'Wintefluffy Juguetón',
    faction: 'ENEMY',
    traits: ['winter'],
    color: '#BAE6FD', // Azul cielo
    scale: 0.7,
    chapter0Multiplier: 1.0,
    immunities: { stun: false, knockback: true, freeze: true },
    knockbackImmune: true,
    chillImmune: true,
    // Híbrido Resortero + Snowtrooper
    projectile: { 
        type: 'snowball', 
        speedPx: 480, 
        radius: 5, 
        color: '#E0F2FE',
        appliesChill: true, // ✅ NUEVO: Aplica Chill al impactar
        chillDuration: 2.0,
        chillSpeedMultiplier: 0.6,
        chillReloadMultiplier: 1.4
    },
    stats: { 
        hp: 60, 
        atk: 6, 
        armor: 0, 
        resistance: 0, 
        speed: 3, 
        range: 18, 
        reload: 1.0, // 0.4s backswing + 0.6s para hacer nueva bola
        dcd: 8.0, 
        cost: 0
    },
    icons: { ...DEFAULT_STAT_ICONS },
    description: 'Wintefluffy juguetón que lanza bolas de nieve con Chill. Inmune a slow/chill/freeze.'
},
trineo_wintefluffies: {
    id: 'trineo_wintefluffies',
    name: 'Trineo de Wintefluffies',
    faction: 'ENEMY',
    traits: ['winter', 'structure'],
    color: '#DC2626', // Rojo navideño
    scale: 1.4,
    chapter0Multiplier: 1.0,
    isTrineo: true, // ✅ MARCADOR ESPECIAL
    immunities: { stun: true, knockback: true, freeze: true },
    knockbackImmune: true,
    chillImmune: true,
    // Contenedor de unidades
    trineoContents: {
        empujadores: { unitId: 'wintefluffy_empujador', count: 2 },
        juguetones: { unitId: 'wintefluffy_jugueton', count: 4 }
    },
    stats: { 
        hp: 400, // Resistente pero no invencible
        atk: 0, // No ataca directamente
        armor: 5, 
        resistance: 0.2, 
        speed: 5, // Se mueve como el Patinador
        range: 0, 
        reload: 999, 
        dcd: 15.0, 
        cost: 0
    },
    icons: { ...DEFAULT_STAT_ICONS },
    description: 'Trineo navideño tirado por 2 Wintefluffies. Al destruirlo, libera 2 empujadores (melee) y 4 juguetones (ranged con Chill).'
},
cachorro_jugador_hockey: {
    id: 'cachorro_jugador_hockey',
    name: 'Cachorro Jugador de Hockey',
    faction: 'ENEMY',
    traits: ['winter'],
    color: '#F97316',
    scale: 0.9,
    chapter0Multiplier: 1.0,
    immunities: { stun: false, knockback: true, freeze: true },
    knockbackImmune: true,
    chillImmune: true,
    hockeyKit: {
        // ✅ DISCO DE VENGANZA (one-shot al morir hermano)
        revengeDiscSpeed: 800,
        revengeDiscDamageMultiplier: 2.0,
        revengeDiscColor: '#FBBF24',
        // ✅ ENRAGE PERMANENTE
        enrageDamageMultiplier: 1.5,
        enrageReloadMultiplier: 0.6,
        enrageSpeedBonus: 3,
        enrageProjectileColor: '#EF4444',
        // Stats normales
        normalProjectileSpeed: 400,
        normalRange: 15,
        normalProjectileColor: '#1E293B'
    },
    stats: { 
        hp: 120, 
        atk: 18, 
        armor: 5, 
        resistance: 0.1, 
        speed: 5, 
        range: 15, 
        reload: 2.5, 
        dcd: 12.0, 
        cost: 0 
    },
    icons: { ...DEFAULT_STAT_ICONS },
    description: 'Este lobito es un jugador bastante optimista, aunque también un tanto vulnerable... aunque esa vulnerabilidad logró manifestarla en forma de venganza, venganza sorprendentemente más fuerte que la de sus dos ídolos: Norman y Viking, personajes de otro universo.'
},
  lobito_constructor: {
    id: 'lobito_constructor',
    name: 'Lobito Constructor',
    faction: 'ENEMY',
    traits: [],
    color: '#F59E0B',
    scale: 1.15,
    chapter0Multiplier: 1.0,
    isMiniBoss: true,
    immunities: { stun: true, knockback: true, freeze: false },
    knockbackImmune: true,
    stats: {
        hp: 200,
        atk: 10,
        armor: 5,
        resistance: 0,
        speed: 2,
        range: 4,
        reload: 2.0,
        dcd: 8.0,
        cost: 0
    },
    icons: { ...DEFAULT_STAT_ICONS },
    description: 'Mini-jefe constructor: levanta Paredes Reforzables permanentes cada 14s (7 ataques). Las paredes son omni-inmunes a efectos de estado y solo pueden ser reparadas/reforzadas por Lobitos Obreros aliados.'
},
  turbofury_wolf: {
    id: 'turbofury_wolf',
    name: 'Turbofury Wolf',
    faction: 'ENEMY',
    traits: ['dark'],
    color: '#FDFDFD', // Blanco base (cambia a naranja/rojo según HP)
    armorColor: '#DC2626', // Armadura rojo acero
    helmetColor: '#000000', // Casco negro
    scale: 1.3,
    chapter0Multiplier: 1.0,
    isMiniBoss: true,
    immunities: { stun: true, knockback: true, freeze: true },
    knockbackImmune: true,
    chillImmune: true,
    turbofuryKit: {
        enrageHpRatio: 0.2, // 20% HP
        enrageSpeed: 12,
        enrageReload: 0.25, // Golpes ultra rápidos
        spinAoERadiusStuds: 3,
        spinAoEDamageMultiplier: 1.5,
        selfBurnPerHit: 25 // Se quema 25 HP por cada golpe en modo inferno
    },
    stats: {
        hp: 1500, // Tanque de vidrio: mucha vida, poca armadura
        atk: 35,
        armor: 2, // Baja armadura: el DPS lo derrite si se enfoca
        resistance: 0.1,
        speed: 6, // Velocidad base (aumenta con el daño)
        range: 2, // Melee (para el giro)
        reload: 1.2,
        dcd: 15.0,
        cost: 0
    },
    icons: { ...DEFAULT_STAT_ICONS },
    description: 'La pesadilla de Coil Chaos. Se vuelve más rápido y naranja a medida que pierde vida. Al 20% de HP, entra en "Modo Inferno": gira a 12 de Speed causando daño en área, pero se quema a sí mismo por cada golpe.'
},
  crimson_tempest: {
    id: 'crimson_tempest',
    name: 'Crimson Tempest',
    faction: 'ENEMY',
    isBoss: true,
    isWeeklyBoss: true,
    traits: ['dark'],
    color: '#DC2626', // Rojo carmesí
    armorColor: '#7F1D1D', // Rojo oscuro para armadura
    helmetColor: '#1F2937', // Gris oscuro para casco
    scale: 1.5,
    chapter0Multiplier: 1.0,
    immunities: { stun: true, knockback: true, freeze: true },
    knockbackImmune: true,
    chillImmune: true,
    crimsonTempestKit: {
        // Fase 1: Granadas y Grito de Guerra
        grenadeInterval: 30, // Cada 30 disparos
        grenadeCount: 2,
        grenadeBlindDuration: 2.0, // Segundos de ceguera
        warCryInterval: 60, // Después de 60 disparos (30 + 30)
        warCryExplosiveShots: 30,
        warCryExplosionRadius: 2, // studs
        warCryExplosionDamage: 15,
        
        // Fase 2: Carga Final
        criticalHpThreshold: 500, // 500 HP en base, 3500 en semanal
        chargeWindUp: 0.3, // Segundos de pausa entre choques
        chargeSpeed: 8,
        chargeDamage: 80,
        chargeKnockback: 12, // studs
        baseExplosionDamage: 6000,
        deathExplosionDamage: 300,
        deathExplosionRadius: 20 // studs
    },
    stats: {
        hp: 1500,
        atk: 5,
        armor: 10,
        resistance: 0,
        speed: 0.75,
        range: 26,
        reload: 0.3,
        dcd: 30.0,
        cost: 0
    },
    icons: { ...DEFAULT_STAT_ICONS },
    description: 'Boss Semanal: Tempestad Carmesí. Fase 1: Granadas cegadoras y disparos explosivos. Fase 2: Carga suicida hacia tu base.'
}
}
};
  
const CHAPTER_0_STAGES = [
  { chapter: 0, stage: 1, name: 'Hello World', arenaLengthStuds: 40, description: 'Tu primera escaramuza en Initiation Meadows. Límite de 3 enemigos.', rewardCoins: 1000, replayCoins: 300, enemyMultiplier: 0.5, enemyBase: { hp: 250, maxHp: 250 }, allyBase: { hp: 250, maxHp: 250 }, fieldLimits: { maxEnemiesInField: 3, perUnitLimit: {} }, spawns: { mode: 'loop', interval: 5.0, unitId: 'lobito' } },
  { chapter: 0, stage: 2, name: 'Concrete Paws', arenaLengthStuds: 50, description: '5 Lobitos + 1 Lobito Obrero + su Pared de Concreto ocupan exactamente los 7 cupos.', rewardCoins: 1500, replayCoins: 450, unlockReward: 'lobito_obrero', enemyMultiplier: 0.5, enemyBase: { hp: 350, maxHp: 350 }, allyBase: { hp: 300, maxHp: 300 }, fieldLimits: { maxEnemiesInField: 7, perUnitLimit: { lobito: 5, lobito_obrero: 1 } }, spawns: { mode: 'pattern', loop: true, cycleDuration: 12.0, events: [{ at: 4.0, unitId: 'lobito', count: 1 }, { at: 8.0, unitId: 'lobito', count: 1 }, { at: 12.0, unitId: 'lobito_obrero', count: 1 }] } },
  { chapter: 0, stage: 3, name: 'Sharp Claws', arenaLengthStuds: 60, description: 'Cuidado con el Lobito Espadachín (rango 5, recarga 1s). Al ganar podrás reclutarlo por 750 ¢.', rewardCoins: 2000, replayCoins: 600, shopUnlockAvailable: 'lobito_espadachin', enemyMultiplier: 0.5, enemyBase: { hp: 450, maxHp: 450 }, allyBase: { hp: 350, maxHp: 350 }, fieldLimits: { maxEnemiesInField: 6, perUnitLimit: { lobito_espadachin: 1 } }, spawns: { mode: 'pattern', loop: true, cycleDuration: 12.0, events: [{ at: 4.0, unitId: 'lobito', count: 1 }, { at: 8.0, unitId: 'lobito', count: 1 }, { at: 12.0, unitId: 'lobito_espadachin', count: 1 }] } },
  { chapter: 0, stage: 4, name: 'Playful Rush', arenaLengthStuds: 80, description: 'Enjambre veloz de Cachorritos Traviesos y Lobitos Resorteros. Habilita Lobito Resortero (1200 ¢).', rewardCoins: 2500, replayCoins: 750, shopUnlockAvailable: 'lobito_resortero', enemyMultiplier: 0.5, enemyBase: { hp: 550, maxHp: 550 }, allyBase: { hp: 400, maxHp: 400 }, fieldLimits: { maxEnemiesInField: 10, perUnitLimit: { lobito_resortero: 2, lobito: 2 } }, spawns: { mode: 'pattern', loop: true, cycleDuration: 12.0, events: [{ at: 4.0, unitId: 'lobito', count: 1 }, { at: 6.5, unitId: 'cachorrito_travieso', count: 1 }, { at: 7.0, unitId: 'cachorrito_travieso', count: 1 }, { at: 9.0, unitId: 'cachorrito_travieso', count: 1, shout: 'Hey, esperenme', logMsg: 'Cachorrito Travieso: "¡Hey, esperenme!"' }, { at: 12.0, unitId: 'lobito_resortero', count: 1 }] } },
  { chapter: 0, stage: 5, name: 'Four Of A Kind', arenaLengthStuds: 120, description: '¡Alerta del Lobito Oficial! Enemigos al 100% de stats base en una arena larga de 120 studs.', rewardCoins: 5000, replayCoins: 1500, firstClearExtras: { normalWhistles: 1, wolfilletes: 50, unlockFifthSlot: true }, trackKey: 'hardstage', enemyMultiplier: 1.0, enemyBase: { hp: 750, maxHp: 750 }, allyBase: { hp: 500, maxHp: 500 }, fieldLimits: { maxEnemiesInField: 6, perUnitLimit: {} }, spawns: { mode: 'pattern', loop: true, cycleDuration: 11.5, events: [{ at: 4.0, unitId: 'lobito', count: 1 }, { at: 6.5, unitId: 'lobito_obrero', count: 1 }, { at: 9.0, unitId: 'lobito_espadachin', count: 1 }, { at: 11.5, unitId: 'lobito_resortero', count: 1 }] } },
  { chapter: 0, stage: 6, name: 'Chaotic Celebration', arenaLengthStuds: 100, description: 'Avalancha de 5 Cachorritos Traviesos, Resortero y el debut de Lobito Dodgeball. Habilita reclutarlo por 2500 ¢.', rewardCoins: 2800, replayCoins: 850, shopUnlockAvailable: 'lobito_dodgeball', enemyMultiplier: 0.5, enemyBase: { hp: 650, maxHp: 650 }, allyBase: { hp: 450, maxHp: 450 }, fieldLimits: { maxEnemiesInField: 12, perUnitLimit: { lobito_dodgeball: 1 } }, spawns: { mode: 'pattern', loop: true, cycleDuration: 12.0, events: [{ at: 3.0, unitId: 'cachorrito_travieso', count: 1 }, { at: 3.2, unitId: 'cachorrito_travieso', count: 1 }, { at: 3.4, unitId: 'cachorrito_travieso', count: 1 }, { at: 3.6, unitId: 'cachorrito_travieso', count: 1 }, { at: 3.8, unitId: 'cachorrito_travieso', count: 1 }, { at: 4.0, unitId: 'lobito_resortero', count: 1 }, { at: 4.5, unitId: 'lobito_dodgeball', count: 1 }] } },
  { chapter: 0, stage: 7, name: 'Knives & Swords', arenaLengthStuds: 100, description: 'Duelo de filos: Lobitos Espadachines y el debut de Lobita Daga Ágil. Habilita reclutarla por 50 Wolfilletes.', rewardCoins: 3200, replayCoins: 950, firstClearExtras: { normalWhistles: 1 }, shopUnlockAvailable: 'lobita_daga_agil', enemyMultiplier: 0.5, enemyBase: { hp: 720, maxHp: 720 }, allyBase: { hp: 500, maxHp: 500 }, fieldLimits: { maxEnemiesInField: 12, perUnitLimit: { lobito_espadachin: 5 } }, spawns: { mode: 'pattern', loop: true, cycleDuration: 22.0, events: [{ at: 4.0, unitId: 'lobito', count: 1 }, { at: 8.0, unitId: 'lobito_espadachin', count: 1 }, { at: 10.0, unitId: 'lobita_daga_agil', count: 1, logMsg: '¡Lobita Daga Ágil irrumpe en el escenario!' }, { at: 13.0, unitId: 'lobito_espadachin', count: 1 }, { at: 15.0, unitId: 'lobito_espadachin', count: 1 }, { at: 19.0, unitId: 'lobito', count: 1 }, { at: 22.0, unitId: 'lobita_daga_agil', count: 1 }] } },
  { chapter: 0, stage: 8, name: 'Slashmania', arenaLengthStuds: 120, description: '¡Tormenta de hojas y el debut del primer enemigo Rojo: Kitsunito Ninja! Enemigos al 80% de stats base.', rewardCoins: 3800, replayCoins: 1150, enemyMultiplier: 0.8, enemyBase: { hp: 850, maxHp: 850 }, allyBase: { hp: 550, maxHp: 550 }, fieldLimits: { maxEnemiesInField: 15, perUnitLimit: { kitsunito_ninja: 2, lobito_espadachin: 4 } }, spawns: { mode: 'pattern', loop: true, cycleDuration: 14.0, events: [{ at: 3.0, unitId: 'lobito_katana', count: 1 }, { at: 5.0, unitId: 'lobito_espadachin', count: 1 }, { at: 6.0, unitId: 'lobito_espadachin', count: 1 }, { at: 9.0, unitId: 'kitsunito_ninja', count: 1, logMsg: '¡Kitsunito Ninja (Rojo) entra en escena!' }, { at: 11.0, unitId: 'lobita_daga_agil', count: 1 }, { at: 12.0, unitId: 'lobita_daga_agil', count: 1 }, { at: 14.0, unitId: 'lobito_katana', count: 1 }] } },
  { chapter: 0, stage: 9, name: 'Last Sunset, Last Trial', theme: 'last_sunset', trackKey: 'outside_the_woodhouse', arenaLengthStuds: 150, description: 'El sol cae sobre la pradera en una arena de 150 studs: 100% stats enemigos, hasta 20 en campo, regreso de Cachorritos Traviesos y el debut de Lobito Espadachín Dual.', rewardCoins: 4500, replayCoins: 1400, enemyMultiplier: 1.0, enemyBase: { hp: 1000, maxHp: 1000 }, allyBase: { hp: 600, maxHp: 600 }, fieldLimits: { maxEnemiesInField: 20, perUnitLimit: {} }, spawns: { mode: 'pattern', loop: true, cycleDuration: 30.0, events: [{ at: 5.0, unitId: 'lobito_espadachin', count: 1 }, { at: 6.0, unitId: 'lobito_espadachin', count: 1 }, { at: 7.0, unitId: 'lobito_espadachin', count: 1 }, { at: 9.0, unitId: 'cachorrito_travieso', count: 1, logMsg: '¡Los Cachorritos Traviesos regresan en manada al atardecer!' }, { at: 9.5, unitId: 'cachorrito_travieso', count: 1 }, { at: 10.0, unitId: 'cachorrito_travieso', count: 1 }, { at: 10.5, unitId: 'cachorrito_travieso', count: 1 }, { at: 11.0, unitId: 'cachorrito_travieso', count: 1 }, { at: 14.0, unitId: 'lobita_daga_agil', count: 1 }, { at: 16.0, unitId: 'lobita_daga_agil', count: 1 }, { at: 19.0, unitId: 'lobito_resortero', count: 1 }, { at: 20.0, unitId: 'lobito_resortero', count: 1 }, { at: 23.0, unitId: 'lobito_dodgeball', count: 1 }, { at: 24.0, unitId: 'lobito_dodgeball', count: 1 }, { at: 30.0, unitId: 'lobito_espadachin_dual', count: 1, logMsg: '¡Lobito Espadachín Dual entra en escena!' }] } },
  { chapter: 0, stage: 10, name: 'Initiation Woodhouse', theme: 'initiation_woodhouse', trackKey: 'steelfang_battle1', arenaLengthStuds: 160, description: '¡Batalla final del Chapter 0 en el dojo de Initiation Woodhouse! Steelfang lidera al 125% de stats y al 20% HP convoca refuerzos rompiendo el límite.', rewardCoins: 6500, replayCoins: 2000, firstClearExtras: { normalWhistles: 2, wolfilletes: 100 }, shopUnlockAvailable: 'lobito_katana', enemyMultiplier: 1.25, enemyBase: { hp: 1500, maxHp: 1500 }, allyBase: { hp: 700, maxHp: 700 }, fieldLimits: { maxEnemiesInField: 18, perUnitLimit: { steelfang: 1, lobito_espadachin_dual: 2, kitsunito_ninja: 2, lobito_dodgeball: 2 } }, spawns: { mode: 'pattern', loop: true, cycleDuration: 30.0, events: [{ at: 0.0, unitId: 'steelfang', count: 1, spawnOnce: true, dialogue: 'Steelfang: "prepare yourself, grasshopper!!"' }, { at: 2.0, unitId: 'lobito_espadachin_dual', count: 1, logMsg: '¡Lobito Espadachín Dual sigue el paso de Steelfang!' }, { at: 4.0, unitId: 'cachorrito_travieso', count: 1 }, { at: 4.5, unitId: 'cachorrito_travieso', count: 1 }, { at: 5.0, unitId: 'cachorrito_travieso', count: 1 }, { at: 5.5, unitId: 'cachorrito_travieso', count: 1 }, { at: 8.0, unitId: 'lobito_katana', count: 1 }, { at: 9.5, unitId: 'lobito_katana', count: 1 }, { at: 11.5, unitId: 'lobita_daga_agil', count: 1 }, { at: 13.5, unitId: 'lobita_daga_agil', count: 1 }, { at: 16.5, unitId: 'lobito_resortero', count: 1 }, { at: 18.0, unitId: 'lobito_resortero', count: 1 }, { at: 19.5, unitId: 'lobito_resortero', count: 1 }, { at: 21.0, unitId: 'kitsunito_ninja', count: 1 }, { at: 25.0, unitId: 'cachorrito_travieso', count: 1 }, { at: 26.5, unitId: 'cachorrito_travieso', count: 1 }, { at: 28.0, unitId: 'cachorrito_travieso', count: 1 }, { at: 30.0, unitId: 'lobito_dodgeball', count: 1 }] } },
  { chapter: 0, stage: 11, name: "Vagabond's Twilight", theme: 'last_sunset', trackKey: 'outside_the_woodhouse', arenaLengthStuds: 170, description: 'Tras la caída de Steelfang, un enigmático Lobito Vagabundo aparece al anochecer. Enemigos al 110% de stats: sobrevive a su emboscada para ganarte su lealtad (se habilita en la tienda por 150 Wolfilletes).', rewardCoins: 7000, replayCoins: 2200, firstClearExtras: { normalWhistles: 1, wolfilletes: 150 }, shopUnlockAvailable: 'lobito_vagabundo', enemyMultiplier: 1.1, enemyBase: { hp: 1600, maxHp: 1600 }, allyBase: { hp: 750, maxHp: 750 }, fieldLimits: { maxEnemiesInField: 16, perUnitLimit: { lobito_vagabundo: 1, kitsunito_ninja: 2, lobita_daga_agil: 3 } }, spawns: { mode: 'pattern', loop: true, cycleDuration: 26.0, events: [{ at: 0.0, unitId: 'lobito', count: 1 }, { at: 2.0, unitId: 'lobito', count: 1 }, { at: 4.0, unitId: 'cachorrito_travieso', count: 1 }, { at: 4.5, unitId: 'cachorrito_travieso', count: 1 }, { at: 7.0, unitId: 'kitsunito_ninja', count: 1, logMsg: '¡Kitsunito Ninja acecha entre las sombras del atardecer!' }, { at: 9.0, unitId: 'lobita_daga_agil', count: 1 }, { at: 11.0, unitId: 'lobito_espadachin', count: 1 }, { at: 13.0, unitId: 'lobita_daga_agil', count: 1 }, { at: 15.0, unitId: 'lobito_resortero', count: 1 }, { at: 17.0, unitId: 'lobito_vagabundo', count: 1, spawnOnce: true, dialogue: 'Lobito Vagabundo: "no busco pelea... pero tampoco huyo de ella."', logMsg: '¡Un misterioso Lobito Vagabundo entra en escena!' }, { at: 19.0, unitId: 'kitsunito_ninja', count: 1 }, { at: 21.0, unitId: 'lobita_daga_agil', count: 1 }, { at: 23.0, unitId: 'lobito_dodgeball', count: 1 }, { at: 26.0, unitId: 'lobito_katana', count: 1 }] } }
];
const CHAPTER_1_STAGES = [
  { chapter: 1, stage: 1, name: 'End Of Beginning', theme: 'on_the_streets', trackKey: 'on_the_streets', arenaLengthStuds: 90, description: 'Primera etapa de The Battle Begins: Lobitos, un Obrero y el debut del temible Lobito Paintball (Rango 30). Al vencerlo podrás reclutarlo por 400 ¢.', rewardCoins: 3000, replayCoins: 900, shopUnlockAvailable: 'lobito_paintball', enemyMultiplier: 1.0, enemyBase: { hp: 900, maxHp: 900 }, allyBase: { hp: 650, maxHp: 650 }, fieldLimits: { maxEnemiesInField: 10, perUnitLimit: { lobito_paintball: 1 } }, spawns: { mode: 'pattern', loop: true, cycleDuration: 13.0, events: [{ at: 3.0, unitId: 'lobito', count: 1 }, { at: 4.0, unitId: 'lobito', count: 1 }, { at: 6.0, unitId: 'lobito_obrero', count: 1 }, { at: 10.0, unitId: 'cachorrito_travieso', count: 1 }, { at: 10.5, unitId: 'cachorrito_travieso', count: 1 }, { at: 11.0, unitId: 'cachorrito_travieso', count: 1 }, { at: 13.0, unitId: 'lobito_paintball', count: 1, logMsg: '¡Lobito Paintball entra en escena! Cuidado: dispara desde 30 studs.' }] } },
  { chapter: 1, stage: 2, name: 'Painting Walls', theme: 'on_the_streets', trackKey: 'on_the_streets', arenaLengthStuds: 105, description: 'El vecindario se llena de trazos y paredes: Cachorritos Traviesos en ráfaga, Lobito Obrero con su Pared de Concreto y Lobito Paintball al 100% de stats.', rewardCoins: 3600, replayCoins: 1100, enemyMultiplier: 1.0, enemyBase: { hp: 1100, maxHp: 1100 }, allyBase: { hp: 700, maxHp: 700 }, fieldLimits: { maxEnemiesInField: 12, perUnitLimit: { lobito_obrero: 2, lobito_paintball: 2 } }, spawns: { mode: 'pattern', loop: true, cycleDuration: 18.0, events: [{ at: 2.5, unitId: 'cachorrito_travieso', count: 1 }, { at: 3.0, unitId: 'cachorrito_travieso', count: 1 }, { at: 3.5, unitId: 'cachorrito_travieso', count: 1 }, { at: 6.0, unitId: 'lobito_obrero', count: 1, logMsg: '¡Lobito Obrero llega listo para levantar paredes!' }, { at: 9.5, unitId: 'cachorrito_travieso', count: 1 }, { at: 10.0, unitId: 'cachorrito_travieso', count: 1 }, { at: 13.0, unitId: 'lobito_paintball', count: 1, logMsg: '¡Lobito Paintball toma posición desde lejos!' }, { at: 15.5, unitId: 'lobito_obrero', count: 1 }, { at: 18.0, unitId: 'lobito_paintball', count: 1 }] } },
  { chapter: 1, stage: 3, name: 'Keep Rolling', theme: 'on_the_streets', trackKey: 'on_the_streets', arenaLengthStuds: 120, description: '¡No pares de rodar! Lobito Patinador debuta al 100% de stats en 120 studs (se empuja 4 studs atrás y empuja al rival 8 studs al chocar), respaldado por Dodgeball y Resortero.', rewardCoins: 4000, replayCoins: 1250, enemyMultiplier: 1.0, enemyBase: { hp: 1250, maxHp: 1250 }, allyBase: { hp: 750, maxHp: 750 }, fieldLimits: { maxEnemiesInField: 14, perUnitLimit: { lobito_dodgeball: 4, lobito_resortero: 3 } }, spawns: { mode: 'pattern', loop: true, cycleDuration: 16.0, events: [{ at: 0.0, unitId: 'lobito_patinador', count: 1, logMsg: '¡Lobito Patinador entra rodando desde el segundo 0!' }, { at: 3.0, unitId: 'lobito_dodgeball', count: 1 }, { at: 4.5, unitId: 'lobito_dodgeball', count: 1 }, { at: 6.0, unitId: 'lobito_dodgeball', count: 1 }, { at: 8.0, unitId: 'lobito_patinador', count: 1, logMsg: '¡Si aguantaste al primero, aquí van otros más!' }, { at: 8.5, unitId: 'lobito_patinador', count: 1 }, { at: 9.0, unitId: 'lobito_patinador', count: 1 }, { at: 11.0, unitId: 'lobito_resortero', count: 1 }, { at: 12.0, unitId: 'lobito_dodgeball', count: 1 }, { at: 13.0, unitId: 'lobito_resortero', count: 1 }] } },
  { chapter: 1, stage: 4, name: 'Crash, Slam & Slice', acronym: 'CSS', theme: 'on_the_streets', trackKey: 'on_the_streets', arenaLengthStuds: 130, description: '¡Choque, martillazo y corte! Protege bien a tus backliners para frenar a los rápidos y aguanta el martillo AoE de Lobito Demoledor (x3 DMG vs estructuras y base). Al ganar podrás reclutarlo por 3000 ¢.', rewardCoins: 4500, replayCoins: 1400, shopUnlockAvailable: 'lobito_demoledor', enemyMultiplier: 1.0, enemyBase: { hp: 1450, maxHp: 1450 }, allyBase: { hp: 800, maxHp: 800 }, fieldLimits: { maxEnemiesInField: 14, perUnitLimit: { lobito_demoledor: 2, lobito_ragefuel: 2, lobito_dodgeball: 2, kitsunito_ninja: 2 } }, spawns: { mode: 'pattern', loop: true, cycleDuration: 49.0, events: [{ at: 3.0, unitId: 'lobito_patinador', count: 1, logMsg: '¡Ráfaga inicial! Lobito Patinador arranca y llegan más detrás.' }, { at: 3.5, unitId: 'lobito_patinador', count: 1 }, { at: 4.1, unitId: 'lobito_ragefuel', count: 1 }, { at: 9.0, unitId: 'lobito_dodgeball', count: 1, logMsg: '¡2 Lobitos Dodgeball y 1 Kitsunito Ninja entran en ráfaga!' }, { at: 9.6, unitId: 'lobito_dodgeball', count: 1 }, { at: 10.2, unitId: 'kitsunito_ninja', count: 1 }, { at: 16.0, unitId: 'lobito_espadachin', count: 1, logMsg: '¡Espadachines, Lobito Demoledor y Ragefuel avanzan en ráfaga!' }, { at: 16.5, unitId: 'lobito_espadachin', count: 1 }, { at: 17.2, unitId: 'lobito_demoledor', count: 1 }, { at: 17.9, unitId: 'lobito_ragefuel', count: 1 }, { at: 25.0, unitId: 'lobito_ragefuel', count: 1, logMsg: '¡Giro de ritmo: doble Lobito Ragefuel y 1 Espadachín!' }, { at: 25.6, unitId: 'lobito_ragefuel', count: 1 }, { at: 26.2, unitId: 'lobito_espadachin', count: 1 }, { at: 33.0, unitId: 'lobito_patinador', count: 1, logMsg: '¡2 Patinadores y 1 Lobito Demoledor entran en ráfaga!' }, { at: 33.5, unitId: 'lobito_patinador', count: 1 }, { at: 34.2, unitId: 'lobito_demoledor', count: 1 }, { at: 41.0, unitId: 'kitsunito_ninja', count: 1, logMsg: '¡Kitsunito Ninja, 2 Dodgeball y 1 Espadachín cierran la tanda!' }, { at: 41.6, unitId: 'lobito_dodgeball', count: 1 }, { at: 42.2, unitId: 'lobito_dodgeball', count: 1 }, { at: 42.8, unitId: 'lobito_espadachin', count: 1 }] } },
  { chapter: 1, stage: 5, name: 'The Four Horsemen of Skating', acronym: '4HS', theme: 'on_the_streets', trackKey: 'its_challenge_time', arenaLengthStuds: 140, description: '¡El primer examen del sector 1 del Chapter 1! Los 4 Jinetes del Patinaje (Patinador, Ragefuel, Herboost y Trickpound) entran en escena. Sobrevive a su sinergia destructiva.', rewardCoins: 5500, replayCoins: 1700, firstClearExtras: { wolfilletes: 50 }, enemyMultiplier: 1.5, enemyBase: { hp: 1600, maxHp: 1600 }, allyBase: { hp: 900, maxHp: 900 }, fieldLimits: { maxEnemiesInField: 16, perUnitLimit: { lobito_patinador: 3, lobito_ragefuel: 2, lobito_trickpound: 1, kitsunito_ninja: 2 } }, spawns: { mode: 'pattern', loop: true, cycleDuration: 60.0, events: [{ at: 2.0, unitId: 'lobito_patinador', count: 1, logMsg: '¡El primer Jinete entra rodando!' }, { at: 8.0, unitId: 'lobito_ragefuel', count: 1, logMsg: '¡Ragefuel acelera su ritmo!' }, { at: 14.0, unitId: 'lobito_patinador', count: 2 }, { at: 20.0, unitId: 'lobito_ragefuel', count: 1 }, { at: 30.0, unitId: 'lobito_trickpound', count: 1, logMsg: '⚠️ ¡TRICKPOUND ENTRA EN ESCENA! Cuidado con sus saltos.' }, { at: 35.0, unitId: 'lobito_herboost', count: 1, logMsg: '💚 ¡HERBOOST ENEMIGO DETECTADO! Prioriza eliminarlo.' }, { at: 42.0, unitId: 'lobito_patinador', count: 3 }, { at: 48.0, unitId: 'lobito_ragefuel', count: 2 }, { at: 55.0, unitId: 'kitsunito_ninja', count: 2 }] } },
  { chapter: 1, stage: 6, name: 'Rat Racing', theme: 'on_the_streets', trackKey: 'on_the_streets', arenaLengthStuds: 100, description: 'Cuidado, aquí corretean por todos lados, ¡hasta hacia tu base!.', rewardCoins: 6000, replayCoins: 2000, firstClearExtras: { normalWhistles: 2 }, enemyMultiplier: 1.0, enemyBase: { hp: 1200, maxHp: 1200 }, allyBase: { hp: 1500, maxHp: 1500 }, fieldLimits: { maxEnemiesInField: 13,  perUnitLimit: { lobito_maratonero: 4} }, spawns: { mode: 'pattern', loop: true, cycleDuration: 9.0, events: [{at: 3.0, unitId: 'lobito_maratonero', count: 1}, {at: 3.5, unitId: 'lobito_maratonero', count: 1}, {at: 4.0, unitId: 'lobito_maratonero', count: 1}, {at: 6.0, unitId: 'cachorrito_travieso', count: 1}, {at: 7.0, unitId: 'cachorrito_travieso', count: 1}, {at: 8.0, unitId: 'cachorrito_travieso', count: 1}, {at: 8.1, unitId: 'lobito_patinador', count: 1} ] } },
  { chapter: 1, stage: 7, name: 'Balling Around', theme: 'on_the_streets', trackKey: 'on_the_streets', arenaLengthStuds: 120, description: 'Aquí empieza la verdadera manía, del sector 1, por suerte, solo son enemigos ranged, facil... ¿verdad?', rewardCoins: 7000, replayCoins: 2200, enemyMultiplier: 1.0, enemyBase: { hp: 1000, maxHp: 1000 }, allyBase: { hp: 1500, maxHp: 1500 }, fieldLimits: { maxEnemiesInField: 15, perUnitLimit: { lobito_paintball: 3} }, spawns: { 
        mode: 'pattern', 
        loop: true, 
        cycleDuration: 15.0, // ✅ Ciclo más rápido para acumular resorteros
        events: [
            // ✅ OLEADA INICIAL DE RESORTEROS (spam temprano)
            { at: 1.5, unitId: 'lobito_resortero', count: 1, logMsg: '🎾 ¡Lobito Resortero toma posición!' },
            { at: 2.5, unitId: 'lobito_resortero', count: 1 },
            { at: 3.5, unitId: 'lobito_resortero', count: 1 },
            { at: 4.5, unitId: 'lobito_resortero', count: 1 },
            
            // ✅ PRIMER DODGEBALL (knockback sorpresa)
            { at: 5.5, unitId: 'lobito_dodgeball', count: 1, logMsg: '⚾ ¡Lobito Dodgeball entra! Cuidado con el knockback.' },
            
            // ✅ MÁS RESORTEROS (acumulación)
            { at: 6.5, unitId: 'lobito_resortero', count: 1 },
            { at: 7.5, unitId: 'lobito_resortero', count: 1 },
            
            // ✅ PRIMER PAINTBALL (rango 30, el más peligroso)
            { at: 8.5, unitId: 'lobito_paintball', count: 1, logMsg: '🎨 ¡PELIGRO! Lobito Paintball dispara desde 30 studs.' },
            
            // ✅ SEGUNDO DODGEBALL
            { at: 9.5, unitId: 'lobito_dodgeball', count: 1 },
            
            // ✅ SPAM FINAL DE RESORTEROS (rangeshield completo)
            { at: 10.5, unitId: 'lobito_resortero', count: 1 },
            { at: 11.5, unitId: 'lobito_resortero', count: 1 },
            
            // ✅ SEGUNDO PAINTBALL
            { at: 12.5, unitId: 'lobito_paintball', count: 1 },
            
            // ✅ RESORTEROS EXTRAS
            { at: 13.5, unitId: 'lobito_resortero', count: 1 },
            { at: 14.5, unitId: 'lobito_resortero', count: 1 }
        ] 
    }
  }
];
const WEEKLY_BOSS_STAGE = [
  {
    chapter: 'weekly_boss',
    stage: 1,
    name: 'Crimson Tempest - Semana 1',
    theme: 'urban_canyon_noon',
    trackKey: 'bloody_warcry',
    arenaLengthStuds: 160,
    description: '¡Boss Semanal! Crimson Tempest al 700% de stats. Fase 1: Granadas cegadoras y disparos explosivos. Fase 2: Carga suicida.',
    rewardCoins: 50000,
    replayCoins: 10000,
    firstClearExtras: { goldenWhistles: 10, wolfilletes: 500 },
    isWeeklyBoss: true, // ✅ MARCADOR ESPECIAL
    enemyMultiplier: 7.0, // 700% stats
    enemyBase: { hp: 5000, maxHp: 5000 },
    allyBase: { hp: 3000, maxHp: 3000 },
    fieldLimits: {
        maxEnemiesInField: 5,
        perUnitLimit: {
            crimson_tempest: 1 // Solo el boss
        }
    },
    spawns: {
        mode: 'pattern',
        loop: false, // No se repite
        cycleDuration: 9999,
        events: [
            { at: 0.0, unitId: 'crimson_tempest', count: 1, logMsg: '🔥 ¡CRIMSON TEMPEST ENTRA EN ESCENA! ¡Prepárate para la tormenta!' }
        ]
    }
}
  ];
const COIL_CHAOS_STAGES = [
  {
    chapter: 'coil_chaos',
    stage: 1,
    name: 'Into The Canyon',
    theme: 'urban_canyon_noon', // Ciudad de edificios altos, mediodía nublado
    trackKey: 'on_the_streets',
    
    arenaLengthStuds: 120,
    description: 'El cañón urbano bajo un cielo nublado. La primera prueba del Caos de Bobinas: una marea de enemigos que no deja de rodar hacia tu base.',
    
    rewardCoins: 4000,
    replayCoins: 1500,
    firstClearExtras: { 
        normalWhistles: 3,
        wolfichas: 2000 
    },
    
    enemyMultiplier: 1.0, // Stats al 100% como pediste
    enemyBase: { hp: 1000, maxHp: 1000 },
    allyBase: { hp: 1800, maxHp: 1800 }, 
    
    fieldLimits: {
        maxEnemiesInField: 12,
        perUnitLimit: {
            lobito: 4,
            lobito_obrero: 3,
            cachorrito_travieso: 4,
            lobito_espadachin: 2,
            lobito_patinador: 2
        }
    },
    
    spawns: {
        mode: 'pattern',
        loop: true,
        cycleDuration: 18.0,
        events: [
            // Oleada inicial de reconocimiento
            { at: 2.0, unitId: 'lobito', count: 1 },
            { at: 3.5, unitId: 'lobito', count: 1 },
            { at: 5.0, unitId: 'lobito', count: 1 },
            { at: 6.5, unitId: 'lobito', count: 1 },
            
            // Refuerzos de infraestructura
            { at: 8.0, unitId: 'lobito_obrero', count: 1, logMsg: '🔨 ¡Obreros enemigos avanzando!' },
            { at: 9.5, unitId: 'lobito_obrero', count: 1 },
            
            // Ráfaga traviesa (con el mensaje icónico)
            { at: 11.0, unitId: 'cachorrito_travieso', count: 1 },
            { at: 12.0, unitId: 'cachorrito_travieso', count: 1 },
            { at: 13.0, unitId: 'cachorrito_travieso', count: 1, logMsg: '⏰ "AGH!! Siempre llego tarde"' },
            
            // Amenazas pesadas al final del ciclo
            { at: 14.5, unitId: 'lobito_espadachin', count: 1, logMsg: '⚔️ ¡Espadachín enemigo!' },
            { at: 15.5, unitId: 'lobito_espadachin', count: 1 },
            { at: 17.0, unitId: 'lobito_patinador', count: 1, logMsg: '🛹 ¡Patinador entra en escena!' }
        ]
    }
},
    {
    chapter: 'coil_chaos',
    stage: 2,
    name: 'Anger Grunts',
    theme: 'urban_canyon_noon', // Ciudad de edificios altos, mediodía nublado
    trackKey: 'on_the_streets',
    
    arenaLengthStuds: 120,
    description: 'Este callejón no parece tener ganas de siquiera saludarte. Prepara tus unidades para esta carrera en descenso... ¡Y Mantén La Calma!',
    
    rewardCoins: 6000,
    replayCoins: 2000,
    firstClearExtras: { 
        normalWhistles: 3 
    },
    
    enemyMultiplier: 1.0, // Stats al 100% como pediste
    enemyBase: { hp: 1000, maxHp: 1000 },
    allyBase: { hp: 1800, maxHp: 1800 }, 
    
    fieldLimits: {
        maxEnemiesInField: 20,
        perUnitLimit: {
          lobito_ragefuel: 3,
          lobito_constructor: 2
        }
    },
    
    spawns: {
        mode: 'pattern',
        loop: true,
        cycleDuration: 26.0,
        events: [
          { at: 3.0, unitId: 'lobito_patinador', count: 1},
          { at: 4.0, unitId: 'lobito_patinador', count: 1},
          { at: 5.0, unitId: 'lobito_patinador', count: 1},
          { at: 7.0, unitId: 'lobito_ragefuel', count: 1, logMsg: 'Lobito Rafgefuel regresa... y no se ve muy contento'},
          { at: 10.0, unitId: 'lobito_patinador', count: 1},
          { at: 12.0, unitId: 'lobito_obrero', count: 1},
          { at: 13.0, unitId: 'lobito_obrero', count: 1},
          { at: 15.0, unitId: 'lobito_constructor', count: 1, logMsg: '¡¡LLEGA UNA VERSIÓN DE ELITE!! estos son mas duros y construyen paredes permanentes y que se mejoran lentamente'},
          { at: 16.5, unitId: 'lobito_ragefuel', count: 1},
          { at: 17.5, unitId: 'lobito_espadachin', count: 1},
          { at: 18.75, unitId: 'lobito_espadachin', count: 1},
          { at: 20.0, unitId: 'lobito_espadachin', count: 1},
          { at: 23.0, unitId: 'lobito_patinador', count: 1},
          { at: 25.0, unitId: 'lobito_patinador', count: 1}
        ]
    }
},
 {
    chapter: 'coil_chaos',
    stage: 3,
    name: 'Skipping Pebbles',
    theme: 'urban_canyon_noon',
    trackKey: 'on_the_streets',
    arenaLengthStuds: 140, // Arena más larga para dar espacio a la fortaleza
    description: 'El polvo del pavimento suele manchar y nada más, acá suele ser señal de amenaza inminente. Prepárate para asediar una verdadera fortaleza enemiga: paredes permanentes, refuerzos constantes y saltarines que ignoran tus defensas.',
    rewardCoins: 8500,
    replayCoins: 2800,
    firstClearExtras: { normalWhistles: 5, wolfilletes: 75 },
    enemyMultiplier: 1.0,
    enemyBase: { hp: 1500, maxHp: 1500 },
    allyBase: { hp: 2200, maxHp: 2200 },
    fieldLimits: {
        maxEnemiesInField: 30, // ✅ Más enemigos en campo (era 22)
        perUnitLimit: {
            lobito_constructor: 3, // ✅ 3 Constructores para múltiples paredes
            lobito_paintball: 4,
            lobito_ragefuel: 4
        }
    },
    spawns: {
        mode: 'pattern',
        loop: true,
        cycleDuration: 35.0, // ✅ Ciclo más largo (era 20s) para acumular enemigos
        events: [
            // === FASE 1: CONSTRUCCIÓN DE LA FORTALEZA (0s - 8s) ===
            { at: 0.5, unitId: 'lobito_constructor', count: 1, logMsg: '🚧 ¡Primer Constructor! La fortaleza comienza a tomar forma.' },
            { at: 2.0, unitId: 'lobito_obrero', count: 1, logMsg: '👷 Obrero avanza para reforzar.' },
            { at: 3.5, unitId: 'lobito_constructor', count: 1, logMsg: '🚧 ¡Segundo Constructor! Más paredes permanentes.' },
            { at: 5.0, unitId: 'lobito_obrero', count: 2, logMsg: '👷 ¡Dos Obreros! Las paredes se refuerzan rápidamente.' },
            { at: 7.0, unitId: 'lobito_paintball', count: 1, logMsg: '🎨 Paintball toma posición tras la fortificación.' },
            
            // === FASE 2: REFUERZO Y PRESIÓN TEMPRANA (8s - 16s) ===
            { at: 8.5, unitId: 'lobito_ragefuel', count: 1, logMsg: '⚡ Ragefuel presiona el flanco.' },
            { at: 10.0, unitId: 'lobito_obrero', count: 2, logMsg: '👷 ¡Más Obreros! Las paredes alcanzan el cap de HP.' },
            { at: 11.5, unitId: 'lobito_paintball', count: 1, logMsg: '🎨 Segundo Paintball. Cortina de fuego activa.' },
            { at: 13.0, unitId: 'lobito_trickpound', count: 1, logMsg: '🦘 ¡Trickpound salta sobre la línea!' },
            { at: 14.5, unitId: 'lobito_ragefuel', count: 1 },
            { at: 16.0, unitId: 'lobita_daga_agil', count: 1, logMsg: '🗡️ Daga Ágil se lanza al ataque.' },
            
            // === FASE 3: FORTALEZA COMPLETA + SALTARINES (16s - 24s) ===
            { at: 17.0, unitId: 'lobito_constructor', count: 1, logMsg: '🚧 ¡Tercer Constructor! La fortaleza es impenetrable.' },
            { at: 18.5, unitId: 'lobito_obrero', count: 2, logMsg: '👷 ¡Obreros reforzando la tercera pared!' },
            { at: 20.0, unitId: 'lobito_paintball', count: 2, logMsg: '🎨 ¡Dos Paintballs más! Rangeshield completo.' },
            { at: 21.5, unitId: 'lobito_trickpound', count: 1 },
            { at: 23.0, unitId: 'lobita_daga_agil', count: 1 },
            
            // === FASE 4: PRESIÓN PESADA (24s - 35s) ===
            { at: 24.5, unitId: 'lobito_demoledor', count: 1, logMsg: '🔨 ¡DEMOLEDOR! x3 daño a estructuras.' },
            { at: 26.0, unitId: 'lobito_ragefuel', count: 2, logMsg: '⚡ ¡Doble Ragefuel! Presión constante.' },
            { at: 28.0, unitId: 'lobito_obrero', count: 2, logMsg: '👷 Últimos Obreros. Todas las paredes al máximo.' },
            { at: 30.0, unitId: 'lobito_demoledor', count: 1, logMsg: '🔨 ¡Segundo Demoledor!' },
            { at: 32.0, unitId: 'lobito_trickpound', count: 1 },
            { at: 33.5, unitId: 'lobita_daga_agil', count: 1 }
        ]
    }
},
  {
    chapter: 'coil_chaos',
    stage: 4,
    name: 'Terminal Strikes',
    theme: 'urban_canyon_noon',
    trackKey: 'on_the_streets',
    arenaLengthStuds: 130,
    description: 'Velocidad terminal y golpes devastadores. El cañón urbano se convierte en una autopista sin ley donde Patinadores, Katanas y Dagas se turnan para destrozarte. Los Ragefuel se vuelven más rápidos cuanto más los golpeas. ¿Fácil? Solo si eres más rápido.',
    rewardCoins: 8000,
    replayCoins: 2500,
    firstClearExtras: { normalWhistles: 5, wolfilletes: 100 },
    enemyMultiplier: 1.15, // Un poco más de presión para que los "strikes" duelan
    enemyBase: { hp: 1400, maxHp: 1400 },
    allyBase: { hp: 1800, maxHp: 1800 },
    fieldLimits: {
        maxEnemiesInField: 22,
        perUnitLimit: {
            lobito_ragefuel: 3 // ✅ ÚNICO con límite, como pediste
        }
    },
    spawns: {
        mode: 'pattern',
        loop: true,
        cycleDuration: 24.0, // ✅ Ciclo legible pero denso (18 spawns por ciclo)
        events: [
            // === FASE 1: ENJAMBRE INICIAL (Spam rápido para establecer presión) ===
            { at: 0.5, unitId: 'cachorrito_travieso', count: 1 },
            { at: 1.2, unitId: 'cachorrito_travieso', count: 1 },
            { at: 1.9, unitId: 'cachorrito_travieso', count: 1 },
            { at: 2.6, unitId: 'cachorrito_travieso', count: 1, logMsg: '🐾 ¡Enjambre travieso bloqueando el camino!' },
            { at: 4.0, unitId: 'lobito_patinador', count: 1, logMsg: '⛸️ ¡Patinador entra a velocidad terminal!' },
            
            // === FASE 2: PRIMEROS STRIKES (Combo de velocidad y precisión) ===
            { at: 6.0, unitId: 'lobito_katana', count: 1, logMsg: '⚔️ ¡Katana enemigo! Corte preciso a Speed 6.' },
            { at: 7.5, unitId: 'lobito_patinador', count: 1 },
            { at: 9.0, unitId: 'lobita_daga_agil', count: 1, logMsg: '🗡️ ¡Daga Ágil salta la línea frontal!' },
            { at: 10.5, unitId: 'lobito_patinador', count: 1 },
            
            // === FASE 3: PESO PESADO + CAOS (Aquí es donde se prueba la defensa) ===
            { at: 12.0, unitId: 'lobito_ragefuel', count: 1, logMsg: '🔥 ¡RAGEFUEL! Se vuelve más rápido al perder HP.' },
            { at: 13.5, unitId: 'lobita_daga_agil', count: 1 },
            { at: 15.0, unitId: 'lobito_katana', count: 1 },
            { at: 16.5, unitId: 'lobito_ragefuel', count: 1, logMsg: '🔥 ¡Segundo Ragefuel! La presión aumenta.' },
            
            // === FASE 4: CLÍMAX DEL CICLO (Todo junto antes del reinicio) ===
            { at: 18.0, unitId: 'lobito_patinador', count: 1 },
            { at: 19.5, unitId: 'lobita_daga_agil', count: 1, logMsg: '🗡️ ¡Daga Ágil cierra el ciclo con salto!' },
            { at: 21.0, unitId: 'lobito_katana', count: 1 },
            { at: 22.5, unitId: 'cachorrito_travieso', count: 2, logMsg: '🐾 ¡Última distracción antes del reinicio!' }
        ]
    }
},
  {
    chapter: 'coil_chaos',
    stage: 5,
    name: 'The First Nightmare',
    theme: 'urban_canyon_noon',
    trackKey: 'nowhere_to_run', // 🎵 Aquí suena "nowhere_to_run_buddy.mp3"
    arenaLengthStuds: 150,
    description: 'La primera pesadilla del cañón. Turbofury Wolf lidera una embestida implacable de Patinadores, Katanas y Ragefuel. No hay dónde esconderse.',
    rewardCoins: 12000,
    replayCoins: 4000,
    firstClearExtras: { goldenWhistles: 5, wolfilletes: 200 },
    enemyMultiplier: 1.5, // Stats al 150% como pediste
    enemyBase: { hp: 2000, maxHp: 2000 },
    allyBase: { hp: 2500, maxHp: 2500 },
    fieldLimits: {
        maxEnemiesInField: 18,
        perUnitLimit: {
            turbofury_wolf: 2, // ✅ Puede haber 2 Turbofury en campo
            lobito_patinador: 5,
            lobito_katana: 2,
            lobito_ragefuel: 2
        }
    },
    spawns: {
        mode: 'pattern',
        loop: true,
        cycleDuration: 28.0, // Ciclo de 28 segundos
        events: [
            // ✅ TURBOFURY WOLF (aparece primero, establece el terror)
            { at: 0.0, unitId: 'turbofury_wolf', count: 1, logMsg: '🔥 ¡TURBOFURY WOLF ENTRA EN ESCENA! ¡Prepárate para la pesadilla!' },
            
            // ✅ RÁFAGA DE PATINADORES (3 unidades seguidas)
            { at: 3.0, unitId: 'lobito_patinador', count: 1 },
            { at: 4.5, unitId: 'lobito_patinador', count: 1 },
            { at: 6.0, unitId: 'lobito_patinador', count: 1 },
            
            // ✅ PRIMER COMBO LETAL (Katana + Ragefuel)
            { at: 9.0, unitId: 'lobito_katana', count: 1, logMsg: '⚔️ ¡Katana enemigo! Corte preciso a Speed 6.' },
            { at: 11.0, unitId: 'lobito_ragefuel', count: 1, logMsg: '🔥 ¡RAGEFUEL! Se vuelve más rápido al perder HP.' },
            
            // ✅ SEGUNDO COMBO LETAL (Katana + Ragefuel)
            { at: 14.0, unitId: 'lobito_katana', count: 1 },
            { at: 16.0, unitId: 'lobito_ragefuel', count: 1, logMsg: '🔥 ¡Segundo Ragefuel! La presión aumenta.' },
            
            // ✅ CIERRE CAÓTICO (2 Patinadores finales)
            { at: 20.0, unitId: 'lobito_patinador', count: 1 },
            { at: 22.0, unitId: 'lobito_patinador', count: 1 }
        ]
    }
},
  {
    chapter: 'coil_chaos',
    stage: 99, // Número de prueba
    name: 'Constructor Test Arena',
    theme: 'urban_canyon_noon',
    trackKey: 'coil_chaos_stage',
    arenaLengthStuds: 140, // Arena larga para ver las mecánicas
    description: 'Etapa de prueba: Constructor con paredes permanentes + sinergia con Obreros',
    rewardCoins: 5000,
    replayCoins: 1500,
    enemyMultiplier: 1.0,
    enemyBase: { hp: 1200, maxHp: 1200 },
    allyBase: { hp: 2000, maxHp: 2000 },
    fieldLimits: {
        maxEnemiesInField: 25,
        perUnitLimit: {
            lobito_constructor: 3, // 3 Constructores para probar
            lobito_obrero: 6      // 6 Obreros para ver la sinergia
        }
    },
    spawns: {
        mode: 'pattern',
        loop: true,
        cycleDuration: 20.0,
        events: [
            // ✅ CONSTRUCTORES (aparecen temprano para construir paredes)
            { at: 2.0, unitId: 'lobito_constructor', count: 1, logMsg: '🔨 ¡Lobito Constructor entra en escena! Construirá una Pared Reforzable permanente.' },
            { at: 8.0, unitId: 'lobito_constructor', count: 1, logMsg: '🔨 ¡Segundo Constructor! Más paredes permanentes.' },
            { at: 14.0, unitId: 'lobito_constructor', count: 1, logMsg: '🔨 ¡Tercer Constructor! La fortaleza se fortalece.' },
            
            // ✅ OBREROS (aparecen después para reparar/reforzar paredes)
            { at: 5.0, unitId: 'lobito_obrero', count: 2, logMsg: '👷 ¡Obreros enemigos! Reparan/refuerzan las paredes al pasar.' },
            { at: 10.0, unitId: 'lobito_obrero', count: 2 },
            { at: 15.0, unitId: 'lobito_obrero', count: 2 }
        ]
    }
}
];
  // ✅ CHRISTMAS RAMPAGE 2026 - 10 ETAPAS (MOLDES BASE)
const CHRISTMAS_RAMPAGE_2026_STAGES = [
    // ============================================
    // PRADERAS NOCTURNAS NEVADAS (Stages 1-2)
    // ============================================
    {
        chapter: 'christmas_rampage_2026',
        stage: 1,
        name: 'Night Of Sleighs',
        theme: 'initiation_meadows_winter_night',
        trackKey: 'merry_but_fun',
        arenaLengthStuds: 150, // ← RELLÉNAME
        description: 'La nieve empieza... y el caos también!!, prepara tus unidades, que vienen los carreristas',
        rewardCoins: 5000,
        replayCoins: 1500,
        firstClearExtras: { cascabeles: 100, normalWhistles: 3 },
        enemyMultiplier: 1.0,
        enemyBase: { hp: 800, maxHp: 800 },
        allyBase: { hp: 1500, maxHp: 1500 },
        fieldLimits: { maxEnemiesInField: 38, perUnitLimit: {} },
        spawns: {
    mode: 'pattern',
    loop: true,
    cycleDuration: 20.0, // Ciclo de 20 segundos
    events: [
        // ✅ CACHORRITOS TRAVIESOS (3 unidades, 3s inicio, 0.5s diferencia)
        { at: 3.0, unitId: 'cachorrito_travieso', count: 1, logMsg: '❄️ ¡Cachorrito Travieso aparece!' },
        { at: 3.5, unitId: 'cachorrito_travieso', count: 1 },
        { at: 4.0, unitId: 'cachorrito_travieso', count: 1 },
        
        // ✅ LOBITOS DEMOLEDORES (2 unidades, 5s inicio, 1s diferencia)
        { at: 5.0, unitId: 'lobito_demoledor', count: 1, logMsg: '🔨 ¡Lobito Demoledor llega con su martillo!' },
        { at: 6.0, unitId: 'lobito_demoledor', count: 1 },
        
        // ✅ LOBITOS PATINADORES (3 unidades, 8s inicio, 0.5s diferencia)
        { at: 8.0, unitId: 'lobito_patinador', count: 1, logMsg: '⛸️ ¡Lobito Patinador entra deslizándose!' },
        { at: 8.5, unitId: 'lobito_patinador', count: 1 },
        { at: 9.0, unitId: 'lobito_patinador', count: 1 },
        
        // ✅ TRINEOS DE WINTERFLUFFIES (2 unidades, 12s inicio, 0.2s diferencia)
        { at: 12.0, unitId: 'trineo_wintefluffies', count: 1, logMsg: '🛷 ¡TRINEO DE WINTERFLUFFIES EN ESCENA! ¡Destruye el trineo para liberar a los pasajeros!' },
        { at: 12.2, unitId: 'trineo_wintefluffies', count: 1 }
    ]
} // ← RELLÉNAME
    },
    {
        chapter: 'christmas_rampage_2026',
        stage: 2,
        name: 'Jingle Paws',
        theme: 'initiation_meadows_winter_night',
        trackKey: 'merry_but_fun',
        arenaLengthStuds: 0,
        description: 'Los Lobitos Patinadores deslizan sobre el hielo. ¡Cuidado con los resbalones!',
        rewardCoins: 6000,
        replayCoins: 1800,
        firstClearExtras: { cascabeles: 150 },
        enemyMultiplier: 0.9,
        enemyBase: { hp: 1000, maxHp: 1000 },
        allyBase: { hp: 1600, maxHp: 1600 },
        fieldLimits: { maxEnemiesInField: 10, perUnitLimit: {} },
        spawns: { mode: 'pattern', loop: true, cycleDuration: 14.0, events: [] }
    },

    // ============================================
    // CABAÑA DE STEELFANG NAVIDEÑA (Stages 3-4)
    // ============================================
    {
        chapter: 'christmas_rampage_2026',
        stage: 3,
        name: 'Cabin Fever',
        theme: 'steelfang_cabin_christmas',
        trackKey: 'merry_but_fun',
        arenaLengthStuds: 0,
        description: 'La cabaña de Steelfang decorada para Navidad. Luces parpadeantes y un árbol gigante.',
        rewardCoins: 7500,
        replayCoins: 2200,
        firstClearExtras: { cascabeles: 200, wolfilletes: 100 },
        enemyMultiplier: 1.0,
        enemyBase: { hp: 1200, maxHp: 1200 },
        allyBase: { hp: 1700, maxHp: 1700 },
        fieldLimits: { maxEnemiesInField: 12, perUnitLimit: {} },
        spawns: { mode: 'pattern', loop: true, cycleDuration: 16.0, events: [] }
    },
    {
        chapter: 'christmas_rampage_2026',
        stage: 4,
        name: 'Fireplace Frenzy',
        theme: 'steelfang_cabin_christmas',
        trackKey: 'merry_but_fun',
        arenaLengthStuds: 0,
        description: 'El calor de la chimenea enloquece a los enemigos. ¡Sobrevive al caos navideño!',
        rewardCoins: 9000,
        replayCoins: 2700,
        firstClearExtras: { cascabeles: 250, goldenWhistles: 3 },
        enemyMultiplier: 1.1,
        enemyBase: { hp: 1400, maxHp: 1400 },
        allyBase: { hp: 1800, maxHp: 1800 },
        fieldLimits: { maxEnemiesInField: 14, perUnitLimit: {} },
        spawns: { mode: 'pattern', loop: true, cycleDuration: 18.0, events: [] }
    },

    // ============================================
    // CALLES NEÓN NAVIDEÑAS (Stages 5-6)
    // ============================================
    {
        chapter: 'christmas_rampage_2026',
        stage: 5,
        name: 'Neon Noel',
        theme: 'urban_streets_neon_christmas',
        trackKey: 'merry_but_fun',
        arenaLengthStuds: 0,
        description: 'Las calles brillan con luces neón navideñas. Rojo, verde y blanco iluminan la nieve.',
        rewardCoins: 11000,
        replayCoins: 3300,
        firstClearExtras: { cascabeles: 300, wolfilletes: 200 },
        enemyMultiplier: 1.2,
        enemyBase: { hp: 1600, maxHp: 1600 },
        allyBase: { hp: 1900, maxHp: 1900 },
        fieldLimits: { maxEnemiesInField: 15, perUnitLimit: {} },
        spawns: { mode: 'pattern', loop: true, cycleDuration: 16.0, events: [] }
    },
    {
        chapter: 'christmas_rampage_2026',
        stage: 6,
        name: 'Blizzard Boulevard',
        theme: 'urban_streets_neon_christmas',
        trackKey: 'merry_but_fun',
        arenaLengthStuds: 0,
        description: 'Una ventisca azota las calles. Los enemigos aparecen entre la nieve cegadora.',
        rewardCoins: 13000,
        replayCoins: 3900,
        firstClearExtras: { cascabeles: 350, goldenWhistles: 5 },
        enemyMultiplier: 1.3,
        enemyBase: { hp: 1800, maxHp: 1800 },
        allyBase: { hp: 2000, maxHp: 2000 },
        fieldLimits: { maxEnemiesInField: 16, perUnitLimit: {} },
        spawns: { mode: 'pattern', loop: true, cycleDuration: 18.0, events: [] }
    },

    // ============================================
    // CAMPO DE PAINTBALL NAVIDEÑO (Stages 7-8)
    // ============================================
    {
        chapter: 'christmas_rampage_2026',
        stage: 7,
        name: 'Tag You\'re It!',
        theme: 'paintball_field_winter',
        trackKey: 'merry_but_fun',
        arenaLengthStuds: 0,
        description: 'Campo de paintball junto a la cascada. Los enemigos morados y naranjas dejan rastros de pintura.',
        rewardCoins: 15000,
        replayCoins: 4500,
        firstClearExtras: { cascabeles: 400, wolfilletes: 300 },
        enemyMultiplier: 1.2,
        enemyBase: { hp: 1700, maxHp: 1700 },
        allyBase: { hp: 2100, maxHp: 2100 },
        fieldLimits: { maxEnemiesInField: 14, perUnitLimit: {} },
        spawns: { mode: 'pattern', loop: true, cycleDuration: 15.0, events: [] }
    },
    {
        chapter: 'christmas_rampage_2026',
        stage: 8,
        name: 'Waterfall Warfare',
        theme: 'paintball_field_winter',
        trackKey: 'merry_but_fun',
        arenaLengthStuds: 0,
        description: 'La batalla se intensifica junto a la cascada congelada. ¡Cuidado con los rastros de pintura!',
        rewardCoins: 17000,
        replayCoins: 5100,
        firstClearExtras: { cascabeles: 450, goldenWhistles: 7 },
        enemyMultiplier: 1.4,
        enemyBase: { hp: 2000, maxHp: 2000 },
        allyBase: { hp: 2200, maxHp: 2200 },
        fieldLimits: { maxEnemiesInField: 16, perUnitLimit: {} },
        spawns: { mode: 'pattern', loop: true, cycleDuration: 16.0, events: [] }
    },

    // ============================================
    // POLO NORTE - FÁBRICA DE SANTA PAWS (Stages 9-10)
    // ============================================
    {
        chapter: 'christmas_rampage_2026',
        stage: 9,
        name: 'Workshop Siege',
        theme: 'north_pole_santa_factory',
        trackKey: 'merry_but_fun',
        arenaLengthStuds: 0,
        description: 'La fábrica de Santa Paws está bajo asedio. Los elfos rebeldes atacan en oleadas.',
        rewardCoins: 20000,
        replayCoins: 6000,
        firstClearExtras: { cascabeles: 500, wolfilletes: 500 },
        enemyMultiplier: 1.5,
        enemyBase: { hp: 2200, maxHp: 2200 },
        allyBase: { hp: 2500, maxHp: 2500 },
        fieldLimits: { maxEnemiesInField: 18, perUnitLimit: {} },
        spawns: { mode: 'pattern', loop: true, cycleDuration: 14.0, events: [] }
    },
    {
        chapter: 'christmas_rampage_2026',
        stage: 10,
        name: 'Steelfang Claus',
        theme: 'north_pole_santa_factory',
        trackKey: 'merry_but_fun',
        arenaLengthStuds: 0,
        description: '¡BOSS FINAL! Steelfang Claus, el guardián corrompido del Polo Norte, te espera junto a la fábrica.',
        rewardCoins: 30000,
        replayCoins: 9000,
        firstClearExtras: { cascabeles: 1000, goldenWhistles: 15, wolfilletes: 1000 },
        enemyMultiplier: 1.6,
        enemyBase: { hp: 2500, maxHp: 2500 },
        allyBase: { hp: 2800, maxHp: 2800 },
        fieldLimits: { maxEnemiesInField: 20, perUnitLimit: {} },
        spawns: { mode: 'pattern', loop: true, cycleDuration: 25.0, events: [] }
    }
];
// ✅ TALLER DE SANTA PAWS - CATÁLOGO Y CONFIGURACIÓN
const SANTA_WORKSHOP_CATALOG = [
    { 
        id: 'wolfichas_box', name: 'Cajita de Wolfichas', type: 'resource', 
        price: 10, currency: 'cascabeles', 
        desc: 'Recibe entre 500 y 2000 Wolfichas aleatorias.',
        rewardFn: () => ({ wolfichas: Math.floor(Math.random() * 1501) + 500 })
    },
    { 
        id: 'festive_cards', name: 'Paquete Cartas Festivas', type: 'gacha', 
        price: 50, currency: 'cascabeles', dailyLimit: 3,
        desc: 'Invoca una unidad navideña exclusiva o temporal.',
        pool: [
            { unitId: 'lobito_celebratorio', weight: 40 },
            { unitId: 'lobito_snowtrooper', weight: 25 },
            { unitId: 'cachorrito_elfo', weight: 15 },
            { unitId: 'lobito_reno', weight: 12 },
            { unitId: 'lobito_regalo_sorpresa', weight: 8 }
        ]
    },
    { 
        id: 'energy_cookies', name: 'Galletas Energéticas', type: 'consumable', 
        price: 25, currency: 'cascabeles', dailyLimit: 2,
        desc: 'Tu próxima batalla inicia con +150 Energía y +20% ATK por 60s.',
        rewardFn: () => ({ specialItem: 'galleta_energetica' })
    },
    { 
        id: 'skate_candy_skin', name: 'Skin: Patineta Caramelo', type: 'cosmetic', 
        price: 75, currency: 'cascabeles', oneTimeOnly: true,
        desc: 'Cambia visualmente la patineta del Lobito Patinador (temporal hasta dic).',
        rewardFn: () => ({ cosmeticSkins: ['patineta_caramelo'] })
    },
    { 
        id: 'magic_yarn', name: 'Ovillo de Lana Mágica', type: 'buff', 
        price: 30, currency: 'cascabeles', dailyLimit: 1,
        desc: '-50% coste de subida de nivel en unidades Special/Adventure por 24h.',
        rewardFn: () => ({ specialItem: 'ovillo_lana_magica' })
    },
    { 
        id: 'battle_tree_deco', name: 'Árbol de Batalla Decorativo', type: 'cosmetic', 
        price: 100, currency: 'cascabeles', oneTimeOnly: true,
        desc: 'Añade un árbol navideño iluminado al fondo de todas las arenas.',
        rewardFn: () => ({ cosmeticSkins: ['arbol_batalla_navidad'] })
    },
    { 
        id: 'mystery_box_wolfy', name: 'Caja Misteriosa de Wolfy', type: 'jackpot', 
        price: 150, currency: 'cascabeles', dailyLimit: 1,
        desc: 'Jackpot navideño. ¿Te atreves?',
        jackpotPool: [
            { chance: 0.60, rewardFn: () => ({ wolfichas: 5000, goldenWhistles: 5 }) },
            { chance: 0.30, rewardFn: () => ({ unlockUnitId: 'lobito_trineo_veloz' }) }, // Unidad secreta
            { chance: 0.09, rewardFn: () => ({ maxLoadoutSlotsBonus: 1 }) }, // Slot extra permanente
            { chance: 0.01, rewardFn: () => ({ specialItem: 'rueda_resortes_dorada' }) } // Trofeo secreto
        ]
    }
];
const OPERATOR_SCREAM_SFX = 'units-sfx/operator_wolfy_scream.mp3';
const HOCKEY_ENRAGE_SFX = 'units-sfx/cachorrito_jugador_de_hockey_enrage.mp3'; // ✅ NUEVO: Audio de enrage fraternal
const SAVE_KEY = 'battle_wolfies_save_v8';
const defaultShopUpgrades = () => ({ strongerGeneratorLevel: 0, bagCapacityLevel: 0, budgetBoostLevel: 0, ballistaTower: false, investorGenerator: false, hammerTower: false, nextGenGenerator: false });
const defaultUnitLevels = () => ({
  lobito: 1, lobito_obrero: 1, lobito_espadachin: 1, lobito_resortero: 1, lobito_bateador: 1,
  lobito_vagabundo: 1, lobito_primitivo: 1, lobita_daga_agil: 1, lobito_katana: 1,
  lobito_dodgeball: 1, lobito_paintball: 1, lobito_patinador: 1, lobito_demoledor: 1,
  lobito_ragefuel: 1, lobito_herboost: 1, lobito_trickpound: 1, lil_steelfang: 1,
  lobito_callejero: 1, lobita_volleyball: 1, lobito_trainee: 1, gamma_w: 1,
  lobito_medico: 1, mini_tanque_dextroyer: 1, cachorrito_obrero: 1, cachorro_demoledor: 1,
  cachorrito_asaltante: 1, cachorrito_granadero: 1, cachorrito_elfo: 1, lobito_regalo_sorpresa: 1, lobito_operador: 1, lobito_trineo_veloz: 1,  
    wintefluffy_empujador: 1,
    wintefluffy_jugueton: 1,
    trineo_wintefluffies: 1
});
const defaultSave = () => ({
    wolfichas: 200, normalWhistles: 0, goldenWhistles: 0, wolfilletes: 0, cascabeles: 0,
    maxLoadoutSlots: 4, unlockedAllies: ['lobito'], loadout: ['lobito'],
    unitLevels: defaultUnitLevels(), shopUpgrades: defaultShopUpgrades(),
    clearedStages: [], dailyStreak: 0,
    gachaPity: { destruyelo_todo: 0, normal_banner: 0 },
    masteryProgress: { lobito_callejero: { surviveCompletions: 0, enemyLobitosDefeatedByLobito: 0, totalDamageDealt: 0 } },
    lastDailyClaimDate: null,
    specialItems: [], hasStorageBox: false,
    mailbox: { 
        wolfyClaimed: false, 
        coilChaosClaimedDays: [], 
        adventClaimedDays: [], 
        mobileCompensationClaimed: false 
    },
    unlockedSubchapters: ['coil_chaos', 'christmas_rampage_2026'],
  maxUnlockedLevel: 10,
    completedSubchapters: [],
    cosmeticSkins: [], // Para guardar skins temporales/permanentes
    santaWorkshop: {
        purchasedOneTime: [], // IDs de items comprados una sola vez
        dailyPurchases: {},   // { "2026-12-16": { festive_cards: 2, mystery_box_wolfy: 1 } }
        activeBuffs: []       // Buffs temporales activos
    }                         // ✅ AQUÍ FALTABA CERRAR EL OBJETO SANTA WORKSHOP
});                           // ✅ Y AQUÍ SOBRA UN PARÉNTESIS, DEBE SER LLAVE
let saveData = loadSave();
let unitDB = { allies: {}, enemies: {} };
let audioEnabled = false;
let currentTrackKey = null;
let currentAudioObj = null;
let sceneAnimId = null;
const campState = { activeTab: 'All', sortBy: null, sortDir: 'desc', onlyUnlocked: false, specialties: new Set() };

function loadSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return defaultSave();
    const parsed = JSON.parse(raw);
    return {
      ...defaultSave(), ...parsed,
      maxLoadoutSlots: parsed.maxLoadoutSlots || 4,
      unlockedAllies: Array.from(new Set(['lobito', ...(parsed.unlockedAllies || [])])),
      unitLevels: { ...defaultUnitLevels(), ...(parsed.unitLevels || {}) },
      shopUpgrades: { ...defaultShopUpgrades(), ...(parsed.shopUpgrades || {}) },
      dailyStreak: Number.isFinite(parsed.dailyStreak) ? parsed.dailyStreak : 0,
      goldenWhistles: Number.isFinite(parsed.goldenWhistles) ? parsed.goldenWhistles : 0,
      gachaPity: { destruyelo_todo: 0, normal_banner: 0, ...(parsed.gachaPity || {}) },
      masteryProgress: { lobito_callejero: { surviveCompletions: Number.isFinite(parsed.masteryProgress?.lobito_callejero?.surviveCompletions) ? parsed.masteryProgress.lobito_callejero.surviveCompletions : 0, enemyLobitosDefeatedByLobito: Number.isFinite(parsed.masteryProgress?.lobito_callejero?.enemyLobitosDefeatedByLobito) ? parsed.masteryProgress.lobito_callejero.enemyLobitosDefeatedByLobito : 0, totalDamageDealt: Number.isFinite(parsed.masteryProgress?.lobito_callejero?.totalDamageDealt) ? parsed.masteryProgress.lobito_callejero.totalDamageDealt : 0 } },
      lastDailyClaimDate: parsed.lastDailyClaimDate || null
    };
  } catch (_) { return defaultSave(); }
}
function persistSave() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(saveData)); } catch (_) {} updateCurrencyUI(); }
// ✅ FUNCIÓN DE SPAWN SANDBOX (INVOCACIÓN GRATUITA EN BATALLA)
function spawnUnitSandbox(unitId, faction = 'ALLY') {
    if (!battle || !battle.active) {
        console.warn("⚠️ No hay una batalla activa. ¡Entra a una etapa primero!");
        return;
    }

    const def = faction === 'ALLY' 
        ? (unitDB.allies[unitId] || FALLBACK_UNITS.allies[unitId])
        : (unitDB.enemies[unitId] || FALLBACK_UNITS.enemies[unitId]);

    if (!def) {
        console.error(`❌ Unidad "${unitId}" no encontrada.`);
        return;
    }

    // Calcular stats al nivel actual (o nivel 1 por defecto si es enemigo)
    const level = faction === 'ALLY' ? (saveData.unitLevels[unitId] || 1) : 1;
    const stats = faction === 'ALLY' 
        ? getAllyStatsAtLevel(unitId, level) 
        : { ...def.stats }; // Enemigos usan stats base o multiplicados por etapa

    // Posición de spawn segura
    const startX = faction === 'ALLY' 
        ? battle.allyBaseX + 40 + (Math.random() * 20) 
        : battle.enemyBaseX - 40 - (Math.random() * 20);

    // Crear instancia
    const instance = createUnitInstance(def, stats, faction, startX, level);
    
    // Añadir al campo
    if (faction === 'ALLY') {
        battle.allies.push(instance);
        console.log(`✅ [Sandbox] Invocado aliado: ${def.name} (Lv.${level})`);
    } else {
        battle.enemies.push(instance);
        console.log(`✅ [Sandbox] Invocado enemigo: ${def.name}`);
    }
}
function getUnitCategory(unit) {
  if (!unit) return 'Adventure';
  if (unit.category && UNIT_CATEGORIES.includes(unit.category)) return unit.category;
  if (unit.rarity === 'Común' || unit.rarity === 'Common') return 'Common';
  if (unit.rarity === 'Especial' || unit.rarity === 'Rare') return 'Rare';
  if (unit.rarity === 'Epic') return 'Epic';
  if (unit.rarity === 'Legendary') return 'Legendary';
  if (unit.rarity === 'Mythic') return 'Mythic';
  if (unit.rarity === 'Special') return 'Special';
  return 'Adventure';
}
function normalizeSpecialtyKey(raw) {
  if (!raw || typeof raw !== 'string') return null;
  const k = raw.toLowerCase().trim();
  if (k === 'neutral' || k === 'neutro') return 'neutral';
  if (k === 'traitless' || k === 'sin rasgos') return 'traitless';
  if (k === 'red' || k === 'rojos' || k === 'rojo') return 'red';
  if (k === 'dark' || k === 'black' || k === 'oscuros' || k === 'oscuro') return 'dark';
  if (k === 'angel' || k === 'angeles' || k === 'ángeles' || k === 'angelical') return 'angel';
  if (k === 'zombie' || k === 'zombies' || k === 'zombi') return 'zombie';
  return null;
}
function getUnitSpecialties(unit) {
  const specs = new Set();
  const rawList = [...(Array.isArray(unit?.specialties) ? unit.specialties : []), ...(Array.isArray(unit?.antiTraits) ? unit.antiTraits : []), ...(Array.isArray(unit?.traits) ? unit.traits : [])];
  rawList.forEach((item) => { const norm = normalizeSpecialtyKey(item); if (norm) specs.add(norm); });
  if (unit?.antiZombieMode === 'normal_damage_no_revive' || unit?.cannotBecomeZombie) specs.add('zombie');
  if (specs.size === 0) specs.add('neutral');
  return Array.from(specs);
}
function getSpecialtyLabel(specKey) { const found = CAMP_SPECIALTY_OPTIONS.find((opt) => opt.key === specKey); return found ? found.label : specKey; }
function unitMatchesSpecialtyFilter(unit, selectedSpecs) {
  if (!selectedSpecs || selectedSpecs.size === 0) return true;
  const unitSpecs = getUnitSpecialties(unit);
  const nonNeutralCount = unitSpecs.filter((s) => s !== 'neutral').length;
  const isMulti = nonNeutralCount >= 2 || unitSpecs.length >= 2;
  return Array.from(selectedSpecs).some((filterKey) => { if (filterKey === 'multi') return isMulti; return unitSpecs.includes(filterKey); });
}
function getUnitDps(stats) { const reload = Math.max(0.05, Number(stats?.reload) || 1); return Math.round(((Number(stats?.atk) || 0) / reload) * 10) / 10; }
function isGachaCategory(category) { return ['Common', 'Rare', 'Epic', 'Legendary', 'Mythic'].includes(category); }
function getGachaUnitWeight(unit) { if (typeof unit?.gachaWeight === 'number') return unit.gachaWeight; const cat = getUnitCategory(unit); return GACHA_CATEGORY_WEIGHTS[cat] || 0; }
function getEligibleLilSteelfangSummonPool(summoner) {
  const unlockedSet = new Set(saveData.unlockedAllies || []);
  return Object.values(unitDB.allies).filter((u) => { if (!u || u.id === summoner?.id) return false; if (u.isLilBoss) return false; return unlockedSet.has(u.id); });
}

function getLocalDateKey(date = new Date()) { const y = date.getFullYear(); const m = String(date.getMonth() + 1).padStart(2, '0'); const d = String(date.getDate()).padStart(2, '0'); return `${y}-${m}-${d}`; }
function canClaimDailyReward() { return saveData.lastDailyClaimDate !== getLocalDateKey(); }
function getNextDailyReward() { const nextDay = saveData.dailyStreak >= DAILY_REWARDS.length ? 1 : saveData.dailyStreak + 1; return DAILY_REWARDS[nextDay - 1]; }
function updateDailyBadgeUI() {
  const badge = document.getElementById('daily-badge');
  if (!badge) return;
  const available = canClaimDailyReward();
  if (available) { badge.textContent = '!'; badge.classList.remove('claimed'); } else { badge.textContent = `${saveData.dailyStreak}/7`; badge.classList.add('claimed'); }
}
function openDailyRewardModal(onClose = null) {
  const scheduleSummary = DAILY_REWARDS.map((r) => { const marker = r.day === saveData.dailyStreak && !canClaimDailyReward() ? ' [Reclamado hoy]' : ''; return `Día ${r.day}: ${r.wolfilletes} Wolfilletes + ${r.normalWhistles} Silbato${r.normalWhistles === 1 ? '' : 's'}${marker}`; }).join('\n');
  if (!canClaimDailyReward()) { showModal(`Recompensas Diarias (Día ${saveData.dailyStreak}/7 completado)`, `Ya reclamaste la recompensa de hoy.\nCalendario semanal:\n${scheduleSummary}`, onClose); return; }
  const reward = getNextDailyReward();
  saveData.dailyStreak = reward.day; saveData.lastDailyClaimDate = getLocalDateKey(); saveData.wolfilletes += reward.wolfilletes; saveData.normalWhistles += reward.normalWhistles; persistSave();
  showModal(`¡Recompensa Diaria — Día ${reward.day}/7!`, `Recibiste +${reward.wolfilletes} Wolfilletes y +${reward.normalWhistles} Silbato${reward.normalWhistles === 1 ? '' : 's'} Normal${reward.normalWhistles === 1 ? '' : 'es'}.\nCalendario semanal:\n${scheduleSummary}`, onClose);
}
// ✅ SISTEMA DE ATAJOS DE TECLADO
function handleKeyboardShortcuts(e) {
    // Ignorar si hay un modal abierto o input activo
    if (document.getElementById('modal-overlay')?.classList.contains('hidden') === false) return;
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    
    // === EN BATALLA ===
    if (battle?.active) {
        // Números 1-8 para deploy rápido de slots
        if (/^[1-8]$/.test(e.key)) {
            const slotIndex = parseInt(e.key) - 1;
            if (slotIndex < saveData.loadout.length) {
                const unitId = saveData.loadout[slotIndex];
                deployAlly(unitId);
                // Feedback visual en el botón
                const btn = document.getElementById(`deploy-btn-${unitId}`);
                if (btn) {
                    btn.style.transform = 'scale(0.92)';
                    btn.style.boxShadow = '0 0 12px #38bdf8';
                    setTimeout(() => {
                        btn.style.transform = '';
                        btn.style.boxShadow = '';
                    }, 150);
                }
            }
        }
        // B para mejorar bolsa
        if (e.key.toLowerCase() === 'b') {
            const upgBtn = document.getElementById('btn-upgrade-wallet');
            if (upgBtn && !upgBtn.disabled) upgBtn.click();
        }
        // R para retirarse (con confirmación)
        if (e.key.toLowerCase() === 'r') {
            if (confirm('¿Retirarse de la batalla?')) {
                document.getElementById('btn-retreat').click();
            }
        }
    }
    
    // === EN CAMPAMENTO ===
    if (document.getElementById('panel-camp')?.classList.contains('active')) {
        // Space para subir nivel de la unidad seleccionada
        if (e.code === 'Space') {
            e.preventDefault();
            const selectedCard = document.querySelector('.camp-unit-card.selected');
            if (selectedCard) {
                const lvlBtn = selectedCard.querySelector('.unit-actions-row .btn-wallet');
                if (lvlBtn && !lvlBtn.disabled) lvlBtn.click();
            }
        }
    }
}
function updateCurrencyUI() {
  document.getElementById('wallet-chapters').textContent = saveData.wolfichas;
  document.getElementById('wallet-hub').textContent = saveData.wolfichas;
  document.getElementById('tickets-chapters').textContent = saveData.normalWhistles;
  document.getElementById('tickets-hub').textContent = saveData.normalWhistles;
  document.getElementById('bills-chapters').textContent = saveData.wolfilletes;
  document.getElementById('bills-hub').textContent = saveData.wolfilletes;
  const invTickets = document.getElementById('inv-tickets'); const invBills = document.getElementById('inv-bills');
  if (invTickets) invTickets.textContent = saveData.normalWhistles; if (invBills) invBills.textContent = saveData.wolfilletes;
  const whistleBtn = document.getElementById('btn-use-whistle'); if (whistleBtn) whistleBtn.disabled = saveData.normalWhistles <= 0;
  const maxSlotsEl = document.getElementById('max-slots-label'); if (maxSlotsEl) maxSlotsEl.textContent = saveData.maxLoadoutSlots;
  updateDailyBadgeUI();
  if (typeof updateMailboxBadgeUI === 'function') updateMailboxBadgeUI();
}

function playStageTrack(trackKey) {
  const track = STAGE_TRACKS[trackKey]; if (!track) return;
  if (!track.forcePlay && !audioEnabled) { stopCurrentAudio(); return; }
  if (currentTrackKey === trackKey && currentAudioObj && !currentAudioObj.paused) return;
  stopCurrentAudio(); const audio = new Audio(track.src); audio.loop = true; currentTrackKey = trackKey; currentAudioObj = audio; audio.play().catch(() => {});
}
function stopCurrentAudio() { if (currentAudioObj) { currentAudioObj.pause(); currentAudioObj.currentTime = 0; } currentAudioObj = null; currentTrackKey = null; }
function restoreMenuTrackIfEnabled() { stopCurrentAudio(); if (audioEnabled) playStageTrack('menu'); }

function getStatIconSrc(unit, statKey) { const fileName = unit?.icons?.[statKey] || DEFAULT_STAT_ICONS[statKey]; if (!fileName) return ''; return fileName.startsWith('stat-icons/') || fileName.startsWith('/') ? fileName : `${STAT_ICONS_DIR}${fileName}`; }
function renderStatRow(unit, statKey, label, value) { const src = getStatIconSrc(unit, statKey); return `<span class="stat-item"><img src="${src}" alt="${label}" class="stat-icon-img" onerror="this.style.display='none'"/>${label}: <strong>${value}</strong></span>`; }
function getAllyStatsAtLevel(unitId, level) {
  const baseUnit = unitDB.allies[unitId] || FALLBACK_UNITS.allies[unitId];
  const lv = Math.max(1, Math.min(10, level)); const t = (lv - 1) / 9;
  const lv10Hp = baseUnit.level10?.hp ?? baseUnit.stats.hp * 4;
  const lv10Atk = baseUnit.level10?.atk ?? baseUnit.stats.atk * 3.5;
  const lv10Armor = baseUnit.level10?.armor ?? baseUnit.stats.armor;
  return {
    ...baseUnit.stats,
    hp: Math.floor(baseUnit.stats.hp + (lv10Hp - baseUnit.stats.hp) * t),
    atk: Math.floor(baseUnit.stats.atk + (lv10Atk - baseUnit.stats.atk) * t),
    armor: Math.floor(baseUnit.stats.armor + (lv10Armor - baseUnit.stats.armor) * t)
  };
}

function getUpgradeCost(unitId, currentLevel) {
  const def = unitDB.allies[unitId] || FALLBACK_UNITS.allies[unitId];
  if (!def) return 100 + currentLevel * 75;
  const rarity = def.rarity || 'Common';
  const isLilBoss = def.isLilBoss || false;
  const name = def.id || '';
  if (['lobito', 'lobito_callejero', 'lobito_obrero'].includes(name)) return 100 + currentLevel * 75;
  if (['lobito_espadachin', 'lobito_resortero', 'lobito_paintball'].includes(name) || rarity === 'Common') return 300 + (300 * (currentLevel - 1));
  if (['lobito_dodgeball', 'lobita_daga_agil', 'lobito_katana', 'lobito_demoledor'].includes(name) || rarity === 'Rare') return 300 + (300 * ((currentLevel + 1) * 0.5));
  const epicTierNames = ['lil_steelfang', 'lil_miss_pain_tress', 'lil_jetblast', 'lil_captain_blazester'];
  if (rarity === 'Epic' || (isLilBoss && epicTierNames.includes(name))) return 1000 + (500 * currentLevel);
  const legendaryTierNames = ['lil_doomharbinger', 'lil_dj_raffdical', 'lil_doctor_blinding', 'lil_shadician'];
  if (rarity === 'Legendary' || (isLilBoss && legendaryTierNames.includes(name))) return 1000 + (1000 * currentLevel);
  const premiumTierNames = ['lil_turkprince', 'lil_hawxker_exec'];
  if (isLilBoss && premiumTierNames.includes(name)) return 2000 + (500 * (currentLevel + 1));
  switch (rarity) {
    case 'Common': return 300 + (300 * (currentLevel - 1));
    case 'Rare': return 300 + (300 * ((currentLevel + 1) * 0.5));
    case 'Epic': return 1000 + (500 * currentLevel);
    case 'Legendary': return 1000 + (1000 * currentLevel);
    default: return 100 + currentLevel * 75;
  }
}
function getUnlockInfo(unit) {
  if (unit.id === 'lobito_callejero' || unit.unlock?.type === 'mastery') { const mState = getCallejeroMasteryState(); return { canPurchase: false, cost: 0, currency: 'wolfichas', currencyLabel: '¢', stageLabel: `Maestría Lobito (20s: ${mState.survivePct}% | Bajas: ${mState.killsCount}/20 | Daño: ${mState.dmgCount}/20000)` }; }
  if (unit.unlockChallenge) return { canPurchase: false, cost: 0, currency: 'wolfichas', currencyLabel: '¢', stageLabel: 'Revancha vs Steelfang (Reto Special)' };
  if (unit.unlockMethod === 'normal_whistle') return { canPurchase: false, cost: 0, currency: 'wolfichas', currencyLabel: '¢', stageLabel: 'Silbato Normal 🎫' };
  if (!unit.unlockRequirement) return { canPurchase: true, cost: 0, currency: 'wolfichas', currencyLabel: '¢', stageLabel: '' };
  const reqStage = unit.unlockRequirement.stageCleared; const cost = unit.unlockRequirement.cost ?? 0; const currency = unit.unlockRequirement.currency || 'wolfichas'; const currencyLabel = currency === 'wolfilletes' ? 'Wolfilletes' : '¢';
  const stageDone = saveData.clearedStages.includes(reqStage); const stageNum = reqStage.split('-')[1] || reqStage;
  return { canPurchase: stageDone, cost, currency, currencyLabel, stageLabel: `Stage ${stageNum}` };
}
function rollNormalWhistleUnit() {
  const dynamicPool = Object.values(unitDB.allies).map((u) => ({ unitId: u.id, weight: getGachaUnitWeight(u) })).filter((entry) => entry.weight > 0);
  const pool = dynamicPool.length > 0 ? dynamicPool : NORMAL_WHISTLE_POOL;
  const totalWeight = pool.reduce((acc, item) => acc + item.weight, 0); let r = Math.random() * totalWeight;
  for (const entry of pool) { r -= entry.weight; if (r <= 0) return unitDB.allies[entry.unitId] || FALLBACK_UNITS.allies[entry.unitId]; }
  return unitDB.allies.lobito_vagabundo || FALLBACK_UNITS.allies.lobito_vagabundo;
}
function getCallejeroMasteryState() {
  if (!saveData.masteryProgress) saveData.masteryProgress = { lobito_callejero: { surviveCompletions: 0, enemyLobitosDefeatedByLobito: 0, totalDamageDealt: 0 } };
  if (!saveData.masteryProgress.lobito_callejero) saveData.masteryProgress.lobito_callejero = { surviveCompletions: 0, enemyLobitosDefeatedByLobito: 0, totalDamageDealt: 0 };
  const m = saveData.masteryProgress.lobito_callejero;
  const survivePct = Math.min(200, (m.surviveCompletions || 0) * 100); const killsCount = Math.min(20, m.enemyLobitosDefeatedByLobito || 0); const dmgCount = Math.min(20000, m.totalDamageDealt || 0);
  return { raw: m, survivePct, killsCount, dmgCount, mission1Done: (m.surviveCompletions || 0) >= 1, mission2Done: killsCount >= 20, mission3Done: dmgCount >= 20000, allCompleted: ((m.surviveCompletions || 0) >= 1) && killsCount >= 20 && dmgCount >= 20000 };
}
function checkAndUnlockLobitoCallejero() {
  if (saveData.unlockedAllies.includes('lobito_callejero')) return false;
  const state = getCallejeroMasteryState(); if (!state.allCompleted) return false;
  saveData.unlockedAllies.push('lobito_callejero');
  if (saveData.loadout.length < saveData.maxLoadoutSlots && !saveData.loadout.includes('lobito_callejero')) saveData.loadout.push('lobito_callejero');
  persistSave(); return true;
}
function recordMasteryDamage(attacker, rawDamage) {
  if (!attacker || attacker.faction !== 'ALLY' || !Number.isFinite(rawDamage) || rawDamage <= 0) return;
  const state = getCallejeroMasteryState(); const mult = attacker.id === 'lobito' ? 10 : 1;
  state.raw.totalDamageDealt = Math.min(20000, Math.round((state.raw.totalDamageDealt + rawDamage * mult) * 10) / 10);
  checkAndUnlockLobitoCallejero();
}
function recordMasteryKill(attacker, target) {
  if (!attacker || !target) return;
  if (attacker.faction === 'ALLY' && attacker.id === 'lobito' && target.faction === 'ENEMY' && target.id === 'lobito') {
    const state = getCallejeroMasteryState(); state.raw.enemyLobitosDefeatedByLobito = Math.min(20, (state.raw.enemyLobitosDefeatedByLobito || 0) + 1); checkAndUnlockLobitoCallejero();
  }
}
function updateLobitoSurvivalMastery(dt) {
  if (!battle || !battle.active) return;
  const hasAliveLobito = battle.allies.some((u) => u.id === 'lobito' && u.hp > 0 && !u.isStructure);
  if (hasAliveLobito) { battle.lobitoStreakTimer = (battle.lobitoStreakTimer || 0) + dt; while (battle.lobitoStreakTimer >= 20.0) { battle.lobitoStreakTimer -= 20.0; const state = getCallejeroMasteryState(); state.raw.surviveCompletions = Math.min(2, (state.raw.surviveCompletions || 0) + 1); checkAndUnlockLobitoCallejero(); } } else { battle.lobitoStreakTimer = 0; }
}

async function loadAllUnits() {
  const statusEl = document.getElementById('load-status'); if (statusEl) statusEl.textContent = 'Cargando unidades a alta velocidad...';
  try {
    const loadPromises = [];
    for (const [faction, entries] of Object.entries(UNIT_PATHS)) {
      for (const [id, path] of Object.entries(entries)) {
        loadPromises.push(fetch(path).then(res => { if (!res.ok) throw new Error(`HTTP ${res.status} en ${path}`); return res.json(); }).then(loaded => { const fallback = FALLBACK_UNITS[faction]?.[id] || {}; unitDB[faction][id] = { ...fallback, ...loaded, stats: { ...(fallback.stats || {}), ...(loaded.stats || {}) }, icons: { ...(fallback.icons || DEFAULT_STAT_ICONS), ...(loaded.icons || {}) } }; }).catch(err => { console.warn(`⚠️ Fallback usado para ${id}:`, err.message); unitDB[faction][id] = JSON.parse(JSON.stringify(fallback)); }));
      }
    }
    await Promise.all(loadPromises);
    if (statusEl) statusEl.textContent = `✅ ${Object.keys(unitDB.allies).length + Object.keys(unitDB.enemies).length} unidades cargadas en paralelo.`;
    console.log(`🐺 UnitDB lista: ${Object.keys(unitDB.allies).length} aliados, ${Object.keys(unitDB.enemies).length} enemigos`);
  } catch (err) { console.error('❌ Error crítico en carga:', err); if (statusEl) statusEl.textContent = 'Error en carga. Usando fallbacks.'; unitDB = JSON.parse(JSON.stringify(FALLBACK_UNITS)); }
}

function stopSceneAnimation() { if (sceneAnimId) { cancelAnimationFrame(sceneAnimId); sceneAnimId = null; } const sc = document.getElementById('scene-canvas'); if (sc) sc.classList.add('hidden'); }
function showModal(title, body, onClose = null) { stopSceneAnimation(); const overlay = document.getElementById('modal-overlay'); document.getElementById('modal-title').textContent = title; document.getElementById('modal-body').textContent = body; overlay.classList.remove('hidden'); const btn = document.getElementById('btn-modal-close'); btn.onclick = () => { stopSceneAnimation(); overlay.classList.add('hidden'); if (onClose) onClose(); }; }
function drawRevealedWolfInScene(sctx, unit, bx, by, elapsed) {
  const glowColor = unit.id === 'lil_steelfang' ? 'rgba(37, 99, 235, 0.48)' : unit.id === 'lobito_bateador' ? 'rgba(20, 184, 166, 0.45)' : unit.id === 'lobito_primitivo' ? 'rgba(223, 227, 211, 0.35)' : 'rgba(222, 219, 216, 0.35)';
  const grad = sctx.createRadialGradient(bx, by - 25, 8, bx, by - 25, 95); grad.addColorStop(0, glowColor); grad.addColorStop(1, 'rgba(15, 23, 42, 0)'); sctx.fillStyle = grad; sctx.fillRect(0, 0, sctx.canvas.width, sctx.canvas.height);
  const scale = unit.scale || 1.0; const w = 36 * Math.min(1.25, scale); const h = 36 * Math.min(1.25, scale);
  sctx.fillStyle = unit.id === 'lobito_callejero' ? '#8C96A6' : (unit.color || '#FDFDFD'); sctx.strokeStyle = '#090d16'; sctx.lineWidth = 2.5; sctx.beginPath(); sctx.roundRect(bx - w / 2, by - h, w, h, 8); sctx.fill(); sctx.stroke();
  if (unit.id === 'lobito_callejero') { sctx.fillStyle = '#5BC0EB'; sctx.fillRect(bx - w / 2 + 2, by - h * 0.34, w - 4, 5); }
  if (unit.beltColor) { sctx.fillStyle = unit.beltColor; sctx.fillRect(bx - w / 2 + 1, by - h * 0.42, w - 2, 5); }
  if (unit.spotsColor) { sctx.fillStyle = unit.spotsColor; sctx.beginPath(); sctx.arc(bx - w * 0.18, by - h * 0.45, 5, 0, Math.PI * 2); sctx.arc(bx + w * 0.14, by - h * 0.25, 4, 0, Math.PI * 2); sctx.fill(); }
  if (unit.id === 'lobito_bateador') { sctx.fillStyle = '#0D9488'; sctx.beginPath(); sctx.roundRect(bx - w / 2, by - h - 8, w, 11, [7, 7, 0, 0]); sctx.fill(); sctx.stroke(); sctx.fillRect(bx + 6, by - h + 1, 18, 4); sctx.strokeStyle = '#D97706'; sctx.lineWidth = 5; sctx.lineCap = 'round'; sctx.beginPath(); sctx.moveTo(bx + w / 2 - 2, by - 12); sctx.lineTo(bx + w / 2 + 22, by - h - 4); sctx.stroke(); } else { sctx.fillStyle = unit.color || '#FDFDFD'; sctx.beginPath(); sctx.moveTo(bx - 12, by - h); sctx.lineTo(bx - 6, by - h - 11); sctx.lineTo(bx - 1, by - h); sctx.moveTo(bx + 1, by - h); sctx.lineTo(bx + 6, by - h - 11); sctx.lineTo(bx + 12, by - h); sctx.fill(); sctx.stroke(); }
  sctx.fillStyle = '#0f172a'; sctx.beginPath(); sctx.arc(bx + 7, by - h * 0.56, 3, 0, Math.PI * 2); sctx.fill();
  if (unit.id === 'lobito_callejero') { const sway = Math.sin(elapsed * 7) * 2.5; sctx.fillStyle = '#3E4654'; sctx.beginPath(); sctx.moveTo(bx - w / 2 - 1, by - h + 1); sctx.lineTo(bx + w / 2 + 1, by - h + 1); sctx.lineTo(bx + w / 2 + sway, by - h * 0.54); sctx.lineTo(bx + 8 + sway, by - h * 0.42); sctx.lineTo(bx + sway, by - h * 0.6); sctx.lineTo(bx - 9 + sway, by - h * 0.46); sctx.lineTo(bx - w / 2 - sway, by - h * 0.56); sctx.closePath(); sctx.fill(); }
  const hop = Math.abs(Math.sin(elapsed * 7)) * 4; if (hop > 0) { sctx.fillStyle = 'rgba(255,255,255,0.08)'; sctx.fillRect(bx - 14, by - 2 - hop, 28, 2); }
}
function playWhistleSummonScene(wonUnit, extraText, onComplete) {
  stopSceneAnimation(); const overlay = document.getElementById('modal-overlay'); const titleEl = document.getElementById('modal-title'); const bodyEl = document.getElementById('modal-body'); const sc = document.getElementById('scene-canvas'); const sctx = sc.getContext('2d'); sc.classList.remove('hidden');
  titleEl.textContent = '¡Soplando el Silbato Normal!'; bodyEl.textContent = 'Un Lobito llama a un nuevo compañero...'; overlay.classList.remove('hidden');
  const start = performance.now();
  function renderFrame(now) {
    const elapsed = (now - start) / 1000; sctx.clearRect(0, 0, sc.width, sc.height); sctx.fillStyle = '#0f172a'; sctx.fillRect(0, 0, sc.width, sc.height); const gy = 168; sctx.fillStyle = '#1e293b'; sctx.fillRect(0, gy, sc.width, sc.height - gy);
    if (elapsed < 1.5) { const wx = 120; const wy = gy; sctx.fillStyle = '#FDFDFD'; sctx.strokeStyle = '#090d16'; sctx.lineWidth = 2.5; sctx.beginPath(); sctx.roundRect(wx - 18, wy - 36, 36, 36, 8); sctx.fill(); sctx.stroke(); sctx.beginPath(); sctx.moveTo(wx - 13, wy - 36); sctx.lineTo(wx - 7, wy - 48); sctx.lineTo(wx - 1, wy - 36); sctx.moveTo(wx + 1, wy - 36); sctx.lineTo(wx + 7, wy - 48); sctx.lineTo(wx + 13, wy - 36); sctx.fill(); sctx.stroke(); sctx.fillStyle = '#0f172a'; sctx.beginPath(); sctx.arc(wx + 8, wy - 22, 3, 0, Math.PI * 2); sctx.fill(); sctx.fillStyle = '#94a3b8'; sctx.fillRect(wx + 18, wy - 20, 14, 7); const pulse = 1 + Math.sin(elapsed * 18) * 0.14; const sparks = [{ x: wx + 46, y: wy - 36, rot: -0.2, scale: 1.0 * pulse }, { x: wx + 66, y: wy - 20, rot: 0.65, scale: 0.85 * pulse }]; sparks.forEach((sp) => { sctx.save(); sctx.translate(sp.x, sp.y); sctx.rotate(sp.rot); sctx.scale(sp.scale, sp.scale); sctx.fillStyle = '#FEF08A'; sctx.strokeStyle = '#92400E'; sctx.lineWidth = 3; sctx.lineJoin = 'round'; sctx.beginPath(); sctx.moveTo(0, -18); sctx.lineTo(11, 14); sctx.lineTo(-11, 14); sctx.closePath(); sctx.fill(); sctx.stroke(); sctx.restore(); }); }
    else if (elapsed < 2.65) { titleEl.textContent = '¡Alguien respondió al llamado!'; bodyEl.textContent = 'Una silueta aparece en el horizonte...'; const bx = sc.width / 2; const by = gy; const s = Math.min(1.35, wonUnit.scale || 1.0); sctx.fillStyle = '#020617'; sctx.strokeStyle = '#38bdf8'; sctx.lineWidth = 2; sctx.beginPath(); sctx.roundRect(bx - 18 * s, by - 36 * s, 36 * s, 36 * s, 8); sctx.fill(); sctx.stroke(); }
    else { titleEl.textContent = `GANASTE A "${wonUnit.name}"`; bodyEl.textContent = `${wonUnit.description}${extraText ? ' ' + extraText : ''}`; drawRevealedWolfInScene(sctx, wonUnit, sc.width / 2, gy, elapsed); }
    sceneAnimId = requestAnimationFrame(renderFrame);
  }
  sceneAnimId = requestAnimationFrame(renderFrame); const btn = document.getElementById('btn-modal-close'); btn.onclick = () => { stopSceneAnimation(); overlay.classList.add('hidden'); if (onComplete) onComplete(); };
}
function playSlotUpgradeCelebration(onComplete) {
  stopSceneAnimation(); const overlay = document.getElementById('modal-overlay'); const titleEl = document.getElementById('modal-title'); const bodyEl = document.getElementById('modal-body'); const sc = document.getElementById('scene-canvas'); const sctx = sc.getContext('2d'); sc.classList.remove('hidden');
  titleEl.textContent = '¡Celebración de la Manada!'; bodyEl.textContent = '¡Ahora puedes equipar hasta 5 Lobitos en tu Loadout!'; overlay.classList.remove('hidden');
  const unlockedUnits = saveData.unlockedAllies.map((id) => unitDB.allies[id]).filter(Boolean); const start = performance.now();
  function renderFrame(now) {
    const elapsed = (now - start) / 1000; const progress = Math.min(1, elapsed / 2.6); sctx.fillStyle = '#0f172a'; sctx.fillRect(0, 0, sc.width, sc.height); sctx.fillStyle = '#cbd5e1'; sctx.font = 'bold 18px Segoe UI, sans-serif'; sctx.textAlign = 'center'; sctx.fillText('Slots maximos:', sc.width / 2, 34);
    const phase = progress < 0.42 ? 'four' : progress < 0.65 ? 'white_four' : 'five'; const scale = phase === 'five' ? 1 + Math.max(0, 1 - (progress - 0.65) * 4) * 0.35 : phase === 'white_four' ? 1 + Math.sin(elapsed * 28) * 0.06 : 1;
    sctx.save(); sctx.translate(sc.width / 2, 84); sctx.scale(scale, scale); sctx.font = '900 46px Segoe UI, sans-serif';
    if (phase === 'four') { sctx.fillStyle = '#94a3b8'; sctx.fillText('4', 0, 0); } else if (phase === 'white_four') { sctx.fillStyle = '#ffffff'; sctx.shadowColor = '#ffffff'; sctx.shadowBlur = 14; sctx.fillText('4', 0, 0); } else { sctx.fillStyle = '#4ade80'; sctx.shadowColor = '#22c55e'; sctx.shadowBlur = 16; sctx.fillText('5', 0, 0); }
    sctx.restore(); const groundY = 175; sctx.fillStyle = '#1e293b'; sctx.fillRect(0, groundY, sc.width, sc.height - groundY);
    const list = unlockedUnits.length > 0 ? unlockedUnits : [{ color: '#FDFDFD' }]; const spacing = Math.min(60, (sc.width - 50) / Math.max(1, list.length)); const startX = sc.width / 2 - ((list.length - 1) * spacing) / 2;
    list.forEach((u, idx) => { const ux = startX + idx * spacing; const jump = Math.abs(Math.sin(elapsed * 6.0 + idx * 0.85)) * 28; const uy = groundY - jump; sctx.fillStyle = u.color || '#FDFDFD'; sctx.strokeStyle = '#090d16'; sctx.lineWidth = 2; sctx.beginPath(); sctx.roundRect(ux - 11, uy - 22, 22, 22, 6); sctx.fill(); sctx.stroke(); sctx.beginPath(); sctx.moveTo(ux - 8, uy - 22); sctx.lineTo(ux - 4, uy - 30); sctx.lineTo(ux - 1, uy - 22); sctx.moveTo(ux + 1, uy - 22); sctx.lineTo(ux + 5, uy - 30); sctx.lineTo(ux + 8, uy - 22); sctx.fill(); sctx.stroke(); sctx.fillStyle = '#0f172a'; sctx.beginPath(); sctx.arc(ux - 3.5, uy - 13, 1.8, 0, Math.PI * 2); sctx.arc(ux + 3.5, uy - 13, 1.8, 0, Math.PI * 2); sctx.fill(); });
    sceneAnimId = requestAnimationFrame(renderFrame);
  }
  sceneAnimId = requestAnimationFrame(renderFrame); const btn = document.getElementById('btn-modal-close'); btn.onclick = () => { stopSceneAnimation(); overlay.classList.add('hidden'); if (onComplete) onComplete(); };
}
function useNormalWhistle() {
  if (saveData.normalWhistles <= 0) return; saveData.normalWhistles -= 1; const wonUnit = rollNormalWhistleUnit(); let extraText = '';
  if (!saveData.unlockedAllies.includes(wonUnit.id)) { saveData.unlockedAllies.push(wonUnit.id); if (saveData.loadout.length < saveData.maxLoadoutSlots) saveData.loadout.push(wonUnit.id); extraText = '¡Desbloqueado en tu Campamento!'; }
  else { const curLv = saveData.unitLevels[wonUnit.id] || 1; if (curLv < 10) { saveData.unitLevels[wonUnit.id] = curLv + 1; extraText = `Duplicado: subió a Lv.${curLv + 1}.`; } else { saveData.wolfichas += 750; extraText = 'Duplicado al nivel máximo: +750 Wolfichas.'; } }
  persistSave(); renderCampUnits(); playWhistleSummonScene(wonUnit, extraText);
}

function showScreen(screenId) { document.querySelectorAll('.screen').forEach((s) => s.classList.remove('active')); document.getElementById(screenId).classList.add('active'); }
function showHubSubpanel(panelId) { 
    // 1. Ocultar todos los subpaneles
    document.querySelectorAll('.hub-subpanel').forEach((p) => p.classList.remove('active')); 
    
    // 2. Mostrar el subpanel seleccionado (con protección por si el ID no existe)
    const targetPanel = document.getElementById(panelId);
    if (targetPanel) {
        targetPanel.classList.add('active'); 
    }
    
    // 3. Ejecutar la lógica específica de cada panel
    if (panelId === 'panel-map') { 
        renderStagesList(); 
        renderHubTV(); // ✅ Renderizar la TV del Hub al abrir el mapa
    } 
    
    if (panelId === 'panel-camp') {
        renderCampUnits(); 
    }
    
    if (panelId === 'panel-shop') { 
        updateCurrencyUI(); 
        renderShopPanel(); 
    }
    
    if (panelId === 'panel-santa-workshop') {
        renderSantaWorkshopPanel(); // ✅ Renderizar Taller cuando se abre
    }
}
function renderShopPanel() {
  const container = document.getElementById('shop-upgrades-list'); if (!container) return; container.innerHTML = ''; const upg = saveData.shopUpgrades;
  const entries = [{ cfg: SHOP_CATALOG.strongerGenerator, owned: false, level: upg.strongerGeneratorLevel || 0, onBuy: (cost) => { saveData.wolfichas -= cost; upg.strongerGeneratorLevel += 1; } }, { cfg: SHOP_CATALOG.bagCapacity, owned: false, level: upg.bagCapacityLevel || 0, onBuy: (cost) => { saveData.wolfichas -= cost; upg.bagCapacityLevel += 1; } }, { cfg: SHOP_CATALOG.budgetBoost, owned: false, level: upg.budgetBoostLevel || 0, onBuy: (cost) => { saveData.wolfichas -= cost; upg.budgetBoostLevel += 1; } }, { cfg: SHOP_CATALOG.ballistaTower, owned: Boolean(upg.ballistaTower), onBuy: (cost) => { saveData.wolfilletes -= cost; upg.ballistaTower = true; } }, { cfg: SHOP_CATALOG.investorGenerator, owned: Boolean(upg.investorGenerator), onBuy: (cost) => { saveData.wolfilletes -= cost; upg.investorGenerator = true; } }, { cfg: SHOP_CATALOG.hammerTower, owned: Boolean(upg.hammerTower), onBuy: (cost) => { saveData.wolfilletes -= cost; upg.hammerTower = true; } }, { cfg: SHOP_CATALOG.nextGenGenerator, owned: Boolean(upg.nextGenGenerator), onBuy: (cost) => { saveData.wolfilletes -= cost; upg.nextGenGenerator = true; } }];
  entries.forEach(({ cfg, owned, level = 0, onBuy }) => {
    const isLeveled = typeof cfg.maxLevel === 'number'; const maxed = isLeveled ? level >= cfg.maxLevel : owned; const cost = isLeveled ? cfg.getCost(level) : cfg.cost; const balance = cfg.currency === 'wolfilletes' ? saveData.wolfilletes : saveData.wolfichas; const unitLabel = cfg.currency === 'wolfilletes' ? 'Wolfilletes' : '¢';
    const card = document.createElement('div'); card.className = 'stage-card'; card.innerHTML = `<div style="display:flex;justify-content:space-between;align-items:center;"><strong>${cfg.name}${isLeveled ? ` (Nv.${level}/${cfg.maxLevel})` : ''}</strong><span>${maxed ? '✅ Adquirido' : `${cost} ${unitLabel}`}</span></div><p style="font-size:0.85rem;color:#94a3b8;">${cfg.desc}</p>`;
    const btn = document.createElement('button'); btn.className = maxed ? 'btn btn-secondary' : 'btn btn-success'; btn.textContent = maxed ? (isLeveled ? 'Nivel Máximo' : 'Comprado') : `Comprar (${cost} ${unitLabel})`; btn.disabled = maxed || balance < cost; btn.onclick = () => { if (maxed || balance < cost) return; onBuy(cost); persistSave(); renderShopPanel(); }; card.appendChild(btn); container.appendChild(card);
  });
}

let activeChapter = 0;
function isChapter1Unlocked() { return Array.isArray(saveData.clearedStages) && saveData.clearedStages.includes('0-10'); }
function getStagesForChapter(chapterNum) { return chapterNum === 1 ? CHAPTER_1_STAGES : CHAPTER_0_STAGES; }
function refreshChapterButtonsUI() { const ch1Btn = document.getElementById('btn-enter-ch1'); if (!ch1Btn) return; const unlocked = isChapter1Unlocked(); ch1Btn.disabled = !unlocked; ch1Btn.className = unlocked ? 'btn btn-primary' : 'btn btn-disabled'; ch1Btn.textContent = unlocked ? 'Chapter 1: The Battle Begins' : 'Chapter 1 (Vence Stage 10 del Ch.0)'; }
function enterChapter(chapterNum) { if (chapterNum === 1 && !isChapter1Unlocked()) { showModal('Chapter 1 bloqueado', 'Debes vencer la Stage 10 (Initiation Woodhouse) del Chapter 0 para desbloquear Chapter 1: The Battle Begins.'); return; } activeChapter = chapterNum; updateCurrencyUI(); refreshChapterButtonsUI(); showScreen('screen-hub'); showHubSubpanel('panel-map'); }
function renderStagesList() {
    const container = document.getElementById('stages-list');
    if (!container) return;
    
    container.innerHTML = '';
    const ch1Unlocked = isChapter1Unlocked();
    
    // ✅ DETECTAR SI ESTAMOS EN MODO SUBCAPÍTULO
   // ✅ DETECTAR SI ESTAMOS EN MODO SUBCAPÍTULO
const isSubchapterMode = window.activeSubchapterMode === 'coil_chaos' || window.activeSubchapterMode === 'christmas_rampage_2026';

// Obtener las etapas correctas según el modo
let stages = [];
if (window.activeSubchapterMode === 'christmas_rampage_2026') {
    stages = CHRISTMAS_RAMPAGE_2026_STAGES || [];
} else if (window.activeSubchapterMode === 'coil_chaos') {
    stages = COIL_CHAOS_STAGES || [];
} else {
    stages = getStagesForChapter(activeChapter);
}

    // Crear encabezado dinámico
    const header = document.createElement('div');
    header.style.cssText = 'display:flex; gap:8px; margin-bottom:12px; flex-wrap:wrap; align-items:center; border-bottom:1px solid rgba(148,163,184,0.2); padding-bottom:10px;';
    
   if (isSubchapterMode) {
    const subchapterTitle = window.activeSubchapterMode === 'christmas_rampage_2026' 
        ? '🎄 CHRISTMAS RAMPAGE 2026' 
        : '⚡ COIL CHAOS';
    header.innerHTML = `
        <button id="btn-back-to-main-chapters" class="btn btn-secondary">← Volver a Capítulos</button>
        <h3 style="margin-left:auto; color:#D7CCC8; font-size:1rem;">${subchapterTitle}</h3>
    `;
} else {
        // Encabezado normal para Chapter 0 y 1
        header.innerHTML = `
            <button id="btn-tab-ch0" class="btn ${activeChapter === 0 ? 'btn-primary' : 'btn-secondary'}">Chapter 0</button>
            <button id="btn-tab-ch1" class="btn ${!ch1Unlocked ? 'btn-disabled' : activeChapter === 1 ? 'btn-primary' : 'btn-secondary'}" ${!ch1Unlocked ? 'disabled' : ''}>
                ${ch1Unlocked ? 'Chapter 1: The Battle Begins' : '🔒 Chapter 1 (Vence 0-10)'}
            </button>
        `;
    }
    container.appendChild(header);

    // Asignar eventos a las pestañas normales
    if (!isSubchapterMode) {
        const tabCh0 = header.querySelector('#btn-tab-ch0');
        const tabCh1 = header.querySelector('#btn-tab-ch1');
        if (tabCh0) tabCh0.onclick = () => { activeChapter = 0; renderStagesList(); };
        if (tabCh1 && ch1Unlocked) tabCh1.onclick = () => { activeChapter = 1; renderStagesList(); };
    } else {
        // Botón de retorno desde subcapítulos
        const backBtn = header.querySelector('#btn-back-to-main-chapters');
        if (backBtn) {
            backBtn.onclick = () => {
                window.activeSubchapterMode = null; // Salir del modo subcapítulo
                activeChapter = 0; // Resetear a Ch0 por defecto
                renderStagesList();
            };
        }
    }

    // Renderizar tarjetas de etapas
    stages.forEach((st) => {
        // En subcapítulos usamos un prefijo diferente para la clave de guardado
        const stageKey = isSubchapterMode 
            ? `sub-${st.stage}` 
            : `${st.chapter ?? activeChapter}-${st.stage}`;
            
        const isCleared = saveData.clearedStages.includes(stageKey);
        
        // En subcapítulos, siempre están desbloqueados (por ahora)
        let isUnlocked = false;
        let lockedReason = 'Completa la anterior';
        
        if (isSubchapterMode) {
            isUnlocked = true; 
        } else if ((st.chapter ?? activeChapter) === 0) {
            isUnlocked = st.stage === 1 || saveData.clearedStages.includes(`0-${st.stage - 1}`);
        } else if ((st.chapter ?? activeChapter) === 1) {
            if (!ch1Unlocked) {
                isUnlocked = false;
                lockedReason = 'Vence la Stage 10 del Chapter 0';
            } else {
                isUnlocked = st.stage === 1 || saveData.clearedStages.includes(`1-${st.stage - 1}`);
            }
        }

        // Texto de recompensas extras
        let extraRewardText = '';
        if (st.firstClearExtras) {
            const extras = [];
            if (st.firstClearExtras.normalWhistles) extras.push(`<strong>+${st.firstClearExtras.normalWhistles} Silbato Normal</strong>`);
            if (st.firstClearExtras.wolfilletes) extras.push(`<strong>+${st.firstClearExtras.wolfilletes} Wolfilletes</strong>`);
            if (st.firstClearExtras.unlockFifthSlot) extras.push('<strong>5.º Slot</strong>');
            if (extras.length > 0) extraRewardText += ` + ${extras.join(' + ')}`;
        }
        if (st.unlockReward) extraRewardText += ' + <strong>Lobito Obrero (Gratis)</strong>';
        else if (st.shopUnlockAvailable === 'lobito_espadachin') extraRewardText += ' + <strong>Habilita Espadachín (750 ¢)</strong>';
        else if (st.shopUnlockAvailable === 'lobito_resortero') extraRewardText += ' + <strong>Habilita Resortero (1200 ¢)</strong>';
        else if (st.shopUnlockAvailable === 'lobito_dodgeball') extraRewardText += ' + <strong>Habilita Lobito Dodgeball (2500 ¢)</strong>';
        else if (st.shopUnlockAvailable === 'lobita_daga_agil') extraRewardText += ' + <strong>Habilita Lobita Daga Ágil (50 Wolfilletes)</strong>';
        else if (st.shopUnlockAvailable === 'lobito_katana') extraRewardText += ' + <strong>Habilita Lobito Katana (100 Wolfilletes)</strong>';
        else if (st.shopUnlockAvailable === 'lobito_paintball') extraRewardText += ' + <strong>Habilita Lobito Paintball (400 ¢)</strong>';
        else if (st.shopUnlockAvailable === 'lobito_demoledor') extraRewardText += ' + <strong>Habilita Lobito Demoledor (3000 ¢)</strong>';

        const multPct = Math.round((st.enemyMultiplier ?? (isSubchapterMode ? 1.0 : (activeChapter === 0 ? 0.5 : 1.0))) * 100);
        const multBadge = multPct > 50 ? ` • 🔥 ${multPct}% Stats` : '';
        const stagePrefix = window.activeSubchapterMode === 'christmas_rampage_2026' ? 'CR' : 'CC';
        const card = document.createElement('div');
        card.className = 'stage-card';
        card.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;">
                <strong>${isSubchapterMode ? `${stagePrefix}-${st.stage}: ${st.name}` : `Stage ${st.stage}: ${st.name}`}</strong>
                <span>${isCleared ? '✅ Superada' : isUnlocked ? '⚔️ Disponible' : '🔒 Bloqueada'}</span>
            </div>
            <p style="font-size:0.86rem;color:#94a3b8;">${st.description}</p>
            <div style="font-size:0.82rem;color:#cbd5e1;">
                Arena: <strong>${st.arenaLengthStuds} studs</strong> • Max Enemies: <strong>${st.fieldLimits.maxEnemiesInField}</strong>${multBadge}<br />
                1.ª Win: <strong>+${st.rewardCoins} ¢</strong>${extraRewardText} • Replay: <strong>+${st.replayCoins} ¢</strong>
            </div>
        `;
        
        const btn = document.createElement('button');
        btn.className = isUnlocked ? 'btn btn-primary' : 'btn btn-disabled';
        btn.textContent = isUnlocked ? 'Jugar Etapa' : lockedReason;
        btn.disabled = !isUnlocked;
        btn.onclick = () => startBattle(st);
        card.appendChild(btn);
        container.appendChild(card);
    });
}
function ensureCampControls(panelCamp, grid) {
  let controlsRoot = document.getElementById('camp-controls-root');
  if (!controlsRoot) { controlsRoot = document.createElement('div'); controlsRoot.id = 'camp-controls-root'; controlsRoot.style.cssText = 'display:flex;flex-direction:column;gap:10px;margin-bottom:14px;'; panelCamp.insertBefore(controlsRoot, grid); }
  const tabsHtml = CAMP_TABS.map((tab) => { const active = campState.activeTab === tab; return `<button type="button" class="btn ${active ? 'btn-primary' : 'btn-secondary'} camp-tab-btn" data-tab="${tab}" style="padding:6px 12px;font-size:0.85rem;">${tab}</button>`; }).join('');
  const sortChecksHtml = CAMP_SORT_OPTIONS.map((opt) => { const checked = campState.sortBy === opt.key ? 'checked' : ''; return `<label style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;font-size:0.84rem;color:#e2e8f0;"><input type="checkbox" class="camp-sort-cb" data-sort="${opt.key}" ${checked} /> ${opt.label}</label>`; }).join('');
  const specChecksHtml = CAMP_SPECIALTY_OPTIONS.map((opt) => { const checked = campState.specialties.has(opt.key) ? 'checked' : ''; return `<label style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;font-size:0.84rem;color:#e2e8f0;"><input type="checkbox" class="camp-spec-cb" data-spec="${opt.key}" ${checked} /> ${opt.label}</label>`; }).join('');
  const hasActiveFilter = campState.onlyUnlocked || campState.specialties.size > 0 || Boolean(campState.sortBy);
  controlsRoot.innerHTML = `<div id="camp-category-tabs" style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">${tabsHtml}</div><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:10px;background:rgba(15,23,42,0.65);border:1px solid rgba(148,163,184,0.22);border-radius:10px;padding:10px;"><div style="display:flex;flex-direction:column;gap:6px;"><div style="display:flex;justify-content:space-between;align-items:center;"><strong style="font-size:0.88rem;color:#f8fafc;">↓ Ordenar</strong><button type="button" id="camp-sort-dir-btn" class="btn btn-secondary" style="padding:2px 8px;font-size:0.76rem;">${campState.sortDir === 'desc' ? 'Mayor a menor ↓' : 'Menor a mayor ↑'}</button></div><div style="display:flex;flex-wrap:wrap;gap:8px 12px;">${sortChecksHtml}</div></div><div style="display:flex;flex-direction:column;gap:6px;"><div style="display:flex;justify-content:space-between;align-items:center;"><strong style="font-size:0.88rem;color:#f8fafc;">↓ Filtrar</strong><button type="button" id="camp-clear-filters-btn" class="btn btn-secondary" style="padding:2px 8px;font-size:0.76rem;" ${hasActiveFilter ? '' : 'disabled'}>Limpiar</button></div><label style="display:inline-flex;align-items:center;gap:5px;cursor:pointer;font-size:0.84rem;color:#93c5fd;font-weight:600;"><input type="checkbox" id="camp-only-unlocked-cb" ${campState.onlyUnlocked ? 'checked' : ''} /> Solo Desbloqueados</label><div style="font-size:0.78rem;color:#94a3b8;margin-top:2px;">Especialidades</div><div style="display:flex;flex-wrap:wrap;gap:6px 10px;">${specChecksHtml}</div></div></div>`;
  controlsRoot.querySelectorAll('.camp-tab-btn').forEach((btn) => { btn.onclick = () => { campState.activeTab = btn.dataset.tab || 'All'; renderCampUnits(); }; });
  controlsRoot.querySelectorAll('.camp-sort-cb').forEach((cb) => { cb.onchange = () => { const key = cb.dataset.sort; if (cb.checked) campState.sortBy = key; else if (campState.sortBy === key) campState.sortBy = null; renderCampUnits(); }; });
  const dirBtn = controlsRoot.querySelector('#camp-sort-dir-btn'); if (dirBtn) dirBtn.onclick = () => { campState.sortDir = campState.sortDir === 'desc' ? 'asc' : 'desc'; renderCampUnits(); };
  const unlockedCb = controlsRoot.querySelector('#camp-only-unlocked-cb'); if (unlockedCb) unlockedCb.onchange = () => { campState.onlyUnlocked = Boolean(unlockedCb.checked); renderCampUnits(); };
  controlsRoot.querySelectorAll('.camp-spec-cb').forEach((cb) => { cb.onchange = () => { const spec = cb.dataset.spec; if (cb.checked) campState.specialties.add(spec); else campState.specialties.delete(spec); renderCampUnits(); }; });
  const clearBtn = controlsRoot.querySelector('#camp-clear-filters-btn'); if (clearBtn) clearBtn.onclick = () => { campState.sortBy = null; campState.sortDir = 'desc'; campState.onlyUnlocked = false; campState.specialties.clear(); renderCampUnits(); };
}
function getCampSortValue(entry, sortKey) { const { unit, stats, level, dps } = entry; switch (sortKey) { case 'cost': return Number(stats?.cost) || 0; case 'level': return Number(level) || 1; case 'hp': return Number(stats?.hp) || 0; case 'atk': return Number(stats?.atk) || 0; case 'speed': return Number(stats?.speed) || 0; case 'dps': return Number(dps) || 0; default: return 0; } }
// ✅ CAMPAMENTO REDISEÑADO: Lista compacta + Modal detallado
let selectedUnitId = null;

function renderCampUnits() {
    const grid = document.getElementById('camp-units-grid');
    if (!grid) return;
    const panelCamp = document.getElementById('panel-camp');
    if (panelCamp) ensureCampControls(panelCamp, grid);
    grid.innerHTML = '';
    updateCurrencyUI();
    
    const entries = Object.values(unitDB.allies).map((unit) => {
        const isUnlocked = saveData.unlockedAllies.includes(unit.id);
        const isEquipped = saveData.loadout.includes(unit.id);
        const level = saveData.unitLevels[unit.id] || 1;
        const stats = getAllyStatsAtLevel(unit.id, level);
        const dps = getUnitDps(stats);
        const upgCost = getUpgradeCost(unit.id, level);
        const unlockInfo = getUnlockInfo(unit);
        const category = getUnitCategory(unit);
        const specialties = getUnitSpecialties(unit);
        return { unit, isUnlocked, isEquipped, level, stats, dps, upgCost, unlockInfo, category, specialties };
    });
    
    let filtered = entries.filter((entry) => {
        if (campState.activeTab !== 'All' && entry.category !== campState.activeTab) return false;
        if (campState.onlyUnlocked && !entry.isUnlocked) return false;
        if (!unitMatchesSpecialtyFilter(entry.unit, campState.specialties)) return false;
        return true;
    });
    
    if (campState.sortBy) {
        const mult = campState.sortDir === 'asc' ? 1 : -1;
        filtered = [...filtered].sort((a, b) => {
            const diff = (getCampSortValue(a, campState.sortBy) - getCampSortValue(b, campState.sortBy)) * mult;
            if (diff !== 0) return diff;
            return String(a.unit.name).localeCompare(String(b.unit.name));
        });
    }
    
    // === LAYOUT: Lista compacta a la izquierda + Detalle a la derecha ===
    const layout = document.createElement('div');
    layout.style.cssText = 'display:grid; grid-template-columns: 320px 1fr; gap:16px;';
    
    // === COLUMNA IZQUIERDA: Lista compacta ===
    const listCol = document.createElement('div');
    listCol.innerHTML = `<h3 style="margin-bottom:8px; color:#f8fafc;">🐺 Manada (${filtered.length})</h3>`;
    
    const compactList = document.createElement('div');
    compactList.className = 'camp-compact-list';
    
    if (filtered.length === 0) {
        compactList.innerHTML = `<p style="color:#94a3b8; padding:12px;">No hay unidades con los filtros actuales.</p>`;
    }
    
    filtered.forEach(({ unit, isUnlocked, isEquipped, level, stats, dps, upgCost, unlockInfo, category, specialties }) => {
        const item = document.createElement('div');
        item.className = `camp-compact-item ${selectedUnitId === unit.id ? 'selected' : ''} ${!isUnlocked ? 'locked-unit' : ''}`;
        item.style.opacity = isUnlocked ? '1' : '0.55';
        
        const statusIcon = isEquipped ? '✅' : (isUnlocked ? '🔓' : '🔒');
        
        item.innerHTML = `
            <div class="swatch" style="background:${unit.color}"></div>
            <div class="name">${unit.name}</div>
            <div class="level-badge">${statusIcon} Lv.${level}</div>
        `;
        
        item.onclick = () => {
            selectedUnitId = unit.id;
            renderCampUnits();
        };
        
        compactList.appendChild(item);
    });
    
    listCol.appendChild(compactList);
    
    // === COLUMNA DERECHA: Detalle de unidad seleccionada ===
    const detailCol = document.createElement('div');
    if (selectedUnitId) {
        const selected = filtered.find(e => e.unit.id === selectedUnitId);
        if (selected) {
            renderUnitDetailPanel(detailCol, selected);
        } else {
            detailCol.innerHTML = `<div style="display:flex; align-items:center; justify-content:center; height:100%; color:#94a3b8;">Selecciona una unidad de la lista</div>`;
        }
    } else {
        detailCol.innerHTML = `
            <div style="display:flex; flex-direction:column; align-items:center; justify-content:center; height:100%; color:#94a3b8; text-align:center; padding:40px;">
                <div style="font-size:4rem; margin-bottom:16px;">🐺</div>
                <h3 style="color:#f8fafc; margin-bottom:8px;">Selecciona un Lobito</h3>
                <p>Haz click en cualquier unidad de la lista para ver sus stats, preview y mejorarla.</p>
                <p style="margin-top:16px; font-size:0.85rem; color:#64748b;">💡 Tip: Spamea <kbd style="background:#334155; padding:2px 6px; border-radius:4px;">SPACE</kbd> para subir nivel rápidamente</p>
            </div>
        `;
    }
    
    layout.appendChild(listCol);
    layout.appendChild(detailCol);
    grid.appendChild(layout);
}

function renderUnitDetailPanel(container, { unit, isUnlocked, isEquipped, level, stats, dps, upgCost, unlockInfo }) {
    container.innerHTML = `
        <div class="unit-detail-modal">
            <div class="unit-detail-preview">
                <canvas id="unit-preview-canvas" width="320" height="280"></canvas>
                <div class="preview-tabs">
                    <button class="btn btn-secondary" data-preview="idle">Idle</button>
                    <button class="btn btn-secondary" data-preview="attack">Atacando</button>
                    <button class="btn btn-secondary" data-preview="skill">Habilidad</button>
                </div>
            </div>
            <div class="unit-detail-stats">
                <h2 style="color:#f8fafc; margin:0;">${unit.name} <small style="color:#94a3b8;">Lv.${level}</small></h2>
                ${unit.subtitle ? `<p style="color:#cbd5e1; font-style:italic; margin:0;">"${unit.subtitle}"</p>` : ''}
                <p style="color:#94a3b8; font-size:0.85rem; margin:4px 0;">${unit.description}</p>
                
                <div class="stats-mini" style="margin-top:8px;">
                    ${renderStatRow(unit, 'hp', 'HP', stats.hp)}
                    ${renderStatRow(unit, 'atk', 'ATK', stats.atk)}
                    ${renderStatRow(unit, 'armor', 'Armor', stats.armor)}
                    ${renderStatRow(unit, 'speed', 'Speed', stats.speed)}
                    ${renderStatRow(unit, 'range', 'Rango', stats.range)}
                    ${renderStatRow(unit, 'reload', 'Reload', `${stats.reload}s`)}
                    ${renderStatRow(unit, 'dcd', 'DCD', `${stats.dcd}s`)}
                    ${renderStatRow(unit, 'cost', 'Coste', `${stats.cost} ¢`)}
                </div>
                
                <div style="background:rgba(2,6,23,0.5); padding:10px; border-radius:8px; font-size:0.82rem; color:#cbd5e1;">
                    <strong>DPS:</strong> ${dps} • <strong>Categoría:</strong> ${unit.category || 'Adventure'}
                </div>
                
                <div class="unit-detail-actions">
                    ${!isUnlocked ? `
                        <button class="btn btn-wallet" id="detail-recruit-btn">
                            Reclutar (${unlockInfo.cost} ${unlockInfo.currencyLabel})
                        </button>
                    ` : `
                        <button class="btn ${isEquipped ? 'btn-secondary' : 'btn-primary'}" id="detail-equip-btn">
                            ${isEquipped ? '❌ Quitar del Loadout' : '✅ Equipar'}
                        </button>
                        <button class="btn btn-wallet" id="detail-upgrade-btn">
                            ⬆️ Lv.${level + 1} (${upgCost} ¢)
                        </button>
                    `}
                </div>
            </div>
        </div>
    `;
    
    // === EVENTOS DE BOTONES ===
    const equipBtn = container.querySelector('#detail-equip-btn');
    if (equipBtn) {
        equipBtn.onclick = () => {
            if (isEquipped) {
                if (saveData.loadout.length <= 1) {
                    showModal('Loadout mínimo', 'Debes llevar al menos 1 unidad.');
                    return;
                }
                saveData.loadout = saveData.loadout.filter(id => id !== unit.id);
            } else {
                if (saveData.loadout.length >= saveData.maxLoadoutSlots) {
                    showModal('Loadout lleno', `Máximo: ${saveData.maxLoadoutSlots} unidades.`);
                    return;
                }
                saveData.loadout.push(unit.id);
            }
            persistSave();
            renderCampUnits();
        };
    }
    
    const upgradeBtn = container.querySelector('#detail-upgrade-btn');
    if (upgradeBtn) {
        upgradeBtn.onclick = () => {
            if (saveData.wolfichas >= upgCost && level < 10) {
                saveData.wolfichas -= upgCost;
                saveData.unitLevels[unit.id] = level + 1;
                persistSave();
                renderCampUnits();
                // Feedback visual
                upgradeBtn.style.transform = 'scale(1.1)';
                setTimeout(() => { upgradeBtn.style.transform = ''; }, 150);
            }
        };
    }
    
    const recruitBtn = container.querySelector('#detail-recruit-btn');
    if (recruitBtn && unlockInfo.canPurchase && unlockInfo.cost > 0) {
        recruitBtn.onclick = () => {
            const isBills = unlockInfo.currency === 'wolfilletes';
            const balance = isBills ? saveData.wolfilletes : saveData.wolfichas;
            if (balance >= unlockInfo.cost) {
                if (isBills) saveData.wolfilletes -= unlockInfo.cost;
                else saveData.wolfichas -= unlockInfo.cost;
                saveData.unlockedAllies.push(unit.id);
                if (saveData.loadout.length < saveData.maxLoadoutSlots && !saveData.loadout.includes(unit.id)) {
                    saveData.loadout.push(unit.id);
                }
                persistSave();
                renderCampUnits();
                showModal('¡Nuevo aliado!', `${unit.name} se unió a tu manada.`);
            }
        };
    }
    
    // === PREVIEW CANVAS (Dummy de prueba) ===
    drawUnitPreview(unit, 'idle');
    
    container.querySelectorAll('.preview-tabs .btn').forEach(btn => {
        btn.onclick = () => {
            container.querySelectorAll('.preview-tabs .btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            drawUnitPreview(unit, btn.dataset.preview);
        };
    });
}

function drawUnitPreview(unit, mode = 'idle') {
    const canvas = document.getElementById('unit-preview-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Fondo con gradiente
    const grad = ctx.createRadialGradient(160, 200, 20, 160, 200, 200);
    grad.addColorStop(0, 'rgba(56, 189, 248, 0.15)');
    grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Suelo
    ctx.fillStyle = 'rgba(148, 163, 184, 0.15)';
    ctx.fillRect(0, 240, canvas.width, 40);
    
    // Dummy enemigo (caja gris)
    if (mode === 'attack' || mode === 'skill') {
        ctx.fillStyle = '#64748b';
        ctx.fillRect(240, 180, 40, 60);
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2;
        ctx.strokeRect(240, 180, 40, 60);
        ctx.fillStyle = '#ef4444';
        ctx.font = 'bold 12px Segoe UI';
        ctx.textAlign = 'center';
        ctx.fillText('DUMMY', 260, 215);
    }
    
    // Dibujar unidad (usando la función existente pero centrada)
    const tempUnit = {
        ...unit,
        x: 120,
        y: 240,
        scale: (unit.scale || 1.0) * 1.8,
        stunTimer: 0,
        restTimer: 0,
        hp: unit.stats?.hp || 100,
        maxHp: unit.stats?.hp || 100
    };
    
    // Guardar estado de battle si existe
    const savedBattle = battle;
    battle = { elapsed: performance.now() / 1000 };
    
    ctx.save();
    drawUnit(tempUnit, true);
    ctx.restore();
    
    battle = savedBattle;
    
    // Efectos según modo
    if (mode === 'attack') {
        // Proyectil o slash
        ctx.fillStyle = unit.projectile?.color || '#f8fafc';
        if (unit.projectile) {
            ctx.beginPath();
            ctx.arc(200, 200, 6, 0, Math.PI * 2);
            ctx.fill();
        } else {
            ctx.strokeStyle = '#f8fafc';
            ctx.lineWidth = 3;
            ctx.beginPath();
            ctx.moveTo(160, 200);
            ctx.lineTo(230, 200);
            ctx.stroke();
        }
    }
    
    if (mode === 'skill') {
        // Efecto de habilidad (aura)
        ctx.strokeStyle = unit.color || '#38bdf8';
        ctx.lineWidth = 2;
        ctx.globalAlpha = 0.5;
        ctx.beginPath();
        ctx.arc(120, 200, 60, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
    }
}

// 📺 TV DE OFERTAS DEL HUB
function renderHubTV() {
    const screen = document.getElementById('hub-tv-screen');
    if (!screen) return;
    
    // Seleccionar 3 ofertas aleatorias del SHOP_CATALOG
    const allOffers = Object.values(SHOP_CATALOG);
    const shuffled = [...allOffers].sort(() => Math.random() - 0.5);
    const dailyOffers = shuffled.slice(0, 3);
    
    // ¿Hay algún banner nuevo? (ejemplo: si hay subcapítulos desbloqueados recientemente)
    const hasNewBanner = saveData.unlockedSubchapters?.length > 1 || 
                         saveData.completedSubchapters?.length > 0;
    
    let html = '';
    
    if (hasNewBanner) {
        html += `<div class="tv-banner-alert">🎉 ¡NUEVO SUBCAPÍTULO DISPONIBLE!</div>`;
    }
    
    dailyOffers.forEach(offer => {
        const icon = offer.currency === 'wolfilletes' ? '💵' : '¢';
        const price = typeof offer.getCost === 'function' 
            ? offer.getCost(saveData.shopUpgrades?.[offer.id + 'Level'] || 0)
            : offer.cost;
        
        html += `
            <div class="tv-offer-card">
                <div class="tv-offer-icon">${offer.currency === 'wolfilletes' ? '💎' : '⚡'}</div>
                <div class="tv-offer-info">
                    <div class="tv-offer-name">${offer.name}</div>
                    <div class="tv-offer-desc">${offer.desc.substring(0, 60)}...</div>
                </div>
                <div class="tv-offer-price">${price} ${icon}</div>
            </div>
        `;
    });
    
    screen.innerHTML = html;
}

const canvas = document.getElementById('battle-canvas'); const ctx = canvas.getContext('2d');
const REFERENCE_STUDS = 100; const MIN_ZOOM = 0.78; const MAX_ZOOM = 1.35; const STUD_TO_PX = 8.0; const RANGE_TO_PX = STUD_TO_PX; const SPEED_TO_PX = 14;
let battle = null; let animFrameId = null;
function getArenaZoom(stageConfig) {
  const studs = stageConfig.arenaLengthStuds || 60;
  let rawZoom = REFERENCE_STUDS / studs;
  const hasLargeUnit = saveData.loadout.some(id => {
    const def = unitDB.allies[id] || FALLBACK_UNITS.allies[id];
    return def && (def.scale || 1.0) >= 1.4;
  });
  if (hasLargeUnit && rawZoom > 1.05) { rawZoom = 1.05; }
  return Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, rawZoom));
}
function setBattleLog(msg) { document.getElementById('battle-log').textContent = msg; }
function getStageEnemyMultiplier(stageConfig, unitDef) { if (typeof stageConfig.enemyMultiplier === 'number') return stageConfig.enemyMultiplier; if (stageConfig.chapter === 0) return unitDef.chapter0Multiplier ?? 0.5; return 1.0; }
function startBattle(stageConfig) {
  if (animFrameId) cancelAnimationFrame(animFrameId); 
  if (stageConfig.trackKey) playStageTrack(stageConfig.trackKey);
  
  const studs = stageConfig.arenaLengthStuds || 60; 
  const zoom = getArenaZoom(stageConfig); 
  const logicalWidth = canvas.width / zoom; 
  const logicalHeight = canvas.height / zoom;
  const laneY = Math.round(logicalHeight * 0.69); 
  const laneSpanPx = studs * STUD_TO_PX; 
  const sideMargin = Math.max(65, (logicalWidth - laneSpanPx) / 2); 
  const allyBaseX = sideMargin; 
  const enemyBaseX = logicalWidth - sideMargin;
  
  const upg = saveData.shopUpgrades || {}; 
  const maxWalletLevel = upg.investorGenerator ? 10 : upg.nextGenGenerator ? 7 : 5;
  const startingEnergy = 60 + (upg.budgetBoostLevel || 0) * 50;
  const storageBoxBonus = saveData.hasStorageBox ? 400 : 0;
  const baseMaxEnergy = 300 + (upg.bagCapacityLevel || 0) * 100 + storageBoxBonus;
  const baseEnergyRate = (14 + (upg.strongerGeneratorLevel || 0) * 3 - (upg.investorGenerator ? 4 : 0)) * (upg.nextGenGenerator ? 1.5 : 1.0);
  const walletCostStep = 40 + (upg.strongerGeneratorLevel || 0) * 25; 
  const deployCooldownMult = upg.nextGenGenerator ? 1.5 : 1.0;
  const hammerBaseHp = 450; 
  const hammerMaxHp = hammerBaseHp * 1.5; 
  const cooldowns = {}; 
  saveData.loadout.forEach((id) => { cooldowns[id] = 0; });
  
  const usedGachaInLoadout = saveData.loadout.some((id) => { 
    const def = unitDB.allies[id] || FALLBACK_UNITS.allies[id]; 
    return isGachaCategory(getUnitCategory(def)); 
  });
  
  battle = { 
    active: true, stage: stageConfig, studs, zoom, logicalWidth, logicalHeight, 
    laneY, allyBaseX, enemyBaseX, elapsed: 0, cycleTimer: 0, 
    triggeredInCycle: new Set(), permanentlyTriggered: new Set(), 
    loopTimer: 0, lobitoStreakTimer: 0, lastFrameTime: performance.now(), 
    energy: startingEnergy, maxEnergy: baseMaxEnergy, energyRate: baseEnergyRate, 
    walletLevel: 1, maxWalletLevel, walletUpgradeCost: 50, walletCostStep, 
    deployCooldownMult, ballistaTimer: 30.0, hammerTimer: 12.0, 
    hasBallistaTower: Boolean(upg.ballistaTower), 
    hammerTower: upg.hammerTower ? { hp: hammerMaxHp, maxHp: hammerMaxHp, active: true } : null, 
    allyBase: { ...stageConfig.allyBase }, enemyBase: { ...stageConfig.enemyBase }, 
    allies: [], enemies: [], projectiles: [], elfGifts: [], burstQueue: [], 
    airSlashes: [], dashTrails: [], blastZones: [], clashBursts: [], 
    cooldowns, floatingTexts: [], 
    challengeTracker: { usedGachaUnit: usedGachaInLoadout, katanaSpawns: 0, katanaBaseHits: 0, katanaBossHits: 0, steelfangEncountered: false },
    isWeeklyBoss: stageConfig.isWeeklyBoss || false, // ✅ NUEVO
  };
  
  // ✅ INICIALIZAR COPOS DE NIEVE PARA TEMAS NAVIDEÑOS
  const snowThemes = [
    'initiation_meadows_winter_night', 
    'urban_streets_neon_christmas', 
    'paintball_field_winter', 
    'north_pole_santa_factory'
  ];
  if (snowThemes.includes(stageConfig.theme)) {
    battle.snowflakes = [];
    for (let i = 0; i < 60; i++) {
      battle.snowflakes.push({
        x: Math.random() * logicalWidth,
        y: Math.random() * logicalHeight,
        speed: 20 + Math.random() * 30,
        size: 1 + Math.random() * 2.5,
        wobble: Math.random() * Math.PI * 2
      });
    }
  }
  
  const chapterNum = stageConfig.chapter ?? activeChapter ?? 0; 
  document.getElementById('battle-stage-title').textContent = `Chapter ${chapterNum} • Stage ${stageConfig.stage}: ${stageConfig.name}`;
  buildDeployBar(); 
  showScreen('screen-battle'); 
  setBattleLog(`¡Comienza ${stageConfig.name}! Largo de arena: ${studs} studs.`); 
  animFrameId = requestAnimationFrame(battleLoop);
}
function buildDeployBar() {
  const bar = document.getElementById('deploy-bar'); bar.innerHTML = '';
  saveData.loadout.forEach((unitId) => {
    const unit = unitDB.allies[unitId]; const lv = saveData.unitLevels[unitId] || 1; const stats = getAllyStatsAtLevel(unitId, lv); const effectiveDcd = Math.round(stats.dcd * (battle?.deployCooldownMult || 1) * 10) / 10;
    const btn = document.createElement('button'); btn.className = 'deploy-btn'; btn.id = `deploy-btn-${unitId}`; btn.innerHTML = `<div style="display:flex;align-items:center;gap:8px;"><span class="unit-swatch" style="background:${unit.color};width:14px;height:14px;"></span><strong>${unit.name}</strong></div><div style="font-size:0.82rem;color:#cbd5e1;margin-top:4px;">Lv.${lv} • <strong>${stats.cost} ¢</strong> • DCD ${effectiveDcd}s</div><div class="cooldown-bar" id="cd-bar-${unitId}"></div>`;
    btn.onclick = () => deployAlly(unitId); bar.appendChild(btn);
  });
}
function deployAlly(unitId) {
  if (!battle || !battle.active) return; const baseDef = unitDB.allies[unitId]; const lv = saveData.unitLevels[unitId] || 1; const stats = getAllyStatsAtLevel(unitId, lv);
  if (battle.cooldowns[unitId] > 0) return; if (battle.energy < stats.cost) return;
  battle.energy -= stats.cost; battle.cooldowns[unitId] = stats.dcd * (battle.deployCooldownMult || 1.0);
  if (isGachaCategory(getUnitCategory(baseDef)) && battle.challengeTracker) battle.challengeTracker.usedGachaUnit = true;
  if (unitId === 'lobito_katana' && battle.challengeTracker) battle.challengeTracker.katanaSpawns += 1;
  const instance = createUnitInstance(baseDef, stats, 'ALLY', battle.allyBaseX + 30, lv); battle.allies.push(instance);
}
function spawnEnemy(unitId, options = {}) {
  if (!battle || !battle.active) return false; const limits = battle.stage.fieldLimits; const bypassLimit = Boolean(options.bypassFieldLimit);
  if (!bypassLimit && battle.enemies.length >= limits.maxEnemiesInField) return false;
  const typeLimit = limits.perUnitLimit?.[unitId]; if (!bypassLimit && typeof typeLimit === 'number') { const currentOfType = battle.enemies.filter((e) => e.id === unitId && e.hp > 0).length; if (currentOfType >= typeLimit) return false; }
  const baseDef = unitDB.enemies[unitId]; if (!baseDef) return false;
  if (unitId === 'steelfang' && battle.challengeTracker) battle.challengeTracker.steelfangEncountered = true;
  const mult = getStageEnemyMultiplier(battle.stage, baseDef); const scaledStats = { ...baseDef.stats, hp: Math.round(baseDef.stats.hp * mult * 10) / 10, atk: Math.round(baseDef.stats.atk * mult * 10) / 10 };
  const instance = createUnitInstance(baseDef, scaledStats, 'ENEMY', battle.enemyBaseX - 30, 1); battle.enemies.push(instance);
  if (options.dialogue) { setBattleLog(options.dialogue); addFloatingText(instance.x, battle.laneY - 64, options.dialogue, '#FDE68A', 2.4); }
  if (options.shout) addFloatingText(instance.x, battle.laneY - 52, `"${options.shout}"`, '#FFF7F0', 1.6);
  if (options.logMsg && !options.dialogue) setBattleLog(options.logMsg);
  return true;
}
function createUnitInstance(def, stats, faction, startX, unitLevel = 1) {
  const wallSkill = def.wallSkill || null; const initialCharge = wallSkill && wallSkill.startCharged ? wallSkill.everyAttacks - 1 : 0;
  const daggerDashSkill = def.daggerDashSkill || null; const initialDashCharge = daggerDashSkill && daggerDashSkill.startCharged ? daggerDashSkill.everyAttacks - 1 : 0;
  return {
    instanceId: `${def.id}_${Math.random().toString(36).slice(2, 9)}`, ownerInstanceId: null, id: def.id, name: def.name, faction, unitLevel, isBoss: Boolean(def.isBoss), isLilBoss: Boolean(def.isLilBoss),
    traits: def.traits || [], antiTraits: def.antiTraits || [], antiTraitBonus: def.antiTraitBonus || { dmgMultiplier: 1.5, defenseMultiplier: 1.25 }, traitlessIncomingDamageMultiplier: def.traitlessIncomingDamageMultiplier ?? 1.0,
    antiZombieMode: def.antiZombieMode || null, cannotBecomeZombie: Boolean(def.cannotBecomeZombie), color: def.color, beltColor: def.beltColor || null, spotsColor: def.spotsColor || null, scale: def.scale || 1.0, walkStyle: def.walkStyle || 'normal',
    projectile: def.projectile || null, stunOnHit: def.stunOnHit || null, aoeStuds: def.aoeStuds || null, daggerDashSkill, attackCountSinceDash: initialDashCharge, lowHpBurstSkill: def.lowHpBurstSkill || null, hasTriggeredLowHpBurst: false,
    steelfangKit: def.steelfangKit || null, lilSteelfangKit: def.lilSteelfangKit || null, dextroyerKit: def.dextroyerKit || null, trineoContents: def.trineoContents || null, turbofuryKit: def.turbofuryKit || null, hockeyKit: def.hockeyKit || null, skaterRecoilSkill: def.skaterRecoilSkill || null, dynamicReload: def.dynamicReload || null, trickJumpSkill: def.trickJumpSkill || null, burstHealSkill: def.burstHealSkill || null, manualHealSkill: def.manualHealSkill || null,
    structureDamageMultiplier: def.structureDamageMultiplier || 1, baseDamageMultiplier: def.baseDamageMultiplier || 1, comboStep: 0, completedCombos: 0, restTimer: 0, hasEnraged: false,
    immunities: { stun: Boolean(def.immunities?.stun), knockback: Boolean(def.immunities?.knockback || def.knockbackImmune), freeze: Boolean(def.immunities?.freeze) }, knockbackImmune: Boolean(def.knockbackImmune || def.immunities?.knockback),
    knockbackOnHit: def.knockbackOnHit || null, batFrenzyVsKnockbackImmune: def.batFrenzyVsKnockbackImmune || null, frenzyTargetId: null, stunTimer: 0, weakenTimer: 0, biograftAnimTimer: 0,
    targeting: def.targeting || null, reloadContraOscuros: def.stats?.reloadContraOscuros || null, weakenOnHit: def.weakenOnHit || null, offedefense: def.offedefense || null, offedefenseReady: Boolean(def.offedefense?.enabled), offedefenseCooldown: 0,
    isStructure: false, x: startX, y: battle.laneY, hp: stats.hp, maxHp: stats.hp, atk: stats.atk, armor: stats.armor || 0, resistance: stats.resistance || 0, speed: stats.speed, range: stats.range, reload: stats.reload, attackTimer: 0.25,
    wallSkill, attackCountSinceWall: initialCharge, ttl: null, isAirborne: false, airTimer: 0, postLandTimer: 0, healTicksUsed: 0, faintTimer: 0, lastTickTime: 0, lastManualHealTime: -999, pendingHealTargetId: null, jumpCooldown: 0
  };
}
function addFloatingText(x, y, text, color = '#fff', life = 0.9) { battle.floatingTexts.push({ x, y, text, color, life }); }
function matchesAntiTrait(antiTraits, targetTraits) { if (!antiTraits?.length) return false; const traits = targetTraits || []; const isTraitless = traits.length === 0; return antiTraits.some((anti) => { if (anti === 'traitless') return isTraitless; if (anti === 'dark' || anti === 'black') return traits.includes('dark') || traits.includes('black'); return traits.includes(anti); }); }
function applyKnockback(target, attackerIsAlly, distancePx = 18) { if (!target || target.hp <= 0 || target.isStructure) return false; if (target.knockbackImmune || target.immunities?.knockback) return false; const pushDir = attackerIsAlly ? 1 : -1; const minX = battle.allyBaseX + 20; const maxX = battle.enemyBaseX - 20; target.x = Math.max(minX, Math.min(maxX, target.x + pushDir * distancePx)); return true; }
function applySkaterCollisionPush(skater, target, isAlly) { const skill = skater?.skaterRecoilSkill; if (!skill || !skater || skater.hp <= 0 || skater.isStructure) return; const minX = battle.allyBaseX + 20; const maxX = battle.enemyBaseX - 20; const dir = isAlly ? 1 : -1; if (target && target.hp > 0 && !target.isStructure) { const targetPushStuds = skill.targetPushStuds ?? 8; if (applyKnockback(target, isAlly, targetPushStuds * STUD_TO_PX)) addFloatingText(target.x, target.y - 44, `↩ ${targetPushStuds} studs`, '#38BDF8', 0.7); } const selfPushStuds = skill.selfPushStuds ?? 4; skater.x = Math.max(minX, Math.min(maxX, skater.x - dir * selfPushStuds * STUD_TO_PX)); addFloatingText(skater.x, skater.y - 38, `⛸ -${selfPushStuds} studs`, '#BAE6FD', 0.65); }
function applyStun(target, durationSeconds) { if (!target || target.hp <= 0 || target.isStructure) return false; if (target.immunities?.stun) return false; target.stunTimer = Math.max(target.stunTimer || 0, durationSeconds); return true; }
function computeDamageToTarget(attacker, target, baseDamage) {
  if (target?.antiZombieMode === 'normal_damage_no_revive' && attacker?.traits?.includes('zombie')) return Math.max(1, Math.round(baseDamage * 10) / 10);
  if (target?.id === 'lobito_trickpound' && target.isAirborne && target.trickJumpSkill && Math.random() < target.trickJumpSkill.dodgeChance) { addFloatingText(target.x, target.y - 38, '❌ Miss!', '#94A3B8', 0.5); return 0; }
  let dmg = baseDamage; if (matchesAntiTrait(attacker?.antiTraits, target?.traits)) dmg *= attacker?.antiTraitBonus?.dmgMultiplier ?? 1.5;
  const attackerIsTraitless = !attacker?.traits || attacker.traits.length === 0; if (attackerIsTraitless && typeof target?.traitlessIncomingDamageMultiplier === 'number') dmg *= target.traitlessIncomingDamageMultiplier;
  if ((target?.weakenTimer || 0) > 0) dmg *= 1.5;
  if (target?.isStructure && typeof attacker?.structureDamageMultiplier === 'number') dmg *= attacker.structureDamageMultiplier;
  const res = target?.resistance ?? 0; dmg *= Math.max(0, 1 - res);
  let effectiveArmor = target?.armor || 0; if (matchesAntiTrait(target?.antiTraits, attacker?.traits)) effectiveArmor *= target?.antiTraitBonus?.defenseMultiplier ?? 1.25;
  const afterArmor = dmg - effectiveArmor; if (effectiveArmor > 0 && afterArmor <= 0) return 1; return Math.max(1, Math.round(afterArmor * 10) / 10);
}
function checkAndTriggerLowHpBurst(unit, opposingUnits, opposingBase, opposingBaseX, isAlly) {
  const skill = unit.lowHpBurstSkill; if (!skill || unit.hasTriggeredLowHpBurst || unit.hp <= 0 || unit.isStructure) return;
  const threshold = skill.hpThresholdRatio ?? 0.5; if (unit.hp > unit.maxHp * threshold) return;
  unit.hasTriggeredLowHpBurst = true; const preTransformAtk = unit.atk; const atkMult = skill.atkMultiplier ?? 1.5; unit.atk = Math.round(preTransformAtk * atkMult * 10) / 10;
  const forwardPx = (skill.blastForwardStuds ?? 5) * STUD_TO_PX; const backwardPx = (skill.blastBackwardStuds ?? 5) * STUD_TO_PX; const blastDmgRaw = preTransformAtk * (skill.blastDamageMultiplier ?? 3.0);
  const minX = isAlly ? unit.x - backwardPx : unit.x - forwardPx; const maxX = isAlly ? unit.x + forwardPx : unit.x + backwardPx;
  battle.blastZones.push({ x1: minX, x2: maxX, y: unit.y - 12, color: '#EF4444', life: 0.45 }); addFloatingText(unit.x, unit.y - 44, `🔥 ATK x${atkMult}!`, '#FCA5A5', 1.1);
  for (const foe of opposingUnits) { if (foe.hp <= 0) continue; if (foe.x >= minX && foe.x <= maxX) { const dmg = computeDamageToTarget(unit, foe, blastDmgRaw); foe.hp = Math.round((foe.hp - dmg) * 10) / 10; addFloatingText(foe.x, foe.y - 28, `💥 -${dmg}`, '#F87171', 0.9); } }
  if (opposingBaseX >= minX && opposingBaseX <= maxX) { const baseDmg = Math.max(1, Math.round(blastDmgRaw * 10) / 10); opposingBase.hp = Math.max(0, Math.round((opposingBase.hp - baseDmg) * 10) / 10); addFloatingText(opposingBaseX, battle.laneY - 78, `💥 -${baseDmg}`, '#FBBF24', 0.9); }
}
// ✅ NUEVA FUNCIÓN CENTRALIZADA PARA EVENTOS AL MORIR
function handleOnKillEvents(attacker, target) {
    if (!attacker || !target || target.hp > 0) return;

    // 1. Maestría (Siempre primero para registrar el kill correctamente)
    recordMasteryKill(attacker, target);

    // 2. Regalos Festivos / Especiales
    if (attacker.id === 'cachorrito_elfo') {
        trySpawnElfHealingGift(attacker, target, attacker.faction === 'ALLY');
    }
    if (attacker.id === 'lobito_reno') {
        trySpawnRenoGift(attacker, target, attacker.faction === 'ALLY');
    }
}
function applyDamageToUnit(attacker, target, rawDamage, textColor = '#38bdf8', suffix = '') {
    // ✅ NUEVO: Ignorar daño si la unidad está en animación de muerte
    if (target?.isDying) return 0;
    
    if (!target || target.hp <= 0) return 0;
  
    const wasAlive = target.hp > 0; 
    recordMasteryDamage(attacker, rawDamage);
    // ✅ FIX: Cada golpe del Katana aliado a Steelfang cuenta para el reto
if (attacker?.id === 'lobito_katana' && attacker?.faction === 'ALLY' && target?.id === 'steelfang' && battle?.challengeTracker) {
    battle.challengeTracker.katanaBossHits += 1;
}
    // Calcular y aplicar daño base
    const finalDmg = computeDamageToTarget(attacker, target, rawDamage);
    target.hp = Math.round((target.hp - finalDmg) * 10) / 10;
    addFloatingText(target.x, target.y - 28, `-${finalDmg}${suffix}`, textColor);


    // ✅ NUEVO: Aplicar Chill desde proyectiles especiales (Wintefluffy Jugueton)
    if (attacker?.projectile?.appliesChill && target.hp > 0 && !target.chillImmune) {
        target.chillTimer = Math.max(target.chillTimer || 0, attacker.projectile.chillDuration || 2.0);
        target.chillSpeedMult = attacker.projectile.chillSpeedMultiplier || 0.6;
        target.chillReloadMult = attacker.projectile.chillReloadMultiplier || 1.4;
        addFloatingText(target.x, target.y - 44, '❄️ CHILL', '#A5D6FF', 0.6);
    }
  
    // Efectos al impactar (Lifesteal, Offedefense, etc.)
    if (attacker?.id === 'cachorrito_elfo') applyElfLifesteal(attacker, finalDmg);
    
    if (target.offedefense?.enabled && target.offedefenseReady) {
        const healAmt = target.offedefense.healAmount ?? 15;
        target.hp = Math.min(target.maxHp, Math.round((target.hp + healAmt) * 10) / 10);
        target.offedefenseReady = false;
        target.offedefenseCooldown = target.offedefense.shieldCooldownSeconds ?? 5.0;
        addFloatingText(target.x, target.y - 46, `🛡️ +${healAmt} HP!`, '#4ADE80', 1.1);
        
        if (target.hp > 0 && attacker && attacker.hp > 0 && !attacker.isStructure) {
            applyDamageToUnit(target, attacker, target.atk * (target.offedefense.counterMultiplier ?? 10), '#22C55E', ' OFFEDEFENSE x10');
        }
    }

    // ✅ LLAMAR A LA NUEVA FUNCIÓN SI HAY MUERTE CONFIRMADA
    if (wasAlive && target.hp <= 0) {
        handleOnKillEvents(attacker, target);
    }

    // Verificar Low Hp Burst del OBJETIVO (esto va fuera de la muerte, es por recibir daño)
    if (target.hp > 0 && target.lowHpBurstSkill && !target.hasTriggeredLowHpBurst) {
        const targetIsAlly = target.faction === 'ALLY';
        checkAndTriggerLowHpBurst(
            target, 
            targetIsAlly ? battle.enemies : battle.allies, 
            targetIsAlly ? battle.enemyBase : battle.allyBase, 
            targetIsAlly ? battle.enemyBaseX : battle.allyBaseX, 
            targetIsAlly
        );
    }

    return finalDmg;
}
function triggerSteelfangEnrage(boss, isAlly) {
  const kit = boss.steelfangKit || boss.lilSteelfangKit; if (!kit || boss.hasEnraged || boss.hp <= 0) return;
  boss.hasEnraged = true; if (typeof kit.enrageReload === 'number') { boss.reload = kit.enrageReload; boss.attackTimer = Math.min(boss.attackTimer, boss.reload); }
  if ((boss.restTimer || 0) > 0 && typeof kit.enrageRestSeconds === 'number') boss.restTimer = Math.min(boss.restTimer, kit.enrageRestSeconds);
  const thresholdPct = Math.round((kit.enrageHpThresholdRatio ?? 0.2) * 100); addFloatingText(boss.x, boss.y - 54, `⚔️ ¡FURIA ${thresholdPct}% HP!`, '#F87171', 1.3); setBattleLog(`¡${boss.name} entra en furia permanente al ${thresholdPct}% de HP!`);
  const summons = kit.enrageSummons || []; if (!isAlly) { for (const s of summons) { const qty = s.count || 1; for (let i = 0; i < qty; i++) spawnEnemy(s.unitId, { bypassFieldLimit: true, logMsg: i === 0 ? `¡Steelfang invoca refuerzos (${s.unitId})!` : null }); } }
}
function triggerLilSteelfangThreeKatanaClashAndSummon(unit, isAlly) {
  const kit = unit.lilSteelfangKit; if (!kit) return; const dir = isAlly ? 1 : -1;
  battle.clashBursts.push({ x: unit.x + dir * 10, y: unit.y - 18, color: '#60A5FA', life: 0.65 }); addFloatingText(unit.x, unit.y - 58, '⚔️ ¡CHOQUE DE 3 KATANAS!', '#93C5FD', 1.2);
  const pool = getEligibleLilSteelfangSummonPool(unit); if (!pool.length) { setBattleLog(`${unit.name} chocó sus 3 katanas, pero no hay compañeros desbloqueados para invocar.`); return; }
  const pickedDef = pool[Math.floor(Math.random() * pool.length)]; const count = kit.summonCount || 2; const invokerLevel = unit.unitLevel || saveData.unitLevels[unit.id] || 1; const statsAtInvokerLevel = getAllyStatsAtLevel(pickedDef.id, invokerLevel);
  const targetList = isAlly ? battle.allies : battle.enemies; for (let i = 0; i < count; i++) { const offsetPx = (i === 0 ? -1 : 1) * 18; const minX = battle.allyBaseX + 20; const maxX = battle.enemyBaseX - 20; const spawnX = Math.max(minX, Math.min(maxX, unit.x + dir * 24 + offsetPx)); targetList.push(createUnitInstance(pickedDef, statsAtInvokerLevel, isAlly ? 'ALLY' : 'ENEMY', spawnX, invokerLevel)); }
  setBattleLog(`¡${unit.name} choca sus 3 katanas e invoca ${count}x ${pickedDef.name} (Nv.${invokerLevel}) sin costo!`);
}
function executeSteelfangComboStep(boss, opposingUnits, opposingBase, opposingBaseX, isAlly) {
    const kit = boss.steelfangKit || boss.lilSteelfangKit || {};
    const dir = isAlly ? 1 : -1;
    const step = boss.comboStep % 4;
    const rawDmg = boss.atk;

    if (step === 0 || step === 1) {
        const slashName = step === 0 ? 'Katana Der.' : 'Katana Izq.';
        const rangePx = boss.range * RANGE_TO_PX;
        let target = null;
        let closestDist = Infinity;
        for (const foe of opposingUnits) {
            if (foe.hp <= 0) continue;
            const dist = isAlly ? foe.x - boss.x : boss.x - foe.x;
            if (dist >= -12 && dist <= rangePx && dist < closestDist) {
                closestDist = dist;
                target = foe;
            }
        }
        if (target) {
            applyDamageToUnit(boss, target, rawDmg, '#f87171', ` (${slashName})`);
        } else if ((isAlly ? opposingBaseX - boss.x : boss.x - opposingBaseX) <= rangePx) {
            opposingBase.hp = Math.max(0, Math.round((opposingBase.hp - rawDmg) * 10) / 10);
            addFloatingText(opposingBaseX, battle.laneY - 75, `-${rawDmg}`, '#fbbf24');
            // ✅ FIX 4: Solo contar si es Lil Steelfang ALIADO (no Steelfang enemigo)
            if (boss.id === 'lil_steelfang' && boss.faction === 'ALLY' && battle?.challengeTracker) {
                battle.challengeTracker.katanaBaseHits += 1;
            }
        }
    }
    else if (step === 2) {
        const tailRangePx = boss.range * RANGE_TO_PX;
        let hitAny = false;
        for (const foe of opposingUnits) {
            if (foe.hp <= 0) continue;
            if (Math.abs(foe.x - boss.x) <= tailRangePx) {
                applyDamageToUnit(boss, foe, rawDmg, '#fb923c', ' Cola AoE');
                hitAny = true;
            }
        }
        if (!hitAny) addFloatingText(boss.x, boss.y - 36, '🌀 Giro de Cola', '#fdba74', 0.75);
    }
    else if (step === 3) {
        const backflipPx = (kit.backflipStuds ?? 10) * STUD_TO_PX;
        const minX = battle.allyBaseX + 20;
        const maxX = battle.enemyBaseX - 20;
        boss.x = Math.max(minX, Math.min(maxX, boss.x - dir * backflipPx));
        const travelPx = (kit.airSlashTravelStuds ?? 30) * STUD_TO_PX;
        const slashDmg = rawDmg * (kit.airSlashDamageMultiplier ?? 0.45);
        const kbPx = (kit.airSlashKnockbackStuds ?? 4) * STUD_TO_PX;
        battle.airSlashes.push({
            startX: boss.x, x: boss.x, endX: boss.x + dir * travelPx,
            y: boss.y - 18, dir, speedPx: 540, damage: slashDmg,
            knockbackPx: kbPx, isAlly, attacker: boss,
            hitIds: new Set(), hitBase: false
        });
        addFloatingText(boss.x, boss.y - 42, '🤸 Voltereta + Corte Aéreo!', '#e2e8f0', 1.0);
    }

    boss.comboStep = (boss.comboStep + 1) % 4;
    if (boss.comboStep === 0) {
        boss.completedCombos = (boss.completedCombos || 0) + 1;
        boss.restTimer = boss.hasEnraged ? (kit.enrageRestSeconds ?? 2.0) : (kit.restSeconds ?? 5.0);
        if (boss.lilSteelfangKit && kit.combosPerSummon && boss.completedCombos % kit.combosPerSummon === 0) {
            triggerLilSteelfangThreeKatanaClashAndSummon(boss, isAlly);
        }
    }
}
function updateAirSlashes(dt) {
    if (!battle.airSlashes?.length) return;

    for (const s of battle.airSlashes) {
        const prevX = s.x;
        s.x += s.dir * s.speedPx * dt;
        const minSeg = Math.min(prevX, s.x) - 14;
        const maxSeg = Math.max(prevX, s.x) + 14;
        const opposingList = s.isAlly ? battle.enemies : battle.allies;
        const opposingBase = s.isAlly ? battle.enemyBase : battle.allyBase;
        const opposingBaseX = s.isAlly ? battle.enemyBaseX : battle.allyBaseX;

        for (const foe of opposingList) {
            if (foe.hp <= 0 || s.hitIds.has(foe.instanceId)) continue;
            if (foe.x >= minSeg && foe.x <= maxSeg) {
                s.hitIds.add(foe.instanceId);
                applyDamageToUnit(s.attacker, foe, s.damage, '#e2e8f0', ' Corte');
                if (applyKnockback(foe, s.isAlly, s.knockbackPx)) {
                    addFloatingText(foe.x, foe.y - 44, '↩ 4 studs', '#cbd5e1', 0.7);
                }
            }
        }

        if (!s.hitBase && opposingBaseX >= minSeg && opposingBaseX <= maxSeg) {
            s.hitBase = true;
            const baseDmg = Math.max(1, Math.round(s.damage * 10) / 10);
            opposingBase.hp = Math.max(0, Math.round((opposingBase.hp - baseDmg) * 10) / 10);
            addFloatingText(opposingBaseX, battle.laneY - 75, `-${baseDmg}`, '#fbbf24');
            // ✅ FIX 4: Solo contar si es Katana ALIADO
            if (s.attacker?.id === 'lobito_katana' && s.attacker?.faction === 'ALLY' && battle?.challengeTracker) {
                battle.challengeTracker.katanaBaseHits += 1;
            }
        }

        const finished = s.dir === 1 ? s.x >= s.endX : s.x <= s.endX;
        if (finished) s.done = true;
    }

    battle.airSlashes = battle.airSlashes.filter((s) => !s.done);
}
function updateShopTowers(dt) { if (battle.hasBallistaTower) { battle.ballistaTimer -= dt; if (battle.ballistaTimer <= 0) { battle.ballistaTimer = 30.0; fireBallistaTower(); } } if (battle.hammerTower && battle.hammerTower.active && battle.hammerTower.hp > 0) { battle.hammerTimer -= dt; if (battle.hammerTimer <= 0) { battle.hammerTimer = 12.0; fireHammerTower(); } } }
function fireBallistaTower() { const aliveEnemies = battle.enemies.filter((e) => e.hp > 0 && !e.isStructure); if (!aliveEnemies.length) return; const chosen = []; const boss = aliveEnemies.find((e) => e.isBoss); if (boss) chosen.push(boss); const pool = aliveEnemies.filter((e) => !chosen.includes(e)); while (chosen.length < 3 && pool.length > 0) { const idx = Math.floor(Math.random() * pool.length); chosen.push(pool.splice(idx, 1)[0]); } chosen.forEach((foe) => { foe.hp = Math.round((foe.hp - 50) * 10) / 10; addFloatingText(foe.x, foe.y - 34, '🏹 -50', '#FDE047', 0.9); }); addFloatingText(battle.allyBaseX + 12, battle.laneY - 115, '🏹 Ballesta (3 tiros)', '#FDE047', 1.0); }
function fireHammerTower() { const maxDistPx = 20 * STUD_TO_PX; const pushPx = 20 * STUD_TO_PX; let hitCount = 0; for (const foe of battle.enemies) { if (foe.hp <= 0 || foe.isStructure) continue; const distFromAllyBase = foe.x - battle.allyBaseX; if (distFromAllyBase <= maxDistPx) { foe.hp = Math.round((foe.hp - 300) * 10) / 10; if (!foe.knockbackImmune && !foe.immunities?.knockback) foe.x = Math.min(battle.enemyBaseX - 20, foe.x + pushPx); addFloatingText(foe.x, foe.y - 38, '🔨 -300 + 20 studs', '#FB923C', 1.0); hitCount += 1; } } battle.blastZones.push({ x1: battle.allyBaseX, x2: battle.allyBaseX + maxDistPx, y: battle.laneY - 10, color: '#F97316', life: 0.4 }); if (hitCount > 0) setBattleLog(`¡Torreta Martillo golpea a ${hitCount} enemigo(s) cerca de la base!`); }
function performDaggerDash(unit, opposingUnits, opposingBase, opposingBaseX, isAlly) {
  const skill = unit.daggerDashSkill; if (!skill) return false; const dir = isAlly ? 1 : -1; const jumpPx = (skill.jumpStuds || 10) * STUD_TO_PX; const startX = unit.x; const minX = battle.allyBaseX + 16; const maxX = battle.enemyBaseX - 16; const landX = Math.max(minX, Math.min(maxX, startX + dir * jumpPx));
  unit.x = landX; battle.dashTrails.push({ x1: startX, x2: landX, y: unit.y - 16, color: unit.color || '#8074E7', life: 0.35 });
  const hitRadiusPx = Math.max(26, (unit.range || 4) * STUD_TO_PX * 0.75); let landedTarget = null; let bestDist = Infinity; for (const foe of opposingUnits) { if (foe.hp <= 0) continue; const distAtLanding = Math.abs(foe.x - landX); if (distAtLanding <= hitRadiusPx && distAtLanding < bestDist) { bestDist = distAtLanding; landedTarget = foe; } }
  const mult = skill.damageMultiplier || 3.0; const rawDashDmg = unit.atk * mult;
  if (landedTarget) { const finalDmg = computeDamageToTarget(unit, landedTarget, rawDashDmg); landedTarget.hp = Math.round((landedTarget.hp - finalDmg) * 10) / 10; addFloatingText(landedTarget.x, landedTarget.y - 36, `⚡ -${finalDmg} (x3)`, '#C4B5FD', 1.0); if (unit.id === 'lobito_katana' && landedTarget.id === 'steelfang' && battle?.challengeTracker) battle.challengeTracker.katanaBossHits += 1; if (landedTarget.hp > 0 && landedTarget.lowHpBurstSkill && !landedTarget.hasTriggeredLowHpBurst) checkAndTriggerLowHpBurst(landedTarget, isAlly ? battle.allies : battle.enemies, isAlly ? battle.allyBase : battle.enemyBase, isAlly ? battle.allyBaseX : battle.enemyBaseX, !isAlly); }
  else if (Math.abs(opposingBaseX - landX) <= hitRadiusPx + 14) { opposingBase.hp = Math.max(0, Math.round((opposingBase.hp - rawDashDmg) * 10) / 10); addFloatingText(opposingBaseX, battle.laneY - 78, `⚡ -${rawDashDmg} (x3)`, '#C4B5FD', 1.0); if (unit.id === 'lobito_katana' && battle?.challengeTracker) battle.challengeTracker.katanaBaseHits += 1; }
  else addFloatingText(landX, unit.y - 34, '⚡ Salto 10 studs', '#C4B5FD', 0.7);
  return true;
}
function handleSpawns(dt) {
  const sp = battle.stage.spawns;
  if (sp.mode === 'loop') { battle.loopTimer += dt; if (battle.loopTimer >= sp.interval) { battle.loopTimer -= sp.interval; spawnEnemy(sp.unitId); } return; }
  if (sp.mode === 'pattern') { battle.cycleTimer += dt; sp.events.forEach((ev, idx) => { const alreadyDone = battle.triggeredInCycle.has(idx) || battle.permanentlyTriggered.has(idx); if (!alreadyDone && battle.cycleTimer >= ev.at) { battle.triggeredInCycle.add(idx); if (ev.spawnOnce) battle.permanentlyTriggered.add(idx); const count = ev.count || 1; for (let i = 0; i < count; i++) spawnEnemy(ev.unitId, { dialogue: i === 0 ? ev.dialogue : null, shout: i === 0 ? ev.shout : null, logMsg: i === 0 ? ev.logMsg : null }); } }); if (sp.loop && battle.cycleTimer >= sp.cycleDuration) { battle.cycleTimer -= sp.cycleDuration; battle.triggeredInCycle.clear(); } }
}
function tryConstructWall(builder) {
    if (!builder.wallSkill) return;
    const isEnemy = builder.faction === 'ENEMY';
    const sameSideList = isEnemy ? battle.enemies : battle.allies;
    const hasActiveWall = sameSideList.some((u) => u.isStructure && u.ownerInstanceId === builder.instanceId && u.hp > 0);
    if (hasActiveWall) return;
    if (isEnemy && battle.enemies.length >= battle.stage.fieldLimits.maxEnemiesInField) return;
    
    const dir = isEnemy ? -1 : 1;
    
    // ✅ LOBITO CONSTRUCTOR: PARED REFORZABLE PERMANENTE
    if (builder.id === 'lobito_constructor') {
        const wallHp = 200; // HP inicial fijo
        
        sameSideList.push({
            instanceId: `wall_perm_${Math.random().toString(36).slice(2, 9)}`,
            ownerInstanceId: builder.instanceId,
            id: 'pared_reforzable',
            name: 'Pared Reforzable',
            faction: builder.faction,
            unitLevel: 1,
            isBoss: false,
            isLilBoss: false,
            traits: [],
            antiTraits: [],
            color: '#D97706', // Amarillo oscuro industrial
            scale: 1.0,
            walkStyle: 'normal',
            projectile: null,
            stunOnHit: null,
            aoeStuds: null,
            daggerDashSkill: null,
            attackCountSinceDash: 0,
            lowHpBurstSkill: null,
            hasTriggeredLowHpBurst: false,
            steelfangKit: null,
            lilSteelfangKit: null,
            skaterRecoilSkill: null,
            dynamicReload: null,
            trickJumpSkill: null,
            burstHealSkill: null,
            manualHealSkill: null,
            structureDamageMultiplier: 1,
            baseDamageMultiplier: 1,
            comboStep: 0,
            completedCombos: 0,
            restTimer: 0,
            hasEnraged: false,
            // ✅ OMNI-INMUNIDAD A EFECTOS DE ESTADO
            immunities: { 
                stun: true, 
                knockback: true, 
                freeze: true,
                burn: true,
                chill: true,
                weaken: true,
                curse: true,
                regen: true,
                buff: true
            },
            knockbackImmune: true,
            chillImmune: true,
            knockbackOnHit: null,
            batFrenzyVsKnockbackImmune: null,
            frenzyTargetId: null,
            stunTimer: 0,
            weakenTimer: 0,
            isStructure: true,
            isPermanentWall: true, // ✅ MARCADOR ESPECIAL
            x: builder.x + dir * 22,
            y: battle.laneY,
            hp: wallHp,
            maxHp: wallHp,
            atk: 0,
            armor: 0,
            resistance: 0,
            speed: 0,
            range: 0,
            reload: 999,
            attackTimer: 999,
            wallSkill: null,
            attackCountSinceWall: 0,
            ttl: null, // ✅ NULL = PERMANENTE
            // ✅ CAPS DE REFORZAMIENTO
            maxReinforcedHp: 800,
            maxReinforcedArmor: 15
        });
        
        addFloatingText(builder.x + dir * 22, battle.laneY - 46, `🧱 ¡PARED REFORZABLE! (${wallHp} HP)`, '#F59E0B', 1.2);
        setBattleLog(`${builder.name} levantó una Pared Reforzable permanente!`);
        return;
    }
    
    // ✅ LOBITO OBRERO NORMAL: PARED TEMPORAL (código original)
    const wallHp = Math.round(builder.maxHp * builder.wallSkill.hpMultiplier * 10) / 10;
    sameSideList.push({
        instanceId: `wall_${Math.random().toString(36).slice(2, 9)}`,
        ownerInstanceId: builder.instanceId,
        id: builder.wallSkill.wallId,
        name: builder.wallSkill.wallName,
        faction: builder.faction,
        unitLevel: 1,
        isBoss: false,
        isLilBoss: false,
        traits: [],
        antiTraits: [],
        color: '#94A3B8',
        scale: 1.0,
        walkStyle: 'normal',
        projectile: null,
        stunOnHit: null,
        aoeStuds: null,
        daggerDashSkill: null,
        attackCountSinceDash: 0,
        lowHpBurstSkill: null,
        hasTriggeredLowHpBurst: false,
        steelfangKit: null,
        lilSteelfangKit: null,
        skaterRecoilSkill: null,
        dynamicReload: null,
        trickJumpSkill: null,
        burstHealSkill: null,
        manualHealSkill: null,
        structureDamageMultiplier: 1,
        baseDamageMultiplier: 1,
        comboStep: 0,
        completedCombos: 0,
        restTimer: 0,
        hasEnraged: false,
        immunities: { stun: true, knockback: true, freeze: true },
        knockbackImmune: true,
        knockbackOnHit: null,
        batFrenzyVsKnockbackImmune: null,
        frenzyTargetId: null,
        stunTimer: 0,
        isStructure: true,
        x: builder.x + dir * 22,
        y: battle.laneY,
        hp: wallHp,
        maxHp: wallHp,
        atk: 0,
        armor: 0,
        resistance: 0,
        speed: 0,
        range: 0,
        reload: 999,
        attackTimer: 999,
        wallSkill: null,
        attackCountSinceWall: 0,
        ttl: builder.wallSkill.durationSeconds
    });
    addFloatingText(builder.x + dir * 22, battle.laneY - 46, `🧱 Pared (${wallHp} HP)`, '#F59E0B');
    setBattleLog(`${builder.name} (${builder.faction === 'ALLY' ? 'Aliado' : 'Enemigo'}) levantó una Pared de Concreto por 11s!`);
}
function launchProjectile(shooter, target, opposingBaseX, isAlly) { const dir = isAlly ? 1 : -1; const targetX = target ? target.x : opposingBaseX; const projCfg = shooter.projectile; battle.projectiles.push({ x: shooter.x + dir * 14, y: shooter.y - 16, startX: shooter.x + dir * 14, targetX, dir, speedPx: projCfg.speedPx || 480, radius: projCfg.radius || 4, color: projCfg.color || shooter.color, damage: shooter.atk, knockbackOnHit: shooter.knockbackOnHit || null, isAlly, attackerInstanceId: shooter.instanceId, targetInstanceId: target ? target.instanceId : null, hitsBase: !target }); }
function queueProjectileBurst(shooter, target, opposingBaseX, isAlly) { const projCfg = shooter.projectile || {}; const count = Math.max(1, projCfg.burstCount || 1); const interval = Math.max(0, projCfg.burstInterval || 0); for (let i = 0; i < count; i++) battle.burstQueue.push({ delay: i * interval, shooterId: shooter.instanceId, isAlly, targetId: target ? target.instanceId : null, fallbackX: target ? target.x : opposingBaseX, hitsBase: !target, damage: shooter.atk, speedPx: projCfg.speedPx || 520, radius: projCfg.radius || 5, color: projCfg.color || shooter.color, knockbackOnHit: shooter.knockbackOnHit || null }); }
function updateBurstQueue(dt) {
  if (!battle.burstQueue?.length) return; const remaining = [];
  for (const item of battle.burstQueue) { item.delay -= dt; if (item.delay > 0) { remaining.push(item); continue; } const shooterList = item.isAlly ? battle.allies : battle.enemies; const shooter = shooterList.find((u) => u.instanceId === item.shooterId && u.hp > 0); if (!shooter || (shooter.stunTimer || 0) > 0) continue; const opposingList = item.isAlly ? battle.enemies : battle.allies; const opposingBaseX = item.isAlly ? battle.enemyBaseX : battle.allyBaseX; const dir = item.isAlly ? 1 : -1; let target = item.targetId ? opposingList.find((u) => u.instanceId === item.targetId && u.hp > 0) : null; const rangePx = shooter.range * RANGE_TO_PX; if (!target) { let bestDist = Infinity; for (const foe of opposingList) { if (foe.hp <= 0) continue; const dist = item.isAlly ? foe.x - shooter.x : shooter.x - foe.x; if (dist >= -12 && dist <= rangePx && dist < bestDist) { bestDist = dist; target = foe; } } } const startX = shooter.x + dir * 14; const targetX = target ? target.x : item.hitsBase ? opposingBaseX : item.fallbackX; battle.projectiles.push({ x: startX, y: shooter.y - 16, startX, targetX, dir, speedPx: item.speedPx, radius: item.radius, color: item.color, damage: item.damage, knockbackOnHit: item.knockbackOnHit, isAlly: item.isAlly, attackerInstanceId: shooter.instanceId, targetInstanceId: target ? target.instanceId : null, hitsBase: !target && item.hitsBase }); }
  battle.burstQueue = remaining;
}
function updateProjectiles(dt) {
  for (const p of battle.projectiles) {
    p.x += p.dir * p.speedPx * dt;
    
    // ✅ PROYECTIL ESPECIAL: JET DEL OPERADOR (Backline Killer)
    if (p.isJet) {
        p.elapsedTravel = (p.elapsedTravel || 0) + dt;
        
        // Lanzar misiles durante el vuelo
        p.missileTimer = (p.missileTimer || p.missileInterval) - dt;
        if (p.missileTimer <= 0) {
            p.missileTimer = p.missileInterval;
            
            // Daño AoE en la posición actual del jet
            const jetAoEPx = 24; // Radio de impacto del misil
            const opposingList = p.isAlly ? battle.enemies : battle.allies;
            let hitCount = 0;
            
            for (const foe of opposingList) {
                if (foe.hp <= 0 || foe.isStructure) continue;
                // El jet daña a cualquiera que esté cerca de su trayectoria aérea
                if (Math.abs(foe.x - p.x) <= jetAoEPx) {
                    foe.hp = Math.max(0, Math.round((foe.hp - p.missileDmg) * 10) / 10);
                    addFloatingText(foe.x, foe.y - 30, `💥 -${p.missileDmg}`, '#EF4444', 0.6);
                    hitCount++;
                }
            }
            
            // Daño a base si pasa cerca
            const opposingBase = p.isAlly ? battle.enemyBase : battle.allyBase;
            const opposingBaseX = p.isAlly ? battle.enemyBaseX : battle.allyBaseX;
            if (Math.abs(opposingBaseX - p.x) <= jetAoEPx + 20) {
                opposingBase.hp = Math.max(0, Math.round((opposingBase.hp - p.missileDmg * 0.5) * 10) / 10);
                addFloatingText(opposingBaseX, battle.laneY - 80, `💥 -${Math.round(p.missileDmg * 0.5)}`, '#FBBF24', 0.6);
            }
            
            if (hitCount > 0) setBattleLog(`¡Jet del Operador impactó a ${hitCount} enemigo(s)!`);
        }
        
        // Verificar si completó el recorrido o el tiempo máximo (2s)
        const reachedEnd = p.dir === 1 ? p.x >= p.targetX : p.x <= p.targetX;
        const timeExpired = p.elapsedTravel >= p.totalTravelTime;
        
        if (reachedEnd || timeExpired) {
            p.done = true;
            
            // Activar arma permanente en el operador
            const shooterList = p.isAlly ? battle.allies : battle.enemies;
            const operator = shooterList.find(u => u.instanceId === p.attackerInstanceId);
            
            if (operator) {
                operator.jetActive = false;
                operator.hasWeapon = true;
                operator.attackTimer = 0; // Empezar a disparar inmediatamente
                
                addFloatingText(operator.x, operator.y - 60, '🔫 GLOCK 17 ACTIVA', '#38BDF8', 1.5);
                setBattleLog(`¡El Jet completó su pasada! ${operator.name} ahora tiene Glock 17.`);
            }
            
            // Efecto visual final
            addFloatingText(p.x, battle.laneY - 70, '✈️ ¡JET SALIENDO!', '#FDE047', 1.0);
        }
        continue; // Saltar resto de la lógica de proyectiles normales
    }

    // Lógica estándar para otros proyectiles
    const totalSpan = Math.max(20, Math.abs(p.targetX - p.startX));
    const traveled = Math.abs(p.x - p.startX);
    const progress = Math.min(1, traveled / totalSpan);
    const arcLift = Math.sin(progress * Math.PI) * 18;
    p.renderY = p.y - arcLift;
    
    const reachedTarget = p.dir === 1 ? p.x >= p.targetX : p.x <= p.targetX;
    if (!reachedTarget) continue;

    // ✅ EFECTO VISUAL: DISCO DE VENGANZA (estela dorada épica)
    if (p.isRevengeDisc) {
        ctx.save();
        ctx.globalAlpha = 0.8;
        const revengeGrad = ctx.createRadialGradient(p.x, p.renderY, 3, p.x, p.renderY, 18);
        revengeGrad.addColorStop(0, '#FEF3C7');
        revengeGrad.addColorStop(0.4, '#FBBF24');
        revengeGrad.addColorStop(0.7, '#F59E0B');
        revengeGrad.addColorStop(1, 'rgba(251, 191, 36, 0)');
        ctx.fillStyle = revengeGrad;
        ctx.beginPath();
        ctx.arc(p.x - p.dir * 10, p.renderY, 18, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }

    // ✅ EFECTO VISUAL: DISCO ENRAGE (estela de fuego roja)
    if (p.isHockeyPuck && p.isEnraged && !p.isRevengeDisc) {
        ctx.save();
        ctx.globalAlpha = 0.6;
        const fireGrad = ctx.createRadialGradient(p.x, p.renderY, 2, p.x, p.renderY, 12);
        fireGrad.addColorStop(0, '#FBBF24');
        fireGrad.addColorStop(0.5, '#EF4444');
        fireGrad.addColorStop(1, 'rgba(239, 68, 68, 0)');
        ctx.fillStyle = fireGrad;
        ctx.beginPath();
        ctx.arc(p.x - p.dir * 8, p.renderY, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
    // ✅ GRANADA CEGADORA DE CRIMSON TEMPEST
if (p.isGrenade && p.isBlinding) {
    p.done = true;
    // Aplicar ceguera a unidades aliadas cercanas
    const blindRadius = 40; // px
    for (const ally of battle.allies) {
        if (ally.hp <= 0 || ally.isStructure) continue;
        if (Math.abs(ally.x - p.x) <= blindRadius) {
            ally.blindTimer = Math.max(ally.blindTimer || 0, p.blindDuration || 2.0);
            addFloatingText(ally.x, ally.y - 40, '😵 CIEGO', '#FBBF24', 1.0);
        }
    }
    battle.blastZones.push({ x1: p.x - 20, x2: p.x + 20, y: p.y - 12, color: '#FBBF24', life: 0.5 });
    continue;
}
    
    if (p.isHeal) {
      p.done = true;
      const targetList = p.isAlly ? battle.allies : battle.enemies;
      const target = targetList.find(u => u.instanceId === p.targetInstanceId);
      if (target && target.hp > 0) {
        target.hp = Math.min(target.maxHp, Math.round((target.hp + p.healAmount) * 10) / 10);
        addFloatingText(target.x, target.y - 38, `💚 +${p.healAmount}`, '#4ADE80', 0.8);
      }
      continue;
    }
    
    p.done = true;
    const shooterList = p.isAlly ? battle.allies : battle.enemies;
    const attacker = shooterList.find((u) => u.instanceId === p.attackerInstanceId) || { faction: p.isAlly ? 'ALLY' : 'ENEMY', traits: [], antiTraits: [], antiTraitBonus: { dmgMultiplier: 1.5, defenseMultiplier: 1.25 } };
    
    if (p.hitsBase) {
      const baseObj = p.isAlly ? battle.enemyBase : battle.allyBase;
      const baseX = p.isAlly ? battle.enemyBaseX : battle.allyBaseX;
      const baseMult = attacker.baseDamageMultiplier || 1;
      baseObj.hp = Math.max(0, Math.round((baseObj.hp - p.damage * baseMult) * 10) / 10);
      addFloatingText(baseX, battle.laneY - 75, `-${p.damage * baseMult}`, '#fbbf24');
      // ✅ FIX 4: Solo contar si es Katana ALIADO
      if (attacker?.id === 'lobito_katana' && attacker?.faction === 'ALLY' && battle?.challengeTracker) {
          battle.challengeTracker.katanaBaseHits += 1;
      }
    } else {
      const opposingList = p.isAlly ? battle.enemies : battle.allies;
      let target = opposingList.find((u) => u.instanceId === p.targetInstanceId && u.hp > 0);
      if (!target) { 
          let bestDist = 32; 
          for (const candidate of opposingList) { 
              if (candidate.hp <= 0) continue; 
              const d = Math.abs(candidate.x - p.x); 
              if (d <= bestDist) { bestDist = d; target = candidate; } 
          } 
      }
      if (target) { 
          applyDamageToUnit(attacker, target, p.damage, p.isAlly ? '#38bdf8' : '#67C8F5'); 
          if (p.knockbackOnHit?.enabled) { 
              const pushed = applyKnockback(target, p.isAlly, p.knockbackOnHit.distancePx || 18); 
              if (pushed) addFloatingText(target.x, target.y - 44, '↩', '#FB7185', 0.65); 
          } 
      }
    }
  }
  battle.projectiles = battle.projectiles.filter((p) => !p.done);
}
function updateFactionUnits(units, opposingUnits, opposingBase, opposingBaseX, isAlly, dt) {
    const dir = isAlly ? 1 : -1;
   for (const unit of units) {
    if (unit.hp <= 0) continue;
    
    // ✅ NUEVO: Aplicar efectos del Chill
    if (unit.chillTimer > 0 && !unit.chillImmune) {
        unit.chillTimer -= dt;
        // Modificar velocidad y recarga temporalmente
        const originalSpeed = unit.speed;
        const originalReload = unit.reload;
        unit.speed = (unit.baseSpeed || unit.speed) * (unit.chillSpeedMult || 0.6);
        unit.reload = (unit.baseReload || unit.reload) * (unit.chillReloadMult || 1.4);
        
        // Restaurar valores originales cuando expire el Chill
        if (unit.chillTimer <= 0) {
            unit.speed = unit.baseSpeed || originalSpeed;
            unit.reload = unit.baseReload || originalReload;
            unit.chillTimer = 0;
        }
    } else if (!unit.baseSpeed) {
        // Guardar valores base la primera vez
        unit.baseSpeed = unit.speed;
        unit.baseReload = unit.reload;
    }

     // --- CRIMSON TEMPEST (Boss Semanal) ---
if (unit.id === 'crimson_tempest' && !unit.isStructure) {
    const kit = unit.crimsonTempestKit || {};
    
    // Inicializar estados
    if (typeof unit.shotsFired === 'undefined') unit.shotsFired = 0;
    if (typeof unit.grenadeTimer === 'undefined') unit.grenadeTimer = 0;
    if (typeof unit.warCryActive === 'undefined') unit.warCryActive = false;
    if (typeof unit.explosiveShotsRemaining === 'undefined') unit.explosiveShotsRemaining = 0;
    if (typeof unit.isCharging === 'undefined') unit.isCharging = false;
    if (typeof unit.chargeWindUpTimer === 'undefined') unit.chargeWindUpTimer = 0;
    if (typeof unit.hasEnteredPhase2 === 'undefined') unit.hasEnteredPhase2 = false;
    
    // Determinar umbral de fase 2 según si es versión semanal o base
    const phase2Threshold = battle.isWeeklyBoss ? 3500 : kit.criticalHpThreshold;
    
    // === FASE 2: CARGA FINAL (HP <= umbral) ===
    if (unit.hp <= phase2Threshold && !unit.hasEnteredPhase2) {
        unit.hasEnteredPhase2 = true;
        unit.isCharging = false;
        unit.chargeWindUpTimer = 3.0; // 3 segundos de animación (quitarse casco, guardar arma, sacar placa)
        addFloatingText(unit.x, unit.y - 70, '⚠️ ¡FASE CRÍTICA!', '#EF4444', 2.0);
        setBattleLog('¡Crimson Tempest se prepara para la carga final! ¡Detenlo antes de que llegue a tu base!');
        battle.blastZones.push({ x1: unit.x - 30, x2: unit.x + 30, y: unit.y - 12, color: '#DC2626', life: 1.5 });
    }
    
    if (unit.hasEnteredPhase2) {
        // Animación de preparación (3 segundos quieto)
        if (unit.chargeWindUpTimer > 0) {
            unit.chargeWindUpTimer -= dt;
            if (Math.floor(unit.chargeWindUpTimer * 10) % 5 === 0) {
                addFloatingText(unit.x, unit.y - 50, '🪖 Preparando...', '#FBBF24', 0.3);
            }
            continue;
        }
        
        // Iniciar carga
        if (!unit.isCharging) {
            unit.isCharging = true;
            unit.speed = kit.chargeSpeed || 8;
            addFloatingText(unit.x, unit.y - 60, '💨 ¡CARGA!', '#EF4444', 1.5);
        }
        
        // Movimiento de carga con wind-up de 0.3s
        unit.chargeWindUpTimer -= dt;
        if (unit.chargeWindUpTimer <= 0) {
            unit.x += dir * unit.speed * SPEED_TO_PX * dt;
            
            // Empujar unidades aliadas en el camino
            for (const ally of battle.allies) {
                if (ally.hp <= 0 || ally.isStructure) continue;
                if (Math.abs(ally.x - unit.x) <= 20) {
                    ally.x += dir * (kit.chargeKnockback || 12) * STUD_TO_PX;
                    applyDamageToUnit(unit, ally, kit.chargeDamage || 80, '#DC2626', ' CARGA');
                }
            }
            
            // Resetear wind-up
            unit.chargeWindUpTimer = kit.chargeWindUp || 0.3;
        }
        
        // Verificar si llegó a la base aliada
        const distToAllyBase = unit.x - battle.allyBaseX;
        if (distToAllyBase <= 30) {
            // Explosión masiva en la base
            battle.allyBase.hp = Math.max(0, battle.allyBase.hp - (kit.baseExplosionDamage || 6000));
            addFloatingText(battle.allyBaseX, battle.laneY - 80, `💥 -${kit.baseExplosionDamage || 6000}`, '#EF4444', 2.0);
            setBattleLog('¡Crimson Tempest alcanzó tu base y explotó!');
            battle.blastZones.push({ x1: battle.allyBaseX - 40, x2: battle.allyBaseX + 40, y: battle.laneY - 12, color: '#EF4444', life: 1.0 });
            unit.hp = 0;
            continue;
        }
        
        // Si muere durante la carga, explosión de 300 en área 20x20
        if (unit.hp <= 0) {
            const expRadius = (kit.deathExplosionRadius || 20) * STUD_TO_PX;
            for (const ally of battle.allies) {
                if (ally.hp <= 0 || ally.isStructure) continue;
                if (Math.abs(ally.x - unit.x) <= expRadius) {
                    applyDamageToUnit(unit, ally, kit.deathExplosionDamage || 300, '#DC2626', ' EXPLOSIÓN');
                }
            }
            battle.blastZones.push({ x1: unit.x - expRadius, x2: unit.x + expRadius, y: unit.y - 12, color: '#DC2626', life: 0.8 });
            addFloatingText(unit.x, unit.y - 60, '💥 ¡BOOM!', '#EF4444', 2.0);
            continue;
        }
    }
    
    // === FASE 1: DISPAROS Y HABILIDADES ===
    const rangePx = unit.range * RANGE_TO_PX;
    let target = null;
    let closestDist = Infinity;
    for (const foe of opposingUnits) {
        if (foe.hp <= 0 || foe.isStructure) continue;
        const dist = Math.abs(foe.x - unit.x);
        if (dist <= rangePx && dist < closestDist) {
            closestDist = dist;
            target = foe;
        }
    }
    
    const distToBase = isAlly ? opposingBaseX - unit.x : unit.x - opposingBaseX;
    const canHitBase = !target && distToBase <= rangePx;
    
    if (target || canHitBase) {
        unit.attackTimer -= dt;
        if (unit.attackTimer <= 0) {
            unit.attackTimer = unit.reload;
            unit.shotsFired += 1;
            
            // Disparo normal o explosivo
            const isExplosive = unit.warCryActive && unit.explosiveShotsRemaining > 0;
            const rawDmg = unit.atk;
            
            if (target) {
                applyDamageToUnit(unit, target, rawDmg, isExplosive ? '#FBBF24' : '#DC2626', isExplosive ? ' EXPLOSIVO' : '');
                
                // Explosión en área pequeña si es disparo de grito de guerra
                if (isExplosive) {
                    unit.explosiveShotsRemaining -= 1;
                    const expRadius = (kit.warCryExplosionRadius || 2) * STUD_TO_PX;
                    for (const foe of opposingUnits) {
                        if (foe.hp <= 0 || foe.instanceId === target.instanceId) continue;
                        if (Math.abs(foe.x - target.x) <= expRadius) {
                            applyDamageToUnit(unit, foe, kit.warCryExplosionDamage || 15, '#FBBF24', ' AoE');
                        }
                    }
                    battle.blastZones.push({ x1: target.x - expRadius, x2: target.x + expRadius, y: target.y - 12, color: '#FBBF24', life: 0.3 });
                }
            } else if (canHitBase) {
                const baseMult = unit.baseDamageMultiplier || 1;
                opposingBase.hp = Math.max(0, Math.round((opposingBase.hp - rawDmg * baseMult) * 10) / 10);
                addFloatingText(opposingBaseX, battle.laneY - 75, `-${rawDmg * baseMult}`, '#DC2626');
            }
            
            // Lanzar granadas cegadoras cada 30 disparos
            if (unit.shotsFired % kit.grenadeInterval === 0 && !unit.warCryActive) {
                unit.grenadeTimer = 0.5; // Delay antes de lanzar
                addFloatingText(unit.x, unit.y - 60, '💣 ¡Granadas!', '#FBBF24', 1.0);
            }
            
            // Grito de guerra después de 60 disparos (30 + 30)
            if (unit.shotsFired % kit.warCryInterval === 0 && unit.shotsFired > 0) {
                unit.warCryActive = true;
                unit.explosiveShotsRemaining = kit.warCryExplosiveShots || 30;
                addFloatingText(unit.x, unit.y - 70, '📢 ¡GRITO DE GUERRA!', '#EF4444', 1.5);
                setBattleLog('¡Crimson Tempest lanza un grito de guerra! Sus próximos 30 disparos son explosivos.');
                battle.blastZones.push({ x1: unit.x - 40, x2: unit.x + 40, y: unit.y - 12, color: '#EF4444', life: 0.8 });
            }
        }
    } else {
        // Movimiento normal en fase 1
        unit.x += dir * unit.speed * SPEED_TO_PX * dt;
    }
    
    // Lanzar granadas cegadoras (después del delay)
    if (unit.grenadeTimer > 0) {
        unit.grenadeTimer -= dt;
        if (unit.grenadeTimer <= 0) {
            for (let i = 0; i < kit.grenadeCount; i++) {
                const grenadeX = unit.x + (Math.random() - 0.5) * 60;
                battle.projectiles.push({
                    x: grenadeX,
                    y: unit.y - 20,
                    startX: grenadeX,
                    targetX: grenadeX,
                    dir: 0,
                    speedPx: 0,
                    radius: 8,
                    color: '#FBBF24',
                    damage: 0,
                    isHeal: false,
                    hitsBase: false,
                    isGrenade: true,
                    isBlinding: true,
                    blindDuration: kit.grenadeBlindDuration || 2.0,
                    attackerInstanceId: unit.instanceId,
                    isAlly: !isAlly
                });
            }
        }
    }
    
    continue;
}
     
// --- TURBOFURY WOLF (La Pesadilla Giratoria) ---
if (unit.id === 'turbofury_wolf' && !unit.isStructure) {
    const kit = unit.turbofuryKit || {};
    const hpRatio = unit.hp / unit.maxHp;

    // Inicializar estados
    if (typeof unit.baseSpeed === 'undefined') unit.baseSpeed = unit.speed;
    if (typeof unit.currentFuryColor === 'undefined') unit.currentFuryColor = '#FDFDFD';

    // FASE 1: Escalado de Furia (Blanco -> Naranja, más rápido al perder HP)
    if (!unit.hasEnraged && hpRatio > (kit.enrageHpRatio ?? 0.2)) {
        unit.speed = unit.baseSpeed + ((1 - hpRatio) * 4);
        unit.currentFuryColor = hpRatio < 0.5 ? '#F97316' : '#FDFDFD';
    }

    // FASE 2: INFERNO SPIN (al 20% HP)
    if (hpRatio <= (kit.enrageHpRatio ?? 0.2) && !unit.hasEnraged) {
        unit.hasEnraged = true;
        unit.speed = kit.enrageSpeed ?? 12;
        unit.reload = kit.enrageReload ?? 0.25;
        unit.armor = 0; // Se sobrecalienta y pierde su armadura
        unit.currentFuryColor = '#DC2626';
        addFloatingText(unit.x, unit.y - 70, '🔥 ¡INFERNO SPIN! 🔥', '#EF4444', 1.8);
        setBattleLog('¡Turbofury Wolf ha entrado en Modo Inferno! ¡Quema todo a su paso, pero también se consume a sí mismo!');
        battle.blastZones.push({ x1: unit.x - 40, x2: unit.x + 40, y: unit.y - 12, color: '#EF4444', life: 0.8 });
        // ✅ AUDIO: grito de Xylort en loop con pitch bajo
        if (audioEnabled) {
            const screamMeme = new Audio('units-sfx/turbofury_wolf_rage.mp3');
            screamMeme.loop = true;
            screamMeme.playbackRate = 0.7;
            screamMeme.volume = 0.7;
            screamMeme.play().catch(() => {});
            unit.infernoAudio = screamMeme;
        }
    }

    // === BÚSQUEDA DE OBJETIVO ===
    const rangePx = unit.range * RANGE_TO_PX;
    let target = null;
    let closestDist = Infinity;
    for (const foe of opposingUnits) {
        if (foe.hp <= 0 || foe.isStructure) continue;
        const dist = Math.abs(foe.x - unit.x);
        if (dist <= rangePx + 20 && dist < closestDist) {
            closestDist = dist;
            target = foe;
        }
    }
    const distToBase = isAlly ? opposingBaseX - unit.x : unit.x - opposingBaseX;
    const canHitBase = !target && distToBase <= rangePx + 20;

    // === ATAQUE ===
    if (target || canHitBase) {
        unit.attackTimer -= dt;
        if (unit.attackTimer <= 0) {
            unit.attackTimer = unit.reload;

            if (unit.hasEnraged) {
                // 🔥 INFERNO: giro AoE + auto-quemadura por golpe
                const burnDmg = kit.selfBurnPerHit ?? 25;
                unit.hp = Math.max(1, unit.hp - burnDmg); // Nunca se suicida: muere a 1 HP y el jugador remata
                addFloatingText(unit.x, unit.y - 50, `🔥 -${burnDmg}`, '#EF4444', 0.6);

                const aoePx = (kit.spinAoERadiusStuds ?? 3) * STUD_TO_PX;
                const spinDmg = Math.round(unit.atk * (kit.spinAoEDamageMultiplier ?? 1.5));
                let hitCount = 0;
                for (const foe of opposingUnits) {
                    if (foe.hp <= 0 || foe.isStructure) continue;
                    if (Math.abs(foe.x - unit.x) <= aoePx) {
                        applyDamageToUnit(unit, foe, spinDmg, '#FBBF24', ' INFERNO');
                        hitCount++;
                    }
                }
                if (distToBase <= aoePx + 20) {
                    const baseDmg = Math.round(unit.atk * 0.5);
                    opposingBase.hp = Math.max(0, Math.round((opposingBase.hp - baseDmg) * 10) / 10);
                    addFloatingText(opposingBaseX, battle.laneY - 75, `🔥 -${baseDmg}`, '#FBBF24', 0.8);
                }
                if (hitCount > 0) {
                    battle.blastZones.push({ x1: unit.x - aoePx, x2: unit.x + aoePx, y: unit.y - 12, color: '#F97316', life: 0.3 });
                }
            } else {
                // ⚔️ FASE NORMAL: golpe melee directo (¡AHORA SÍ APLICA DAÑO!)
                if (target) {
                    applyDamageToUnit(unit, target, unit.atk, '#F97316', ' TURBO');
                } else if (canHitBase) {
                    const baseMult = unit.baseDamageMultiplier || 1;
                    opposingBase.hp = Math.max(0, Math.round((opposingBase.hp - unit.atk * baseMult) * 10) / 10);
                    addFloatingText(opposingBaseX, battle.laneY - 75, `-${unit.atk}`, '#fbbf24');
                }
            }
        }
    } else {
        // Sin objetivo: avanza hacia la base
        unit.x += dir * unit.speed * SPEED_TO_PX * dt;
    }

    // ✅ Detener el audio del grito al morir
    if (unit.hp <= 0 && unit.infernoAudio) {
        unit.infernoAudio.pause();
        unit.infernoAudio.currentTime = 0;
    }

    continue;
}
     
// --- TRINEO DE WINTERFLUFFIES (Liberación Inmediata) ---
if (unit.id === 'trineo_wintefluffies' && !unit.isStructure) {
    const contents = unit.trineoContents || {};
    
    // Si ya liberó, simplemente continuar (para que el filtro lo elimine en el siguiente frame)
    if (unit.hasReleased) continue;
    
    // ✅ SI LLEGÓ A 1 HP O MENOS: LIBERAR INMEDIATAMENTE
    if (unit.hp <= 1) {
        unit.hasReleased = true;
        unit.hp = 0; // Marcar como muerto
        
        // Spawnear empujadores (2 unidades melee)
        const empujadoresCfg = contents.empujadores;
        if (empujadoresCfg) {
            for (let i = 0; i < empujadoresCfg.count; i++) {
                const offsetX = (i - (empujadoresCfg.count - 1) / 2) * 24;
                const spawnX = Math.max(battle.allyBaseX + 20, Math.min(battle.enemyBaseX - 20, unit.x + offsetX));
                const empDef = unitDB.enemies[empujadoresCfg.unitId] || FALLBACK_UNITS.enemies[empujadoresCfg.unitId];
                if (empDef) {
                    const empStats = { ...empDef.stats };
                    const empInstance = createUnitInstance(empDef, empStats, 'ENEMY', spawnX, 1);
                    battle.enemies.push(empInstance);
                    addFloatingText(spawnX, battle.laneY - 50, '🏃 ¡Empujador liberado!', '#E0F2FE', 0.8);
                }
            }
        }
        
        // Spawnear juguetones (4 unidades ranged con Chill)
        const juguetonesCfg = contents.juguetones;
        if (juguetonesCfg) {
            for (let i = 0; i < juguetonesCfg.count; i++) {
                const offsetX = (i - (juguetonesCfg.count - 1) / 2) * 18;
                const spawnX = Math.max(battle.allyBaseX + 20, Math.min(battle.enemyBaseX - 20, unit.x + offsetX));
                const jugDef = unitDB.enemies[juguetonesCfg.unitId] || FALLBACK_UNITS.enemies[juguetonesCfg.unitId];
                if (jugDef) {
                    const jugStats = { ...jugDef.stats };
                    const jugInstance = createUnitInstance(jugDef, jugStats, 'ENEMY', spawnX, 1);
                    battle.enemies.push(jugInstance);
                    addFloatingText(spawnX, battle.laneY - 40, '❄️ ¡Juguetón liberado!', '#BAE6FD', 0.8);
                }
            }
        }
        
        // ✅ MENSAJES MEJORADOS PARA LA LIBERACIÓN
        setBattleLog('¡El Trineo de Wintefluffies se rompió y sus pequeñines salieron disparados!');
        addFloatingText(unit.x, unit.y - 60, '🐾 ¡PEQUEÑINES LIBERADOS!', '#FBBF24', 1.5);
        
        continue;
    }
    
    // Movimiento normal hacia la base aliada (solo si HP > 1)
    const distToBase = isAlly ? opposingBaseX - unit.x : unit.x - opposingBaseX;
    if (distToBase > 20) {
        unit.x += dir * unit.speed * SPEED_TO_PX * dt;
    }
    
    continue;
}
      
        // --- LOBITO MARATONERO (Ignora enemigos, solo ataca base) ---
        if (unit.id === 'lobito_maratonero' && !unit.isStructure) {
            const distToBase = isAlly ? opposingBaseX - unit.x : unit.x - opposingBaseX;
            if (distToBase > unit.range * RANGE_TO_PX) {
                unit.x += dir * unit.speed * SPEED_TO_PX * dt;
                if (Math.floor(battle.elapsed * 10) % 5 === 0) {
                     addFloatingText(unit.x, unit.y - 30, '💨', '#F97316', 0.2);
                }
            } else {
                unit.attackTimer -= dt;
                if (unit.attackTimer <= 0) {
                    const baseMult = unit.baseDamageMultiplier || 1;
                    opposingBase.hp = Math.max(0, Math.round((opposingBase.hp - unit.atk * baseMult) * 10) / 10);
                    addFloatingText(opposingBaseX, battle.laneY - 60, `🐾 -${unit.atk}`, '#F97316', 0.5);
                    unit.attackTimer = unit.reload;
                }
            }
            continue;
        }

// --- CACHORRO JUGADOR DE HOCKEY (Venganza Acumulativa + Enrage) ---
if (unit.id === 'cachorro_jugador_hockey' && !unit.isStructure) {
    const kit = unit.hockeyKit || {};
    
    // Inicializar estados
    if (typeof unit.isEnraged === 'undefined') unit.isEnraged = false;
    if (typeof unit.revengeDiscsFired === 'undefined') unit.revengeDiscsFired = 0;
    if (typeof unit.lastKnownDeadSiblings === 'undefined') unit.lastKnownDeadSiblings = 0;
    if (typeof unit.originalReload === 'undefined') unit.originalReload = unit.reload;
    if (typeof unit.originalSpeed === 'undefined') unit.originalSpeed = unit.speed;
    if (typeof unit.revengeQueue === 'undefined') unit.revengeQueue = 0;
    
    // ✅ DETECTAR NUEVOS HERMANOS MUERTOS (acumulativo)
    const deadSiblings = battle.enemies.filter(e => 
        e.id === 'cachorro_jugador_hockey' && 
        e.hp <= 0 && 
        e.instanceId !== unit.instanceId
    ).length;
    
    const newDeaths = deadSiblings - unit.lastKnownDeadSiblings;
    
    if (newDeaths > 0) {
        unit.lastKnownDeadSiblings = deadSiblings;
        unit.revengeQueue += newDeaths;
        
        // Activar enrage si no lo estaba
        if (!unit.isEnraged) {
            unit.isEnraged = true;
            unit.reload = unit.originalReload * (kit.enrageReloadMultiplier || 0.6);
            unit.speed = unit.originalSpeed + (kit.enrageSpeedBonus || 3);
            
            // ✅ REPRODUCIR AUDIO DE ENRAGE
            if (audioEnabled && typeof HOCKEY_ENRAGE_SFX !== 'undefined') {
                const enrageSfx = new Audio(HOCKEY_ENRAGE_SFX);
                enrageSfx.volume = 0.6;
                enrageSfx.play().catch(() => {});
            }
            
            addFloatingText(unit.x, unit.y - 75, '🔥 ¡ENRAGE!', '#EF4444', 1.5);
            setBattleLog(`¡${unit.name} entra en enrage permanente!`);
        }
        
        addFloatingText(unit.x, unit.y - 60, `🏒 ¡${newDeaths} hermano(s) caído(s)!`, '#FBBF24', 1.2);
    }
    
    // ✅ LANZAR DISCOS DE VENGANZA EN COLA (1 por frame hasta vaciar la cola)
    if (unit.revengeQueue > 0) {
        let target = null;
        let closestDist = Infinity;
        for (const foe of opposingUnits) {
            if (foe.hp <= 0 || foe.isStructure) continue;
            const dist = Math.abs(foe.x - unit.x);
            if (dist < closestDist) {
                closestDist = dist;
                target = foe;
            }
        }
        
        const targetX = target ? target.x : opposingBaseX;
        const revengeDmg = unit.atk * (kit.revengeDiscDamageMultiplier || 2.0);
        
        battle.projectiles.push({
            x: unit.x + dir * 14,
            y: unit.y - 16,
            startX: unit.x + dir * 14,
            targetX: targetX,
            dir: dir,
            speedPx: kit.revengeDiscSpeed || 800,
            radius: 8,
            color: kit.revengeDiscColor || '#FBBF24',
            damage: revengeDmg,
            isAlly: !isAlly,
            attackerInstanceId: unit.instanceId,
            targetInstanceId: target ? target.instanceId : null,
            hitsBase: !target,
            isRevengeDisc: true,
            knockbackOnHit: { enabled: true, distancePx: 24 }
        });
        
        unit.revengeQueue--;
        unit.revengeDiscsFired++;
        
        if (unit.revengeQueue === 0) {
            setBattleLog(`¡${unit.name} disparó ${unit.revengeDiscsFired} disco(s) de venganza en total!`);
        }
        
        continue; // Saltar ataque normal este frame
    }
    
    // ✅ MOVIMIENTO (patinaje constante)
    const distToBase = isAlly ? opposingBaseX - unit.x : unit.x - opposingBaseX;
    if (distToBase > 30) {
        unit.x += dir * unit.speed * SPEED_TO_PX * dt;
    }
    
    // ✅ ATAQUE NORMAL (solo si no está lanzando venganza)
    unit.attackTimer = (unit.attackTimer || unit.reload) - dt;
    
    if (unit.attackTimer <= 0) {
        // Rango NORMAL (15 studs), NO infinito
        const rangePx = (kit.normalRange || 15) * RANGE_TO_PX;
        
        let target = null;
        let closestDist = Infinity;
        for (const foe of opposingUnits) {
            if (foe.hp <= 0 || foe.isStructure) continue;
            const dist = Math.abs(foe.x - unit.x);
            if (dist <= rangePx && dist < closestDist) {
                closestDist = dist;
                target = foe;
            }
        }
        
        if (!target) {
            const distToBasePx = Math.abs(opposingBaseX - unit.x);
            if (distToBasePx <= rangePx) {
                target = { x: opposingBaseX, y: battle.laneY, instanceId: 'base' };
            }
        }
        
        if (target) {
            const projSpeed = kit.normalProjectileSpeed || 400;
            const projDamage = unit.isEnraged 
                ? unit.atk * (kit.enrageDamageMultiplier || 1.5) 
                : unit.atk;
            const projColor = unit.isEnraged 
                ? (kit.enrageProjectileColor || '#EF4444') 
                : (kit.normalProjectileColor || '#1E293B');
            
            battle.projectiles.push({
                x: unit.x + dir * 14,
                y: unit.y - 16,
                startX: unit.x + dir * 14,
                targetX: target.x,
                dir: dir,
                speedPx: projSpeed,
                radius: unit.isEnraged ? 7 : 6,
                color: projColor,
                damage: projDamage,
                isAlly: !isAlly,
                attackerInstanceId: unit.instanceId,
                targetInstanceId: target.instanceId === 'base' ? null : target.instanceId,
                hitsBase: target.instanceId === 'base',
                isHockeyPuck: true,
                isEnraged: unit.isEnraged,
                knockbackOnHit: unit.isEnraged ? { enabled: true, distancePx: 18 } : null
            });
            
            unit.attackTimer = unit.reload;
            
            if (unit.isEnraged) {
                addFloatingText(unit.x, unit.y - 40, '🏒 ¡DISCO EN FUEGO!', '#EF4444', 0.5);
            }
        }
    }
    
    continue;
}

        // --- LOBITO ESPADACHÍN DUAL (Enemigo con Combo de 3 Fases) ---
        if (unit.id === 'lobito_espadachin_dual' && !unit.isStructure) {
            if (typeof unit.comboPhase === 'undefined') unit.comboPhase = 0;
            if (typeof unit.comboStepInPhase === 'undefined') unit.comboStepInPhase = 0;
            if (typeof unit.comboTargetId === 'undefined') unit.comboTargetId = null;
            if (typeof unit.isComboLocked === 'undefined') unit.isComboLocked = false;
            
            const atk = unit.atk || 20;
            
            // 🔒 Si está en medio de un combo, NO se mueve ni busca nuevo target
            if (unit.isComboLocked) {
                unit.attackTimer -= dt;
                
                if (unit.attackTimer <= 0) {
                    // Buscar target actual (puede haber muerto)
                    let target = unit.comboTargetId 
                        ? opposingUnits.find(u => u.instanceId === unit.comboTargetId && u.hp > 0)
                        : null;
                    
                    // Si el target murió, buscar uno nuevo cercano
                    if (!target) {
                        let closestDist = Infinity;
                        for (const foe of opposingUnits) {
                            if (foe.hp <= 0 || foe.isStructure) continue;
                            const dist = Math.abs(foe.x - unit.x);
                            if (dist <= unit.range * RANGE_TO_PX && dist < closestDist) {
                                closestDist = dist;
                                target = foe;
                            }
                        }
                        unit.comboTargetId = target?.instanceId || null;
                    }
                    
                    // Ejecutar fase del combo
                    if (unit.comboPhase === 0) {
                        // FASE 0: Corte Derecho
                        if (target) {
                            applyDamageToUnit(unit, target, atk, '#EC4899', ' ⚔️ Der.');
                            addFloatingText(unit.x + dir * 14, unit.y - 30, '🗡️', '#EC4899', 0.5);
                        } else {
                            addFloatingText(unit.x, unit.y - 30, '💨 Fallo', '#9CA3AF', 0.4);
                        }
                        unit.comboPhase = 1;
                        unit.attackTimer = 0.35; // Pausa entre cortes
                        
                    } else if (unit.comboPhase === 1) {
                        // FASE 1: Corte Izquierdo
                        if (target) {
                            applyDamageToUnit(unit, target, atk, '#F472B6', ' ⚔️ Izq.');
                            addFloatingText(unit.x - dir * 14, unit.y - 30, '🗡️', '#F472B6', 0.5);
                        }
                        unit.comboPhase = 2;
                        unit.comboStepInPhase = 0;
                        unit.attackTimer = 0.2; // Giros más rápidos
                        
                    } else if (unit.comboPhase === 2) {
                        // FASE 2: Giro de 4 ticks (AoE)
                        const dmgPerTick = atk / 4;
                        const aoeRadiusPx = 28;
                        
                        for (const foe of opposingUnits) {
                            if (foe.hp <= 0 || foe.isStructure) continue;
                            if (Math.abs(foe.x - unit.x) <= aoeRadiusPx) {
                                applyDamageToUnit(unit, foe, dmgPerTick, '#F472B6', ' 🌪️');
                            }
                        }
                        
                        // También daña a la base si está cerca
                        const distToBase = isAlly ? opposingBaseX - unit.x : unit.x - opposingBaseX;
                        if (distToBase <= aoeRadiusPx) {
                            const baseDmg = Math.max(1, Math.round(dmgPerTick * 10) / 10);
                            opposingBase.hp = Math.max(0, Math.round((opposingBase.hp - baseDmg) * 10) / 10);
                            addFloatingText(opposingBaseX, battle.laneY - 75, `-${baseDmg} 🌪️`, '#fbbf24');
                        }
                        
                        unit.comboStepInPhase++;
                        addFloatingText(unit.x, unit.y - 40, `🌪️ ${unit.comboStepInPhase}/4`, '#EC4899', 0.3);
                        
                        if (unit.comboStepInPhase >= 4) {
                            // Combo terminado
                            unit.comboPhase = 0;
                            unit.comboStepInPhase = 0;
                            unit.isComboLocked = false;
                            unit.comboTargetId = null;
                            unit.attackTimer = unit.reload; // Respeta el reload real (0.75s)
                            addFloatingText(unit.x, unit.y - 50, '💤 Recarga', '#9CA3AF', 0.6);
                        } else {
                            unit.attackTimer = 0.2; // Siguiente tick del giro
                        }
                    }
                }
                continue; // Saltar lógica general mientras está en combo
            }
            
            // 🔓 FUERA DEL COMBO: Buscar target y decidir si empezar combo o moverse
            let target = null;
            let closestDist = Infinity;
            const rangePx = unit.range * RANGE_TO_PX;
            
            for (const foe of opposingUnits) {
                if (foe.hp <= 0 || foe.isStructure) continue;
                const dist = Math.abs(foe.x - unit.x);
                if (dist <= rangePx && dist < closestDist) {
                    closestDist = dist;
                    target = foe;
                }
            }
            
            // Verificar si puede atacar la base
            const distToBase = isAlly ? opposingBaseX - unit.x : unit.x - opposingBaseX;
            const canHitBase = !target && distToBase <= rangePx;
            
            if (target || canHitBase) {
                // EN RANGO: Iniciar combo
                unit.attackTimer -= dt;
                if (unit.attackTimer <= 0) {
                    unit.isComboLocked = true;
                    unit.comboPhase = 0;
                    unit.comboStepInPhase = 0;
                    unit.comboTargetId = target?.instanceId || null;
                    unit.attackTimer = 0; // Ejecutar primer golpe inmediatamente
                    
                    addFloatingText(unit.x, unit.y - 55, '⚔️ ¡COMBO!', '#EC4899', 0.8);
                }
            } else {
                // FUERA DE RANGO: Moverse hacia el objetivo
                unit.x += dir * unit.speed * SPEED_TO_PX * dt;
            }
            continue;
        }

        // --- STEELFANG (Jefe con Invocación por Combo) ---
        if (unit.id === 'steelfang' && !unit.isStructure) {
            const kit = unit.steelfangKit || {};
            if (typeof unit.comboCount === 'undefined') unit.comboCount = 0;
            if (typeof unit.isResting === 'undefined') unit.isResting = false;
            if (typeof unit.restTimer === 'undefined') unit.restTimer = 0;
            if (typeof unit.hasEnraged === 'undefined') unit.hasEnraged = false;
            
            const isEnraged = (unit.hp / unit.maxHp) <= kit.enrageHpThresholdRatio;
            if (isEnraged && !unit.hasEnraged) {
                unit.hasEnraged = true;
                addFloatingText(unit.x, unit.y - 80, '😡 ¡ENOJADO!', '#EF4444', 2.0);
                if (kit.enrageSummons) {
                    kit.enrageSummons.forEach(summon => {
                        for (let i = 0; i < summon.count; i++) {
                            spawnEnemy(summon.unitId, { bypassFieldLimit: true });
                        }
                    });
                }
            }
            
            if (unit.isResting) {
                unit.restTimer -= dt;
                if (unit.restTimer <= 0) {
                    unit.isResting = false;
                    unit.attackTimer = 0; // Para que ataque inmediatamente al despertar
                    addFloatingText(unit.x, unit.y - 60, '⚔️ ¡A luchar!', '#64748B', 1.0);
                }
                continue;
            }
            
            // Respetar attackTimer antes de ejecutar combo
            unit.attackTimer -= dt;
            if (unit.attackTimer <= 0) {
                executeSteelfangComboStep(unit, opposingUnits, opposingBase, opposingBaseX, isAlly);
                unit.attackTimer = unit.reload; 
            }
            
            // Chequeo de invocación cada 2 combos completos
            if (unit.completedCombos >= kit.summonComboThreshold) {
                unit.completedCombos = 0;
                unit.isResting = true;
                unit.restTimer = isEnraged ? (kit.enrageRestSeconds ?? 2.0) : (kit.restSeconds ?? 5.0);
                addFloatingText(unit.x, unit.y - 70, '🔊 ¡REFUERZOS!', '#FACC15', 1.5);
                spawnEnemy(kit.guaranteedSummon.unitId, { bypassFieldLimit: true });
                const randomOption = Math.random() < 0.5 ? kit.summonPool[0] : kit.summonPool[1];
                for (let i = 0; i < randomOption.count; i++) {
                    spawnEnemy(randomOption.unitId, { bypassFieldLimit: true });
                }
            }
            continue;
        }

        // --- LOBITO SNOWTROOPER (Magazine + Chill) ---
        if (unit.id === 'lobito_snowtrooper' && !unit.isStructure) {
            const mag = unit.magazine || { capacity: 60, reloadSeconds: 3.0 };
            
            // Inicializar estados si no existen
            if (typeof unit.currentShots === 'undefined') unit.currentShots = mag.capacity;
            if (typeof unit.isReloading === 'undefined') unit.isReloading = false;
            if (typeof unit.reloadTimer === 'undefined') unit.reloadTimer = 0;

            // Fase de Recarga
            if (unit.isReloading) {
                unit.reloadTimer -= dt;
                if (unit.reloadTimer <= 0) {
                    unit.isReloading = false; 
                    unit.currentShots = mag.capacity;
                    addFloatingText(unit.x, unit.y - 50, '✅ ¡MAG LLENO!', '#A5D6FF', 1.0);
                }
                continue;
            }

            // Buscar objetivo normal (Unidades)
            let target = null; 
            let closestDist = Infinity;
            const rangePx = unit.range * RANGE_TO_PX;
            
            for (const foe of opposingUnits) {
                if (foe.hp <= 0 || foe.isStructure) continue;
                const dist = isAlly ? foe.x - unit.x : unit.x - foe.x;
                if (dist >= -12 && dist <= rangePx && dist < closestDist) { 
                    closestDist = dist; 
                    target = foe; 
                }
            }

            // Verificar si puede atacar la BASE cuando no hay unidades
            const distToBase = isAlly ? opposingBaseX - unit.x : unit.x - opposingBaseX;
            const canHitBase = !target && distToBase <= rangePx;

            if (target || canHitBase) {
                unit.attackTimer -= dt;
                if (unit.attackTimer <= 0) {
                    
                    // Si ataca a la BASE
                    if (!target && canHitBase) {
                        const baseMult = unit.baseDamageMultiplier || 1;
                        opposingBase.hp = Math.max(0, Math.round((opposingBase.hp - unit.atk * baseMult) * 10) / 10);
                        addFloatingText(opposingBaseX, battle.laneY - 75, `-${unit.atk}`, '#fbbf24');
                        
                        // Aplicar CHILL a la base (opcional, visualmente curioso)
                        if (unit.chillOnHit?.enabled) {
                            addFloatingText(opposingBaseX, battle.laneY - 90, '❄️ CHILL', '#A5D6FF', 0.6);
                        }
                    } 
                    // Si ataca a UNIDADES
                    else {
                        launchProjectile(unit, target, opposingBaseX, isAlly);
                        
                        if (unit.chillOnHit?.enabled) {
                            target.chillTimer = Math.max(target.chillTimer || 0, unit.chillOnHit.durationSeconds);
                            target.chillSpeedMult = unit.chillOnHit.speedMultiplier || 0.6;
                            target.chillReloadMult = unit.chillOnHit.reloadMultiplier || 1.4;
                            addFloatingText(target.x, target.y - 44, '❄️ CHILL', '#A5D6FF', 0.6);
                        }
                    }
                    
                    unit.currentShots--; 
                    unit.attackTimer = unit.reload;
                    
                    if (unit.currentShots <= 0) {
                        unit.isReloading = true; 
                        unit.reloadTimer = mag.reloadSeconds;
                        addFloatingText(unit.x, unit.y - 50, '🔫 RECARGANDO...', '#EF4444', 1.0);
                    }
                }
            } else { 
                // Solo se mueve si NO hay unidades Y la base está fuera de rango
                unit.x += dir * unit.speed * SPEED_TO_PX * dt; 
            }
            continue;
        }

        // --- LOBITO HERBOOST ---
        if (unit.id === 'lobito_herboost' && unit.burstHealSkill && !unit.isStructure) {
          const skill = unit.burstHealSkill;
          if (typeof unit.healTicksUsed === 'undefined') unit.healTicksUsed = 0;
          if (typeof unit.faintTimer === 'undefined') unit.faintTimer = 0;
          if (typeof unit.lastTickTime === 'undefined') unit.lastTickTime = battle.elapsed;
          if (unit.faintTimer > 0) {
            unit.faintTimer -= dt;
            if (Math.random() < 0.05) addFloatingText(unit.x, unit.y - 44, '💤 Recargando...', '#84CC16', 0.3);
            if (unit.faintTimer <= 0) { unit.faintTimer = 0; unit.healTicksUsed = 0; unit.lastTickTime = battle.elapsed; addFloatingText(unit.x, unit.y - 50, '✅ ¡Despierto!', '#84CC16', 1.0); }
            continue;
          }
          const targetsToHeal = unit.faction === 'ALLY' ? battle.allies : battle.enemies;
          const alliesInRange = targetsToHeal.filter(ally => ally.hp > 0 && !ally.isStructure && Math.abs(ally.x - unit.x) <= unit.range * RANGE_TO_PX && ally.hp < ally.maxHp);
          const timeSinceLastTick = battle.elapsed - unit.lastTickTime;
          if (alliesInRange.length > 0 && unit.healTicksUsed < skill.maxTicks && timeSinceLastTick >= skill.tickInterval) {
            const healAmount = Math.round(unit.atk * skill.healPerTickMultiplier * 10) / 10; let healedCount = 0;
            for (const target of alliesInRange) { target.hp = Math.min(target.maxHp, Math.round((target.hp + healAmount) * 10) / 10); healedCount++; }
            unit.healTicksUsed += 1; unit.lastTickTime = battle.elapsed;
            if (healedCount > 0) addFloatingText(unit.x, unit.y - 38, `💚 +${healAmount} (${skill.maxTicks - unit.healTicksUsed} restantes)`, '#84CC16', 0.6);
            if (unit.healTicksUsed >= skill.maxTicks) { unit.faintTimer = skill.forcedRestSeconds || 5.0; addFloatingText(unit.x, unit.y - 50, `😴 AGOTADO ${skill.forcedRestSeconds}s`, '#EF4444', 1.2); }
            continue;
          }
          if (alliesInRange.length === 0 && unit.healTicksUsed > 0 && timeSinceLastTick >= 0.5) {
            unit.healTicksUsed = Math.max(0, unit.healTicksUsed - 1); unit.lastTickTime = battle.elapsed;
            if (Math.random() < 0.1) addFloatingText(unit.x, unit.y - 44, '🔄 -1 Tick', '#94A3B8', 0.4);
            continue;
          }
        }

        // --- LOBITO TRICKPOUND ---
        if (unit.id === 'lobito_trickpound' && unit.trickJumpSkill && !unit.isStructure) {
          const skill = unit.trickJumpSkill;
          if (typeof unit.isAirborne === 'undefined') unit.isAirborne = false;
          if (typeof unit.airTimer === 'undefined') unit.airTimer = 0;
          if (typeof unit.postLandTimer === 'undefined') unit.postLandTimer = 0;
          if (typeof unit.jumpCooldown === 'undefined') unit.jumpCooldown = 0;
          if (unit.isAirborne) {
            unit.airTimer -= dt;
            if (Math.random() < 0.05) addFloatingText(unit.x, unit.y - 44, '💨 Esquivando...', '#0655D4', 0.4);
            if (unit.airTimer <= 0) {
              unit.isAirborne = false; unit.airTimer = 0;
              const landingRangePx = (skill.aoeRadiusStuds || 2) * STUD_TO_PX; let hitCount = 0;
              for (const ally of opposingUnits) { if (ally.hp > 0 && !ally.isStructure && Math.abs(ally.x - unit.x) <= landingRangePx) { ally.hp = Math.max(0, Math.round((ally.hp - skill.landingDamage) * 10) / 10); addFloatingText(ally.x, ally.y - 28, `💥 -${skill.landingDamage}`, '#EF4444', 0.8); hitCount++; } }
              if (hitCount === 0) { const distToBase = isAlly ? opposingBaseX - unit.x : unit.x - opposingBaseX; if (distToBase <= landingRangePx) { opposingBase.hp = Math.max(0, Math.round((opposingBase.hp - skill.landingDamage) * 10) / 10); addFloatingText(opposingBaseX, battle.laneY - 75, `💥 -${skill.landingDamage}`, '#FBBF24', 0.8); } }
              unit.postLandTimer = skill.postLandRest || 1.0; setBattleLog(`¡Lobito Trickpound aterrizó causando ${skill.landingDamage} DMG!`);
            }
            continue;
          }
          if (unit.postLandTimer > 0) { unit.postLandTimer -= dt; if (unit.postLandTimer <= 0) unit.postLandTimer = 0; continue; }
          if (unit.jumpCooldown > 0) unit.jumpCooldown -= dt;
          const jumpDetectionRangePx = (unit.range + 4) * RANGE_TO_PX; let enemyNearby = false;
          for (const foe of opposingUnits) { if (foe.hp > 0 && !foe.isStructure) { const dist = Math.abs(foe.x - unit.x); if (dist <= jumpDetectionRangePx) { enemyNearby = true; break; } } }
          const distToEnemyBase = isAlly ? opposingBaseX - unit.x : unit.x - opposingBaseX;
          if (!enemyNearby && distToEnemyBase <= jumpDetectionRangePx) enemyNearby = true;
          if (enemyNearby && unit.jumpCooldown <= 0 && !unit.isAirborne && unit.postLandTimer === 0) {
            unit.isAirborne = true; unit.airTimer = skill.airTimeSeconds || 2.0; unit.jumpCooldown = (skill.airTimeSeconds || 2.0) + (skill.postLandRest || 1.0) + 0.5;
            addFloatingText(unit.x, unit.y - 44, '⬆️ ¡Salto!', '#0655D4', 0.8); continue;
          }
        }

        // --- LOBITO MEDICO ---
        if (unit.id === 'lobito_medico' && unit.manualHealSkill && !unit.isStructure) {
          const skill = unit.manualHealSkill;
          if (typeof unit.lastManualHealTime === 'undefined') unit.lastManualHealTime = -999;
          if (typeof unit.pendingHealTargetId === 'undefined') unit.pendingHealTargetId = null;
          let isBusy = false;
          if (unit.pendingHealTargetId) {
            const now = battle.elapsed; const timeSinceLastHeal = now - unit.lastManualHealTime;
            const targetAlly = battle.allies.find(a => a.instanceId === unit.pendingHealTargetId && a.hp > 0);
            if (targetAlly && timeSinceLastHeal >= skill.cooldownSeconds) {
              const dist = Math.abs(targetAlly.x - unit.x); const rangePx = skill.rangeStuds * RANGE_TO_PX;
              if (dist <= rangePx) {
                const healAmount = Math.round(unit.atk * skill.healAmountMultiplier * 10) / 10;
                battle.projectiles.push({ x: unit.x, y: unit.y - 16, startX: unit.x, targetX: targetAlly.x, dir: targetAlly.x > unit.x ? 1 : -1, speedPx: skill.projectileSpeedPx, radius: 5, color: skill.projectileColor, damage: 0, isHeal: true, healAmount: healAmount, targetInstanceId: targetAlly.instanceId, isAlly: true, attackerInstanceId: unit.instanceId, hitsBase: false });
                unit.lastManualHealTime = now; unit.pendingHealTargetId = null;
                addFloatingText(unit.x, unit.y - 44, '💊 ¡Jarabe!', '#EC4899', 0.8); isBusy = true;
              } else { unit.pendingHealTargetId = null; }
            } else if (targetAlly) { isBusy = true; }
          }
          if (!isBusy) {
            const centerZone = battle.allyBaseX + 100; const patrolRange = 20 * STUD_TO_PX;
            const wave = Math.sin(battle.elapsed * 2) * patrolRange; const targetX = centerZone + wave;
            const diff = targetX - unit.x;
            if (Math.abs(diff) > 1) unit.x += Math.sign(diff) * unit.speed * SPEED_TO_PX * dt * 0.5;
          }
          continue;
        }

      // --- MINI-TANQUE DEXTROYER (Último Aliento) ---
if (unit.id === 'mini_tanque_dextroyer' && !unit.isStructure) {
    const kit = unit.dextroyerKit || {};
    if (typeof unit.volleyTimer === 'undefined') unit.volleyTimer = 0;
    if (typeof unit.volleyCount === 'undefined') unit.volleyCount = 0;
    if (typeof unit.lowHpTimer === 'undefined') unit.lowHpTimer = 0;
    if (typeof unit.destroyed === 'undefined') unit.destroyed = false;
    if (typeof unit.isDying === 'undefined') unit.isDying = false;
    if (typeof unit.deathAnimTimer === 'undefined') unit.deathAnimTimer = 0;
    if (typeof unit.hasReleasedCrew === 'undefined') unit.hasReleasedCrew = false;

    if (unit.destroyed) continue;

    // ✅ FASE DE ANIMACIÓN DE MUERTE (Invulnerable mientras dura)
    if (unit.isDying) {
        unit.deathAnimTimer -= dt;
        
        // Efecto visual: parpadeo rojo
        if (Math.floor(unit.deathAnimTimer * 10) % 2 === 0) {
            addFloatingText(unit.x, unit.y - 50, '💥 ¡CRÍTICO!', '#EF4444', 0.3);
        }
        
        // Cuando termina la animación, explotar definitivamente
        if (unit.deathAnimTimer <= 0) {
            unit.destroyed = true;
            unit.hp = 0;
            
            // Explosión final AoE
            const expDmg = (kit.finalExplosionBaseDmg || 100) + (unit.unitLevel - 1) * 35;
            const expRadius = (kit.finalExplosionRadiusStuds || 6) * STUD_TO_PX;
            battle.blastZones.push({ x1: unit.x - expRadius, x2: unit.x + expRadius, y: unit.y - 12, color: '#EF4444', life: 0.6 });
            
            for (const foe of battle.enemies) {
                if (foe.hp > 0 && Math.abs(foe.x - unit.x) <= expRadius) {
                    applyDamageToUnit(unit, foe, expDmg, '#FBBF24', ' EXPLOSIÓN FINAL');
                }
            }
            
            addFloatingText(unit.x, unit.y - 60, '💥 ¡BOOM!', '#EF4444', 2.0);
            setBattleLog('¡El Mini-Tanque Dextroyer explotó en su último aliento!');
        }
        
        continue; // No hacer nada más mientras muere
    }

    // ✅ DETECTAR SI LLEGÓ A 1 HP - INICIAR SECUENCIA DE ÚLTIMO ALIENTO
    if (unit.hp <= 1 && !unit.isDying) {
        unit.isDying = true;
        unit.deathAnimTimer = 2.5; // 2.5 segundos de animación
        unit.hp = 1; // Forzar a 1 HP para que no muera accidentalmente
        
        // ✅ SOLTAR TRIPULACIÓN ANTES DE EXPLOTAR
        if (!unit.hasReleasedCrew) {
            unit.hasReleasedCrew = true;
            const onDestroy = kit.onDestroySpawns || [];
            for (const sp of onDestroy) {
                const crewDef = unit.crewTemplates?.[sp.unitId] || FALLBACK_UNITS.allies?.[sp.unitId];
                if (crewDef) {
                    for (let i = 0; i < sp.count; i++) {
                        const crewStats = getAllyStatsAtLevel(sp.unitId, unit.unitLevel);
                        const flyingUnit = createUnitInstance(crewDef, crewStats, 'ALLY', 
                            unit.x + (Math.random() - 0.5) * 60, unit.y - 20, unit.unitLevel);
                        flyingUnit.isAirborne = true;
                        battle.allies.push(flyingUnit);
                    }
                }
            }
            addFloatingText(unit.x, unit.y - 70, '🚁 ¡TRIPULACIÓN DESPLEGADA!', '#FBBF24', 1.5);
            setBattleLog('¡El Mini-Tanque Dextroyer desplegó su tripulación antes de autodestruirse!');
        }
        
        continue;
    }

    // --- LÓGICA NORMAL DE ATAQUE (solo si NO está muriendo) ---
    const detectionRangePx = (kit.detectionRangeStuds || 30) * RANGE_TO_PX;
    let enemyInSight = false;
    for (const foe of opposingUnits) { if (foe.hp > 0 && Math.abs(foe.x - unit.x) <= detectionRangePx) { enemyInSight = true; break; } }
    if (!enemyInSight) {
        const distToBase = isAlly ? opposingBaseX - unit.x : unit.x - opposingBaseX;
        if (distToBase <= detectionRangePx + 40) enemyInSight = true;
    }
    
    if (enemyInSight) {
        unit.volleyTimer += dt;
        if (unit.volleyTimer >= (kit.volleyInterval || 8.0)) {
            unit.volleyTimer = 0; unit.volleyCount += 1;
            const zones = kit.volleyZones || [];
            for (const zone of zones) {
                const midStud = ((zone.minStuds || 0) + (zone.maxStuds || 10)) * 0.5;
                const targetX = unit.x + (isAlly ? 1 : -1) * midStud * STUD_TO_PX;
                battle.projectiles.push({
                    x: unit.x, y: unit.y - 24, startX: unit.x, targetX,
                    dir: isAlly ? 1 : -1, speedPx: 300, radius: 8, color: '#78350F',
                    damage: unit.atk * 0.8, isHeal: false, hitsBase: false,
                    isAoE: true, aoeRadiusPx: ((zone.maxStuds - zone.minStuds) * 0.5 + 2) * STUD_TO_PX,
                    attackerInstanceId: unit.instanceId, isAlly
                });
            }
            if (unit.volleyCount % (kit.everyVolleys || 2) === 0) {
                const spawns = kit.volleySpawns || [];
                for (const sp of spawns) {
                    const crewDef = unit.crewTemplates?.[sp.unitId] || FALLBACK_UNITS.allies?.[sp.unitId];
                    if (crewDef) {
                        for (let i = 0; i < sp.count; i++) {
                            const offsetX = (i - (sp.count - 1) / 2) * 24;
                            const crewStats = getAllyStatsAtLevel(sp.unitId, unit.unitLevel);
                            battle.allies.push(createUnitInstance(crewDef, crewStats, 'ALLY', unit.x + offsetX, unit.unitLevel));
                        }
                    }
                }
            }
        }
    } else { unit.x += dir * unit.speed * SPEED_TO_PX * dt; }
    
    if (unit.hp <= unit.maxHp * (kit.lowHpRatio || 0.25)) {
        unit.lowHpTimer += dt;
        if (unit.lowHpTimer >= (kit.lowHpInterval || 1.6)) {
            unit.lowHpTimer = 0;
            if (Math.random() < (kit.lowHpGrenadeChance || 0.55)) {
                const grenadeX = unit.x + (isAlly ? 1 : -1) * (6 + Math.random() * 14) * STUD_TO_PX;
                battle.projectiles.push({
                    x: unit.x, y: unit.y - 24, startX: unit.x, targetX: grenadeX,
                    dir: isAlly ? 1 : -1, speedPx: 200, radius: 6, color: '#EA580C',
                    damage: unit.atk * 0.4, isHeal: false, hitsBase: false,
                    isAoE: true, aoeRadiusPx: 3 * STUD_TO_PX, fuseDelay: 0.5,
                    attackerInstanceId: unit.instanceId, isAlly
                });
            }
            const pool = kit.lowHpSpawnPool || [];
            const totalW = pool.reduce((acc, p) => acc + p.weight, 0) || 1;
            let r = Math.random() * totalW;
            let chosenId = pool[0]?.unitId || 'cachorrito_obrero';
            for (const p of pool) { r -= p.weight; if (r <= 0) { chosenId = p.unitId; break; } }
            const crewDef = unit.crewTemplates?.[chosenId] || FALLBACK_UNITS.allies?.[chosenId];
            if (crewDef) {
                const crewStats = getAllyStatsAtLevel(chosenId, unit.unitLevel);
                const flyingUnit = createUnitInstance(crewDef, crewStats, 'ALLY', unit.x, unit.y - 24, unit.unitLevel);
                flyingUnit.isAirborne = true;
                battle.allies.push(flyingUnit);
            }
        }
    }
    
    continue;
}

     // --- LOBITO CONSTRUCTOR (Paredes Permanentes cada 14s) ---
// --- LOBITO CONSTRUCTOR (Paredes Permanentes cada 7 ataques / 14s) ---
if (unit.id === 'lobito_constructor' && !unit.isStructure) {
    // ✅ INICIAR CARGADO: 6 ataques para que al primer ataque llegue a 7
    if (typeof unit.attackCountSinceWall === 'undefined') unit.attackCountSinceWall = 6;
    
    // La construcción se maneja en el bloque general de ataque (ver paso 3)
    // Aquí solo continuamos con la lógica normal de movimiento/ataque
}

// --- LOBITO OBRERO (Interacción con Paredes Reforzables) ---
if (unit.id === 'lobito_obrero' && !unit.isStructure) {
    // Buscar paredes reforzables cercanas del mismo bando
    const sameSideList = unit.faction === 'ENEMY' ? battle.enemies : battle.allies;
    const nearbyWalls = sameSideList.filter(w => 
        w.isStructure && 
        w.isPermanentWall && 
        w.hp > 0 &&
        Math.abs(w.x - unit.x) <= 30 // Rango de interacción: 30px
    );
    
    if (nearbyWalls.length > 0) {
        const wall = nearbyWalls[0]; // Interactuar con la primera pared encontrada
        
        // Verificar si ya interactuó con esta pared
        if (typeof unit.hasReinforcedThisWall === 'undefined') {
            unit.hasReinforcedThisWall = new Set();
        }
        
        if (!unit.hasReinforcedThisWall.has(wall.instanceId)) {
            unit.hasReinforcedThisWall.add(wall.instanceId);
            
            const isDamaged = wall.hp < wall.maxHp;
            
            if (isDamaged) {
                // ✅ REPARAR: +20% HP
                const repairAmount = Math.round(wall.maxHp * 0.2);
                wall.hp = Math.min(wall.maxHp, wall.hp + repairAmount);
                addFloatingText(wall.x, wall.y - 50, `🔧 +${repairAmount} HP`, '#22C55E', 0.9);
                setBattleLog(`${unit.name} reparó la Pared Reforzable (+${repairAmount} HP)`);
            } else {
                // ✅ REFORIZAR: +100 HP y +5 Armor (si no alcanzó el cap)
                let reinforced = false;
                
                if (wall.maxHp < wall.maxReinforcedHp) {
                    const hpGain = Math.min(100, wall.maxReinforcedHp - wall.maxHp);
                    wall.maxHp += hpGain;
                    wall.hp += hpGain;
                    addFloatingText(wall.x, wall.y - 50, `🔨 +${hpGain} HP MAX`, '#F59E0B', 0.9);
                    reinforced = true;
                }
                
                if (wall.armor < wall.maxReinforcedArmor) {
                    const armorGain = Math.min(5, wall.maxReinforcedArmor - wall.armor);
                    wall.armor += armorGain;
                    addFloatingText(wall.x, wall.y - 60, `🛡️ +${armorGain} Armor`, '#38BDF8', 0.9);
                    reinforced = true;
                }
                
                if (reinforced) {
                    setBattleLog(`${unit.name} reforzó la Pared Reforzable!`);
                }
            }
            
            // El Obrero continúa su ruta (no se detiene)
        }
    }
}
     
        // --- LOBITO OPERADOR ---
        if (unit.id === 'lobito_operador' && !unit.isStructure) {
            const kit = unit.operatorKit || {};
            if (typeof unit.airstrikeTimer === 'undefined') unit.airstrikeTimer = kit.callDelaySeconds;
            if (typeof unit.jetActive === 'undefined') unit.jetActive = false;
            if (typeof unit.hasWeapon === 'undefined') unit.hasWeapon = false;
            if (typeof unit.jetLaunchTime === 'undefined') unit.jetLaunchTime = 0;
            if (!unit.hasWeapon && !unit.jetActive) {
                unit.airstrikeTimer -= dt;
                if (Math.floor(unit.airstrikeTimer * 10) % 10 === 0 && unit.airstrikeTimer > 0) {
                    addFloatingText(unit.x, unit.y - 50, `📡 ${Math.ceil(unit.airstrikeTimer)}s`, '#9CA3AF', 0.3);
                }
                if (unit.airstrikeTimer <= 0) {
                    unit.jetActive = true; unit.airstrikeTimer = 0; unit.jetLaunchTime = battle.elapsed;
                    battle.projectiles.push({
                        x: unit.x, y: unit.y - 40, startX: unit.x, 
                        targetX: isAlly ? battle.enemyBaseX : battle.allyBaseX,
                        dir: isAlly ? 1 : -1, speedPx: kit.jetSpeedPx || 80, radius: 4,
                        color: '#FDE047', damage: 0, isHeal: false, hitsBase: false,
                        isJet: true, attackerInstanceId: unit.instanceId, isAlly,
                        missileDmg: kit.missileDamage || 50, missileInterval: kit.missileInterval || 1.0
                    });
                    setBattleLog(`¡${unit.name} ha solicitado cubierta aérea!`);
                    addFloatingText(unit.x, unit.y - 60, '✈️ ¡JET DESPEGANDO!', '#FDE047', 1.2);
                    if (audioEnabled) {
                        const scream = new Audio('units-sfx/operator_wolfy_scream.mp3');
                        scream.volume = 0.8; scream.play().catch(() => {});
                    }
                }
                continue;
            }
            if (unit.jetActive) {
                if (battle.elapsed - unit.jetLaunchTime > 4.0) {
                    unit.jetActive = false; unit.hasWeapon = true; unit.attackTimer = 0;
                }
                continue;
            }
            if (unit.hasWeapon) {
                unit.attackTimer -= dt;
                if (unit.attackTimer <= 0) {
                    let target = null; let bestDist = isAlly ? -Infinity : Infinity;
                    for (const foe of opposingUnits) {
                        if (foe.hp <= 0) continue;
                        const dist = isAlly ? foe.x : -foe.x;
                        if ((isAlly && dist > bestDist) || (!isAlly && dist < bestDist)) { bestDist = dist; target = foe; }
                    }
                    if (!target) {
                        const distToBase = isAlly ? opposingBaseX - unit.x : unit.x - opposingBaseX;
                        if (distToBase <= unit.range * RANGE_TO_PX) {
                            const baseMult = unit.baseDamageMultiplier || 1;
                            const dmg = kit.glockBaseDmg || 12;
                            opposingBase.hp = Math.max(0, Math.round((opposingBase.hp - dmg * baseMult) * 10) / 10);
                            addFloatingText(opposingBaseX, battle.laneY - 75, `-${dmg * baseMult}`, '#fbbf24');
                        }
                    } else {
                        let rawDmg = kit.glockBaseDmg || 12;
                        let isCrit = Math.random() < kit.glockCritChance;
                        if (isCrit) rawDmg *= 3;
                        applyDamageToUnit(unit, target, rawDmg, isCrit ? '#FBBF24' : '#38bdf8', isCrit ? ' CRIT x3!' : '');
                        addFloatingText(unit.x + (isAlly ? 12 : -12), unit.y - 25, isCrit ? '💥' : '🔫', isCrit ? '#FBBF24' : '#9CA3AF', 0.2);
                    }
                    unit.attackTimer = kit.glockReload || 0.2;
                }
            }
            unit.x += dir * unit.speed * SPEED_TO_PX * dt * 0.5;
            continue;
        }

        // --- LÓGICA GENERAL DE UNIDADES ---
        if (unit.dynamicReload && !unit.isStructure) {
          const lostHp = unit.maxHp - unit.hp; const stepsLost = Math.floor(lostHp / unit.dynamicReload.hpStep);
          let newReload = unit.dynamicReload.baseReload - (stepsLost * unit.dynamicReload.reloadChangePerStep);
          newReload = Math.max(unit.dynamicReload.minReload, Math.min(unit.dynamicReload.maxReload, newReload));
          if (Math.abs(unit.reload - newReload) > 0.01) unit.reload = newReload;
        }
        if (typeof unit.ttl === 'number') { unit.ttl -= dt; if (unit.ttl <= 0) { unit.hp = 0; addFloatingText(unit.x, unit.y - 32, '💥 Pared expirada', '#94a3b8'); continue; } }
        if (unit.isStructure) continue;
        const comboKit = unit.steelfangKit || unit.lilSteelfangKit;
        if (comboKit && !unit.hasEnraged && unit.hp <= unit.maxHp * (comboKit.enrageHpThresholdRatio ?? 0.2)) triggerSteelfangEnrage(unit, isAlly);
        if (unit.lowHpBurstSkill && !unit.hasTriggeredLowHpBurst) { checkAndTriggerLowHpBurst(unit, opposingUnits, opposingBase, opposingBaseX, isAlly); if (unit.hp <= 0) continue; }
        if ((unit.restTimer || 0) > 0) { unit.restTimer = Math.max(0, unit.restTimer - dt); continue; }
        if ((unit.weakenTimer || 0) > 0) unit.weakenTimer = Math.max(0, unit.weakenTimer - dt);
        if ((unit.biograftAnimTimer || 0) > 0) unit.biograftAnimTimer = Math.max(0, unit.biograftAnimTimer - dt);
        if (unit.offedefense?.enabled && !unit.offedefenseReady && unit.offedefenseCooldown > 0) { unit.offedefenseCooldown = Math.max(0, unit.offedefenseCooldown - dt); if (unit.offedefenseCooldown <= 0) unit.offedefenseReady = true; }
        if ((unit.stunTimer || 0) > 0) { unit.stunTimer = Math.max(0, unit.stunTimer - dt); continue; }
        
        const rangePx = unit.range * RANGE_TO_PX; let target = null;
        if (unit.targeting === 'furthest_or_boss') {
          let bossTarget = null; let furthestTarget = null; let furthestX = isAlly ? -Infinity : Infinity;
          for (const foe of opposingUnits) { if (foe.hp <= 0) continue; const dist = isAlly ? foe.x - unit.x : unit.x - foe.x; if (dist >= -12 && dist <= rangePx) { if (foe.isBoss) { bossTarget = foe; break; } if ((isAlly && foe.x > furthestX) || (!isAlly && foe.x < furthestX)) { furthestX = foe.x; furthestTarget = foe; } } }
          target = bossTarget || furthestTarget;
        } else {
          let closestDist = Infinity;
          for (const foe of opposingUnits) { if (foe.hp <= 0) continue; const dist = isAlly ? foe.x - unit.x : unit.x - foe.x; if (dist >= -12 && dist <= rangePx && dist < closestDist) { closestDist = dist; target = foe; } }
        }
        
        const distToBase = isAlly ? opposingBaseX - unit.x : unit.x - opposingBaseX;
        const canHitBase = !target && distToBase <= rangePx;
        
        if (target || canHitBase) {
          unit.attackTimer -= dt;
          if (unit.attackTimer <= 0) {
            if (comboKit) {
              executeSteelfangComboStep(unit, opposingUnits, opposingBase, opposingBaseX, isAlly);
              unit.attackTimer = unit.reload;
              if (unit.wallSkill) { unit.attackCountSinceWall += 1; if (unit.attackCountSinceWall >= unit.wallSkill.everyAttacks) { unit.attackCountSinceWall = 0; tryConstructWall(unit); } }
              continue;
            }
            let nextReload = unit.reload; let didDaggerDash = false;
            if (unit.daggerDashSkill) { unit.attackCountSinceDash += 1; if (unit.attackCountSinceDash >= unit.daggerDashSkill.everyAttacks) { unit.attackCountSinceDash = 0; didDaggerDash = performDaggerDash(unit, opposingUnits, opposingBase, opposingBaseX, isAlly); } }
            if (!didDaggerDash) {
              if (unit.projectile) { if ((unit.projectile.burstCount || 1) > 1) queueProjectileBurst(unit, target, opposingBaseX, isAlly); else launchProjectile(unit, target, opposingBaseX, isAlly); }
              else {
                const batCfg = unit.batFrenzyVsKnockbackImmune;
                if (batCfg?.enabled && target && target.knockbackImmune) unit.frenzyTargetId = target.instanceId;
                let frenzyTarget = null;
                if (batCfg?.enabled && unit.frenzyTargetId) { frenzyTarget = opposingUnits.find((u) => u.instanceId === unit.frenzyTargetId && u.hp > 0) || null; if (!frenzyTarget) unit.frenzyTargetId = null; }
                const isAttackingKbImmune = Boolean(target?.knockbackImmune || frenzyTarget);
                if (batCfg?.enabled && isAttackingKbImmune) nextReload = batCfg.frenzyReload ?? 0.5;
                if (unit.reloadContraOscuros && target?.traits?.some((t) => t === 'dark' || t === 'black')) nextReload = unit.reloadContraOscuros;
                if (unit.id === 'gamma_w') unit.biograftAnimTimer = 0.45;
                let rawDmg = unit.atk; let triggeredAccidentalDropkick = false;
                const dropkickCfg = unit.hiddenMechanics?.accidentalDropkick;
                if (unit.id === 'lobito_callejero' && dropkickCfg && Math.random() < (dropkickCfg.chance ?? 0.01)) { triggeredAccidentalDropkick = true; rawDmg = unit.atk * (dropkickCfg.damageMultiplier ?? 10); }
                if (target) {
                  applyDamageToUnit(unit, target, rawDmg, triggeredAccidentalDropkick ? '#FDE047' : isAttackingKbImmune ? '#2dd4bf' : isAlly ? '#38bdf8' : '#f87171');
                  if (unit.skaterRecoilSkill) applySkaterCollisionPush(unit, target, isAlly);
                  if (triggeredAccidentalDropkick) applyKnockback(target, isAlly, dropkickCfg.knockbackForce ?? 18);
                  if (unit.weakenOnHit?.enabled) { target.weakenTimer = Math.max(target.weakenTimer || 0, unit.weakenOnHit.durationSeconds || 3.0); addFloatingText(target.x, target.y - 44, '☣️ WEAKEN', '#4ADE80', 0.8); }
                  if (unit.stunOnHit?.enabled) applyStun(target, unit.stunOnHit.durationSeconds || 0.5);
                  if (unit.knockbackOnHit?.enabled) applyKnockback(target, isAlly, unit.knockbackOnHit.distancePx || 18);
                  if (unit.aoeStuds) { const halfSpanPx = ((unit.aoeStuds.width || 2) * STUD_TO_PX) * 0.5; const splashMult = unit.aoeStuds.dmgMultiplier ?? 1.0; for (const foe of opposingUnits) { if (foe.hp <= 0 || foe.instanceId === target.instanceId) continue; if (Math.abs(foe.x - target.x) <= halfSpanPx) { applyDamageToUnit(unit, foe, rawDmg * splashMult, '#fde047', ' AoE'); if (unit.stunOnHit?.enabled) applyStun(foe, unit.stunOnHit.durationSeconds || 0.5); } } }
                  const aoeAnchor = target?.knockbackImmune ? target : frenzyTarget;
                  if (batCfg?.enabled && aoeAnchor) { const aoeRadius = batCfg.aoeRadiusPx || 48; const aoeMult = batCfg.aoeDamageMultiplier ?? 0.5; for (const foe of opposingUnits) { if (foe.hp <= 0 || foe.instanceId === aoeAnchor.instanceId) continue; if (Math.abs(foe.x - aoeAnchor.x) <= aoeRadius) applyDamageToUnit(unit, foe, rawDmg * aoeMult, '#5eead4', ' AoE'); } }
                } else {
    const baseMult = unit.baseDamageMultiplier || 1;
    opposingBase.hp = Math.max(0, Math.round((opposingBase.hp - rawDmg * baseMult) * 10) / 10);
    addFloatingText(opposingBaseX, battle.laneY - 75, `-${rawDmg * baseMult}`, '#fbbf24');
    // ✅ FIX 4: Solo contar si es Katana ALIADO
    if (unit.id === 'lobito_katana' && unit.faction === 'ALLY' && battle?.challengeTracker) {
        battle.challengeTracker.katanaBaseHits += 1;
    }
}
            }
            unit.attackTimer = nextReload;
           // ✅ CONSTRUCCIÓN DE PARED (normal o permanente)
if (unit.wallSkill) { 
    unit.attackCountSinceWall += 1; 
    if (unit.attackCountSinceWall >= unit.wallSkill.everyAttacks) { 
        unit.attackCountSinceWall = 0; 
        tryConstructWall(unit); 
    } 
}

// ✅ LOBITO CONSTRUCTOR: Construir pared cada 7 ataques (14s)
if (unit.id === 'lobito_constructor' && !unit.isStructure) {
    if (typeof unit.attackCountSinceWall === 'undefined') {
        unit.attackCountSinceWall = 6;
    }
    unit.attackCountSinceWall += 1;
    if (unit.attackCountSinceWall >= 7) { // Cada 7 ataques = 14s
        unit.attackCountSinceWall = 0;
        
        // Verificar si ya tiene una pared activa
        const sameSideList = unit.faction === 'ENEMY' ? battle.enemies : battle.allies;
        const hasActiveWall = sameSideList.some(w => 
            w.isStructure && 
            w.isPermanentWall && 
            w.ownerInstanceId === unit.instanceId && 
            w.hp > 0
        );
        
        if (!hasActiveWall) {
            // Crear pared reforzable manualmente (sin usar wallSkill)
            const dir = unit.faction === 'ENEMY' ? -1 : 1;
            const wallHp = 200;
            
            sameSideList.push({
                instanceId: `wall_perm_${Math.random().toString(36).slice(2, 9)}`,
                ownerInstanceId: unit.instanceId,
                id: 'pared_reforzable',
                name: 'Pared Reforzable',
                faction: unit.faction,
                unitLevel: 1,
                isBoss: false,
                isLilBoss: false,
                traits: [],
                antiTraits: [],
                color: '#D97706',
                scale: 1.0,
                walkStyle: 'normal',
                projectile: null,
                stunOnHit: null,
                aoeStuds: null,
                daggerDashSkill: null,
                attackCountSinceDash: 0,
                lowHpBurstSkill: null,
                hasTriggeredLowHpBurst: false,
                steelfangKit: null,
                lilSteelfangKit: null,
                skaterRecoilSkill: null,
                dynamicReload: null,
                trickJumpSkill: null,
                burstHealSkill: null,
                manualHealSkill: null,
                structureDamageMultiplier: 1,
                baseDamageMultiplier: 1,
                comboStep: 0,
                completedCombos: 0,
                restTimer: 0,
                hasEnraged: false,
                immunities: { 
                    stun: true, 
                    knockback: true, 
                    freeze: true,
                    burn: true,
                    chill: true,
                    weaken: true,
                    curse: true,
                    regen: true,
                    buff: true
                },
                knockbackImmune: true,
                chillImmune: true,
                knockbackOnHit: null,
                batFrenzyVsKnockbackImmune: null,
                frenzyTargetId: null,
                stunTimer: 0,
                weakenTimer: 0,
                isStructure: true,
                isPermanentWall: true,
                x: unit.x + dir * 22,
                y: battle.laneY,
                hp: wallHp,
                maxHp: wallHp,
                atk: 0,
                armor: 0,
                resistance: 0,
                speed: 0,
                range: 0,
                reload: 999,
                attackTimer: 999,
                wallSkill: null,
                attackCountSinceWall: 0,
                ttl: null,
                maxReinforcedHp: 800,
                maxReinforcedArmor: 15
            });
            
            addFloatingText(unit.x + dir * 22, battle.laneY - 46, `🧱 ¡PARED REFORZABLE! (${wallHp} HP)`, '#F59E0B', 1.2);
            setBattleLog(`${unit.name} levantó una Pared Reforzable permanente!`);
        }
    }
}
          }
        } else { unit.x += dir * unit.speed * SPEED_TO_PX * dt; }
    }
}
}
function updateBattleHUD() {
  document.getElementById('battle-energy').textContent = Math.floor(battle.energy); document.getElementById('battle-max-energy').textContent = battle.maxEnergy;
  document.getElementById('battle-enemy-counter').textContent = `Enemigos en campo: ${battle.enemies.length} / ${battle.stage.fieldLimits.maxEnemiesInField} • Arena: ${battle.studs} studs`;
  const upgBtn = document.getElementById('btn-upgrade-wallet'); const maxWalletLv = battle.maxWalletLevel || 5;
  if (battle.walletLevel >= maxWalletLv) { upgBtn.textContent = `Bolsa MAX (Nv.${maxWalletLv})`; upgBtn.disabled = true; } else { upgBtn.textContent = `Mejorar Bolsa Nv.${battle.walletLevel + 1}/${maxWalletLv} (${battle.walletUpgradeCost} ¢)`; upgBtn.disabled = battle.energy < battle.walletUpgradeCost; }
  saveData.loadout.forEach((unitId) => { const btn = document.getElementById(`deploy-btn-${unitId}`); const bar = document.getElementById(`cd-bar-${unitId}`); if (!btn || !bar) return; const lv = saveData.unitLevels[unitId] || 1; const stats = getAllyStatsAtLevel(unitId, lv); const totalCd = stats.dcd * (battle.deployCooldownMult || 1.0); const cd = battle.cooldowns[unitId] || 0; btn.disabled = cd > 0 || battle.energy < stats.cost; const pct = cd > 0 && totalCd > 0 ? Math.min(100, (cd / totalCd) * 100) : 0; bar.style.width = `${pct}%`; });
}
function renderBattle() {
  const z = battle.zoom; const w = battle.logicalWidth; const h = battle.logicalHeight; const ly = battle.laneY; ctx.clearRect(0, 0, canvas.width, canvas.height); ctx.save(); ctx.scale(z, z);
  const skyGrad = ctx.createLinearGradient(0, 0, 0, ly);
  if (battle.stage?.theme === 'initiation_woodhouse') { skyGrad.addColorStop(0, '#271208'); skyGrad.addColorStop(0.55, '#5c240c'); skyGrad.addColorStop(1, '#b45309'); }
  else if (battle.stage?.theme === 'last_sunset') { skyGrad.addColorStop(0, '#312e81'); skyGrad.addColorStop(0.52, '#c2410c'); skyGrad.addColorStop(1, '#fbbf24'); }
  else { skyGrad.addColorStop(0, '#0ea5e9'); skyGrad.addColorStop(1, '#bae6fd'); }
  ctx.fillStyle = skyGrad; ctx.fillRect(0, 0, w, ly);
  // DENTRO DE renderBattle(), después de ctx.fillRect(0, 0, w, ly);

if (battle.stage?.theme === 'urban_canyon_noon') {
    // 1. Dibujar siluetas de edificios en el fondo
    ctx.fillStyle = 'rgba(38, 50, 56, 0.8)';
    const buildingWidths = [60, 90, 45, 110, 70];
    const buildingHeights = [180, 140, 220, 160, 190];
    let bx = -20;
    
    for (let i = 0; i < Math.ceil(w / 50) + 2; i++) {
        const bw = buildingWidths[i % buildingWidths.length];
        const bh = buildingHeights[i % buildingHeights.length];
        ctx.fillRect(bx, ly - bh, bw, bh);
        
        // Ventanas tenues (faros)
        if (i % 3 === 0) {
            ctx.fillStyle = 'rgba(255, 235, 59, 0.15)';
            ctx.fillRect(bx + 10, ly - bh + 20, 8, 12);
            ctx.fillRect(bx + 25, ly - bh + 50, 8, 12);
            ctx.fillStyle = 'rgba(38, 50, 56, 0.8)'; // Restaurar color edificio
        }
        
        bx += bw + 15 + (Math.sin(i) * 10); // Espaciado irregular
    }

    // 2. Bruma atmosférica superior
    const hazeGrad = ctx.createLinearGradient(0, 0, 0, ly * 0.6);
    hazeGrad.addColorStop(0, 'rgba(176, 190, 197, 0.4)');
    hazeGrad.addColorStop(1, 'rgba(176, 190, 197, 0)');
    ctx.fillStyle = hazeGrad;
    ctx.fillRect(0, 0, w, ly * 0.6);
}
  // ✅ PRADERAS NOCTURNAS NEVADAS
else if (battle.stage?.theme === 'initiation_meadows_winter_night') {
    // Cielo nocturno con aurora boreal
    const skyGrad = ctx.createLinearGradient(0, 0, 0, ly);
    skyGrad.addColorStop(0, '#0f172a');
    skyGrad.addColorStop(0.4, '#1e3a8a');
    skyGrad.addColorStop(0.7, '#3b82f6');
    skyGrad.addColorStop(1, '#60a5fa');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, ly);
    
    // Estrellas
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 30; i++) {
        const starX = (i * 137) % w;
        const starY = (i * 89) % (ly * 0.6);
        const starSize = 1 + (i % 3) * 0.5;
        ctx.beginPath();
        ctx.arc(starX, starY, starSize, 0, Math.PI * 2);
        ctx.fill();
    }
    
    // Suelo nevado
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(0, ly, w, h - ly);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(0, ly + 15, w, h - (ly + 15));
}

// ✅ CABAÑA NAVIDEÑA
else if (battle.stage?.theme === 'steelfang_cabin_christmas') {
    // Interior de cabaña
    ctx.fillStyle = '#78350f';
    ctx.fillRect(0, 0, w, ly);
    
    // Vigas de madera
    ctx.fillStyle = '#451a03';
    ctx.fillRect(0, 0, w, 20);
    ctx.fillRect(w * 0.25, 0, 15, ly);
    ctx.fillRect(w * 0.75, 0, 15, ly);
    
    // Árbol de navidad al fondo
    const treeX = w * 0.5;
    const treeY = ly - 80;
    ctx.fillStyle = '#166534';
    ctx.beginPath();
    ctx.moveTo(treeX, treeY - 60);
    ctx.lineTo(treeX - 30, treeY);
    ctx.lineTo(treeX + 30, treeY);
    ctx.closePath();
    ctx.fill();
    
    // Luces del árbol
    const lightColors = ['#ef4444', '#22c55e', '#fbbf24', '#3b82f6'];
    for (let i = 0; i < 8; i++) {
        const lx = treeX - 20 + (i % 4) * 12;
        const ly2 = treeY - 50 + Math.floor(i / 4) * 20;
        ctx.fillStyle = lightColors[i % lightColors.length];
        ctx.beginPath();
        ctx.arc(lx, ly2, 3, 0, Math.PI * 2);
        ctx.fill();
    }
    
    // Suelo de madera
    ctx.fillStyle = '#92400e';
    ctx.fillRect(0, ly, w, h - ly);
}

// ✅ CALLES NEÓN NAVIDEÑAS
else if (battle.stage?.theme === 'urban_streets_neon_christmas') {
    // Cielo nocturno
    const skyGrad = ctx.createLinearGradient(0, 0, 0, ly);
    skyGrad.addColorStop(0, '#0f172a');
    skyGrad.addColorStop(1, '#1e293b');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, ly);
    
    // Edificios con luces neón
    const buildingColors = ['#1e293b', '#334155', '#475569'];
    const neonColors = ['#ef4444', '#22c55e', '#ffffff', '#3b82f6', '#a855f7', '#ec4899'];
    
    for (let i = 0; i < 8; i++) {
        const bx = i * (w / 8);
        const bw = w / 8 - 10;
        const bh = 100 + (i % 3) * 40;
        const by = ly - bh;
        
        ctx.fillStyle = buildingColors[i % buildingColors.length];
        ctx.fillRect(bx, by, bw, bh);
        
        // Ventanas con luces neón
        for (let j = 0; j < 5; j++) {
            const wx = bx + 10 + (j % 2) * (bw / 2 - 15);
            const wy = by + 20 + Math.floor(j / 2) * 25;
            ctx.fillStyle = neonColors[(i + j) % neonColors.length];
            ctx.fillRect(wx, wy, 12, 15);
        }
    }
    
    // Calle mojada con reflejos
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(0, ly, w, h - ly);
    
    // Reflejos neón
    for (let i = 0; i < 20; i++) {
        const rx = (i * 73) % w;
        const ry = ly + 20 + (i % 5) * 15;
        ctx.fillStyle = neonColors[i % neonColors.length] + '40';
        ctx.fillRect(rx, ry, 30, 3);
    }
}

// ✅ CAMPO DE PAINTBALL CON CASCADA
else if (battle.stage?.theme === 'paintball_field_winter') {
    // Cielo con cascada al fondo
    const skyGrad = ctx.createLinearGradient(0, 0, 0, ly);
    skyGrad.addColorStop(0, '#0ea5e9');
    skyGrad.addColorStop(1, '#bae6fd');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, ly);
    
    // Cascada
    ctx.fillStyle = '#60a5fa';
    ctx.fillRect(w * 0.4, 0, w * 0.2, ly);
    
    // Espuma de la cascada
    ctx.fillStyle = '#ffffff';
    for (let i = 0; i < 10; i++) {
        const fx = w * 0.4 + (i * 20) % (w * 0.2);
        const fy = ly - 20 + Math.sin((battle.elapsed || 0) * 3 + i) * 5;
        ctx.beginPath();
        ctx.arc(fx, fy, 8, 0, Math.PI * 2);
        ctx.fill();
    }
    
    // Obstáculos de paintball
    ctx.fillStyle = '#78350f';
    ctx.fillRect(w * 0.2, ly - 40, 30, 40);
    ctx.fillRect(w * 0.6, ly - 50, 40, 50);
    ctx.fillRect(w * 0.8, ly - 35, 25, 35);
    
    // Rastros de pintura en el suelo
    const paintColors = ['#a855f7', '#f97316', '#22c55e', '#ef4444'];
    for (let i = 0; i < 15; i++) {
        const px = (i * 97) % w;
        const py = ly + 10 + (i % 4) * 20;
        ctx.fillStyle = paintColors[i % paintColors.length] + '60';
        ctx.beginPath();
        ctx.arc(px, py, 12, 0, Math.PI * 2);
        ctx.fill();
    }
    
    // Suelo
    ctx.fillStyle = '#15803d';
    ctx.fillRect(0, ly, w, h - ly);
}

// ✅ POLO NORTE - FÁBRICA DE SANTA PAWS
else if (battle.stage?.theme === 'north_pole_santa_factory') {
    // Cielo polar con aurora boreal
    const skyGrad = ctx.createLinearGradient(0, 0, 0, ly);
    skyGrad.addColorStop(0, '#0f172a');
    skyGrad.addColorStop(0.3, '#1e3a8a');
    skyGrad.addColorStop(0.6, '#22c55e');
    skyGrad.addColorStop(1, '#60a5fa');
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, w, ly);
    
    // Aurora boreal ondulante
    ctx.strokeStyle = '#22c55e80';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(0, ly * 0.3);
    for (let i = 0; i <= w; i += 20) {
        const y = ly * 0.3 + Math.sin(((i || 0.01) + (battle.elapsed || 0) * 50) * 0.02) * 30;
        ctx.lineTo(i, y);
    }
    ctx.stroke();
    
    // Fábrica de Santa al fondo
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(w * 0.3, ly - 120, w * 0.4, 120);
    
    // Chimenea de la fábrica
    ctx.fillStyle = '#78350f';
    ctx.fillRect(w * 0.45, ly - 150, 30, 30);
    
    // Humo de la chimenea
    ctx.fillStyle = '#94a3b8';
    for (let i = 0; i < 5; i++) {
        const sx = w * 0.45 + 15 + Math.sin((battle.elapsed || 0) * 2 + i) * 10;
        const sy = ly - 160 - i * 15;
        ctx.beginPath();
        ctx.arc(sx, sy, 8 + i * 2, 0, Math.PI * 2);
        ctx.fill();
    }
    
    // Ventanas de la fábrica
    ctx.fillStyle = '#fbbf24';
    for (let i = 0; i < 6; i++) {
        const wx = w * 0.3 + 20 + (i % 3) * 50;
        const wy = ly - 100 + Math.floor(i / 3) * 40;
        ctx.fillRect(wx, wy, 20, 25);
    }
    
    // Suelo nevado
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(0, ly, w, h - ly);
    ctx.fillStyle = '#cbd5e1';
    ctx.fillRect(0, ly + 20, w, h - (ly + 20));
}
  if (battle.stage?.theme === 'initiation_woodhouse') { ctx.fillStyle = '#3b1808'; ctx.fillRect(0, 0, w, 22); ctx.fillRect(w * 0.25, 22, 14, ly - 22); ctx.fillRect(w * 0.75, 22, 14, ly - 22); }
  else if (battle.stage?.theme === 'on_the_streets') {
    const houseColors = ['#fde68a', '#fed7aa', '#ddd6fe', '#bbf7d0']; const roofColors = ['#b45309', '#991b1b', '#475569', '#1e40af']; const houseW = 76; const houseH = 54; const gap = 36; let idx = 0;
    for (let hx = 40; hx < w - 90; hx += houseW + gap) { const hy = ly - houseH - 8; const bodyCol = houseColors[idx % houseColors.length]; const roofCol = roofColors[idx % roofColors.length]; ctx.fillStyle = bodyCol; ctx.strokeStyle = '#334155'; ctx.lineWidth = 2; ctx.beginPath(); ctx.rect(hx, hy, houseW, houseH); ctx.fill(); ctx.stroke(); ctx.fillStyle = roofCol; ctx.beginPath(); ctx.moveTo(hx - 7, hy); ctx.lineTo(hx + houseW / 2, hy - 22); ctx.lineTo(hx + houseW + 7, hy); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#e0f2fe'; ctx.fillRect(hx + 14, hy + 14, 16, 14); ctx.strokeRect(hx + 14, hy + 14, 16, 14); ctx.fillStyle = '#78350f'; ctx.fillRect(hx + 44, hy + 22, 16, 32); ctx.strokeRect(hx + 44, hy + 22, 16, 32); idx += 1; }
    const pulse = Math.sin((battle.elapsed || 0) * 12); if (pulse > 0.82) { const glitchY = Math.max(24, ((Math.floor((battle.elapsed || 0) * 19) * 31) % Math.max(40, ly - 30))); ctx.fillStyle = 'rgba(56, 189, 248, 0.25)'; ctx.fillRect(0, glitchY, w, 3); }
  } else { ctx.fillStyle = battle.stage?.theme === 'last_sunset' ? '#166534' : '#4ade80'; ctx.beginPath(); ctx.arc(w * 0.28, ly + 35, 190, Math.PI, 0); ctx.arc(w * 0.72, ly + 45, 240, Math.PI, 0); ctx.fill(); }
  if (battle.stage?.theme === 'initiation_woodhouse') { ctx.fillStyle = '#78350f'; ctx.fillRect(0, ly, w, h - ly); ctx.fillStyle = '#451a03'; ctx.fillRect(0, ly + 26, w, h - (ly + 26)); }
  else if (battle.stage?.theme === 'on_the_streets') { ctx.fillStyle = '#cbd5e1'; ctx.fillRect(0, ly, w, 9); ctx.fillStyle = '#475569'; ctx.fillRect(0, ly + 9, w, h - (ly + 9)); ctx.fillStyle = '#facc15'; for (let sx = 16; sx < w - 16; sx += 36) ctx.fillRect(sx, ly + 22, 18, 3); }
  else { ctx.fillStyle = '#15803d'; ctx.fillRect(0, ly, w, h - ly); ctx.fillStyle = '#14532d'; ctx.fillRect(0, ly + 26, w, h - (ly + 26)); }
  drawBase(battle.allyBaseX, ly, battle.allyBase, '#38bdf8', 'Base Aliada'); drawBase(battle.enemyBaseX, ly, battle.enemyBase, '#ef4444', 'Base Enemiga');
  battle.blastZones.forEach((bz) => { ctx.save(); ctx.globalAlpha = Math.max(0, bz.life / 0.45) * 0.35; ctx.fillStyle = bz.color || '#EF4444'; ctx.fillRect(bz.x1, bz.y - 24, Math.max(10, bz.x2 - bz.x1), 36); ctx.restore(); });
  battle.dashTrails.forEach((tr) => { ctx.save(); ctx.globalAlpha = Math.max(0, tr.life / 0.35); ctx.strokeStyle = tr.color; ctx.lineWidth = 4; ctx.setLineDash([6, 4]); ctx.beginPath(); ctx.moveTo(tr.x1, tr.y); ctx.quadraticCurveTo((tr.x1 + tr.x2) / 2, tr.y - 28, tr.x2, tr.y); ctx.stroke(); ctx.restore(); });
  battle.clashBursts.forEach((cb) => { ctx.save(); const alpha = Math.max(0, cb.life / 0.65); ctx.globalAlpha = alpha; ctx.strokeStyle = cb.color || '#93C5FD'; ctx.lineWidth = 3; for (let k = 0; k < 3; k++) { const ang = (k * Math.PI * 2) / 3 + (1 - alpha) * 1.4; ctx.beginPath(); ctx.moveTo(cb.x - Math.cos(ang) * 18, cb.y - Math.sin(ang) * 18); ctx.lineTo(cb.x + Math.cos(ang) * 18, cb.y + Math.sin(ang) * 18); ctx.stroke(); } ctx.restore(); });
  battle.airSlashes.forEach((s) => { ctx.save(); ctx.strokeStyle = '#f8fafc'; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(s.x, s.y, 18, -Math.PI * 0.45, Math.PI * 0.45); ctx.stroke(); ctx.restore(); });
  battle.allies.forEach((u) => drawUnit(u, true)); battle.enemies.forEach((u) => drawUnit(u, false));
  drawElfGifts();
  battle.projectiles.forEach((p) => { const py = p.renderY ?? p.y; ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(p.x, py, p.radius, 0, Math.PI * 2); ctx.fill(); ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 1.5; ctx.stroke(); });
  battle.floatingTexts.forEach((ft) => { ctx.save(); ctx.globalAlpha = Math.max(0, ft.life); ctx.fillStyle = ft.color; ctx.font = 'bold 14px Segoe UI, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(ft.text, ft.x, ft.y); ctx.restore(); });
  // ✅ DIBUJAR COPOS DE NIEVE
if (battle.snowflakes) {
    ctx.fillStyle = '#ffffff';
    battle.snowflakes.forEach(flake => {
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.size, 0, Math.PI * 2);
        ctx.fill();
    });
}
  ctx.restore();
}
function drawBase(x, y, baseObj, color, label) { ctx.fillStyle = '#334155'; ctx.fillRect(x - 28, y - 95, 56, 95); ctx.fillStyle = color; ctx.fillRect(x - 32, y - 105, 64, 14); const pct = Math.max(0, baseObj.hp / baseObj.maxHp); ctx.fillStyle = '#0f172a'; ctx.fillRect(x - 42, y - 128, 84, 10); ctx.fillStyle = color; ctx.fillRect(x - 42, y - 128, 84 * pct, 10); ctx.fillStyle = '#0f172a'; ctx.font = 'bold 12px Segoe UI, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(`${label}: ${Math.ceil(baseObj.hp)}/${baseObj.maxHp}`, x, y - 134); }
function drawUnit(unit, isAlly) {
  // Renderizado de estructuras (Paredes)
  // Renderizado de estructuras (Paredes)
if (unit.isStructure) {
    const isReinforced = unit.isPermanentWall;
    
    // Color diferente para paredes reforzables
    ctx.fillStyle = isReinforced ? '#D97706' : '#64748b';
    ctx.fillRect(unit.x - 10, unit.y - 44, 20, 44);
    
    // Borde más grueso para reforzables
    ctx.strokeStyle = isReinforced ? '#FDE047' : '#cbd5e1';
    ctx.lineWidth = isReinforced ? 3 : 2;
    ctx.strokeRect(unit.x - 10, unit.y - 44, 20, 44);
    
    // Patrón de refuerzo para paredes reforzables
    if (isReinforced) {
        ctx.strokeStyle = '#92400E';
        ctx.lineWidth = 1.5;
        // Líneas diagonales de refuerzo
        ctx.beginPath();
        ctx.moveTo(unit.x - 10, unit.y - 44);
        ctx.lineTo(unit.x + 10, unit.y - 20);
        ctx.moveTo(unit.x + 10, unit.y - 44);
        ctx.lineTo(unit.x - 10, unit.y - 20);
        ctx.stroke();
        
        // Indicador de armor si tiene
        if (unit.armor > 0) {
            ctx.fillStyle = '#38BDF8';
            ctx.font = 'bold 9px Segoe UI, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(`🛡️${unit.armor}`, unit.x, unit.y - 48);
        }
    }
    
    // Barra de vida
    const pct = Math.max(0, unit.hp / unit.maxHp);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(unit.x - 18, unit.y - 56, 36, 5);
    ctx.fillStyle = isReinforced ? '#F59E0B' : '#f59e0b';
    ctx.fillRect(unit.x - 18, unit.y - 56, 36 * pct, 5);
    
    // Texto (temporizador para temporales, "PERM" para permanentes)
    ctx.fillStyle = '#fef3c7';
    ctx.font = 'bold 10px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    if (isReinforced) {
        ctx.fillText('🔨 PERM', unit.x, unit.y - 60);
    } else {
        ctx.fillText(`${Math.ceil(unit.ttl)}s`, unit.x, unit.y - 60);
    }
    
    return;
}

  const s = unit.scale || 1.0; 
  const w = 28 * s; 
  const h = 28 * s; 
  const halfW = w / 2; 
  const earH = 10 * s; 
  const dir = isAlly ? 1 : -1;

  let bobY = 0; 
  let tilt = 0; 
  // Animación de caminata tipo Gorila (Primitivo)
  if (unit.walkStyle === 'gorilla' && (unit.stunTimer || 0) <= 0) { 
    const stride = (battle?.elapsed || 0) * Math.max(5, unit.speed * 0.9); 
    bobY = Math.abs(Math.sin(stride)) * 6 * s; 
    tilt = Math.sin(stride) * 0.1; 
  }

  const ux = unit.x; 
  const uy = unit.y - bobY; 
  
  ctx.save(); 
  ctx.translate(ux, uy); 
  ctx.rotate(tilt);

  const hasZombieTrait = !isAlly && unit.traits?.includes('zombie'); 
  const hasRedTrait = !isAlly && unit.traits?.includes('red'); 
  const hasAngelTrait = !isAlly && unit.traits?.includes('angel');

  // ✅ RENDERIZADO PERSONALIZADO: TRINEO DE WINTERFLUFFIES
if (unit.id === 'trineo_wintefluffies') {
    const s = unit.scale || 1.4;
    const trineoW = 50 * s;
    const trineoH = 20 * s;
    
    // Cuerpo del trineo (rojo)
    ctx.fillStyle = '#DC2626';
    ctx.beginPath();
    ctx.roundRect(-trineoW / 2, -trineoH, trineoW, trineoH, 4 * s);
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Patines del trineo (dorado)
    ctx.fillStyle = '#FBBF24';
    ctx.fillRect(-trineoW / 2 + 4, 0, trineoW - 8, 3 * s);
    
    // Wintefluffies empujando (2 círculos azules al frente)
    ctx.fillStyle = '#E0F2FE';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 2; i++) {
        const empX = dir * (trineoW / 2 + 12 + i * 14);
        ctx.beginPath();
        ctx.arc(empX, -trineoH / 2, 6 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
    }
    
    // Wintefluffies juguetones dentro (4 círculos azules claros)
    ctx.fillStyle = '#BAE6FD';
    for (let i = 0; i < 4; i++) {
        const jugX = -trineoW / 3 + (i % 2) * (trineoW / 2);
        const jugY = -trineoH + 6 + Math.floor(i / 2) * 8;
        ctx.beginPath();
        ctx.arc(jugX, jugY, 4 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
    }
    
    // Barra de vida
    const barW = Math.max(36, 48 * s);
    const pct = Math.max(0, unit.hp / unit.maxHp);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-barW / 2, -trineoH - 12, barW, 6);
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(-barW / 2, -trineoH - 12, barW * pct, 6);
    
    ctx.restore();
    return;
}

// ✅ RENDERIZADO PERSONALIZADO: WINTERFLUFFY EMPUJADOR
if (unit.id === 'wintefluffy_empujador') {
    const s = unit.scale || 0.85;
    const w = 28 * s;
    const h = 28 * s;
    const halfW = w / 2;
    
    // Cuerpo azul hielo
    ctx.fillStyle = unit.color || '#E0F2FE';
    ctx.beginPath();
    ctx.roundRect(-halfW, -h, w, h, 7 * s);
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Orejas
    ctx.fillStyle = unit.color;
    ctx.beginPath();
    ctx.moveTo(-10 * s, -h);
    ctx.lineTo(-5 * s, -h - 8 * s);
    ctx.lineTo(-1 * s, -h);
    ctx.moveTo(1 * s, -h);
    ctx.lineTo(5 * s, -h - 8 * s);
    ctx.lineTo(10 * s, -h);
    ctx.fill();
    ctx.stroke();
    
    // Ojos
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(dir * 6 * s, -17 * s, 2.5 * s, 0, Math.PI * 2);
    ctx.fill();
    
    // Indicador de inmunidad (escudo azul)
    ctx.fillStyle = '#A5D6FF';
    ctx.font = 'bold 10px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🛡️', 0, -h - 14);
    
    // Barra de vida
    const barW = Math.max(22, 32 * s);
    const pct = Math.max(0, unit.hp / unit.maxHp);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-barW / 2, -h - 22, barW, 5);
    ctx.fillStyle = isAlly ? '#22c55e' : '#ef4444';
    ctx.fillRect(-barW / 2, -h - 22, barW * pct, 5);
    
    ctx.restore();
    return;
}

// ✅ RENDERIZADO PERSONALIZADO: WINTERFLUFFY JUGUETON
if (unit.id === 'wintefluffy_jugueton') {
    const s = unit.scale || 0.7;
    const w = 28 * s;
    const h = 28 * s;
    const halfW = w / 2;
    
    // Cuerpo azul cielo
    ctx.fillStyle = unit.color || '#BAE6FD';
    ctx.beginPath();
    ctx.roundRect(-halfW, -h, w, h, 7 * s);
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Orejas
    ctx.fillStyle = unit.color;
    ctx.beginPath();
    ctx.moveTo(-8 * s, -h);
    ctx.lineTo(-4 * s, -h - 7 * s);
    ctx.lineTo(-1 * s, -h);
    ctx.moveTo(1 * s, -h);
    ctx.lineTo(4 * s, -h - 7 * s);
    ctx.lineTo(8 * s, -h);
    ctx.fill();
    ctx.stroke();
    
    // Ojos
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(dir * 5 * s, -15 * s, 2 * s, 0, Math.PI * 2);
    ctx.fill();
    
    // Bola de nieve en la mano
    ctx.fillStyle = '#E0F2FE';
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(dir * 12, -10, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    
    // Indicador de inmunidad
    ctx.fillStyle = '#A5D6FF';
    ctx.font = 'bold 9px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('🛡️❄️', 0, -h - 12);
    
    // Barra de vida
    const barW = Math.max(20, 28 * s);
    const pct = Math.max(0, unit.hp / unit.maxHp);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-barW / 2, -h - 20, barW, 4);
    ctx.fillStyle = isAlly ? '#22c55e' : '#ef4444';
    ctx.fillRect(-barW / 2, -h - 20, barW * pct, 4);
    
    ctx.restore();
    return;
}
  
  // ✅ RENDERIZADO PERSONALIZADO: LOBITO MARATONERO
if (unit.id === 'lobito_maratonero') {
    const s = unit.scale || 1.0;
    const w = 28 * s; const h = 28 * s; const halfW = w / 2; const earH = 10 * s;
    
    // Banda deportiva en la cabeza
    ctx.fillStyle = '#EA580C'; // Naranja oscuro
    ctx.fillRect(-halfW, -h + 2*s, w, 4*s);
    
    // Cuerpo
    ctx.fillStyle = unit.color || '#F97316';
    ctx.beginPath();
    ctx.roundRect(-halfW, -h, w, h, 7 * s);
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Orejas
    ctx.fillStyle = unit.color;
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-10 * s, -h);
    ctx.lineTo(-5 * s, -h - earH);
    ctx.lineTo(-1 * s, -h);
    ctx.moveTo(1 * s, -h);
    ctx.lineTo(5 * s, -h - earH);
    ctx.lineTo(10 * s, -h);
    ctx.fill();
    ctx.stroke();
    
    // Ojos concentrados
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(dir * 6 * s, -17 * s, 2.5 * s, 0, Math.PI * 2);
    ctx.fill();
    
    // Barra de vida
    const barW = Math.max(22, 32 * s);
    const pct = Math.max(0, unit.hp / unit.maxHp);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-barW / 2, -h - earH - 8, barW, 5);
    ctx.fillStyle = isAlly ? '#22c55e' : '#ef4444';
    ctx.fillRect(-barW / 2, -h - earH - 8, barW * pct, 5);
    
    return; // Salir para no dibujar ojos genéricos encima
}
  
  // ✅ RENDERIZADO PERSONALIZADO: MINI-TANQUE DEXTROYER
  if (unit.id === 'mini_tanque_dextroyer') {
    const tankW = 46 * s; const tankH = 26 * s; const towerW = 24 * s; const towerH = 22 * s;
    const isCritical = (unit.hp / unit.maxHp) <= 0.25;
    const wobble = isCritical ? Math.sin((battle?.elapsed || 0) * 28) * 0.08 : 0;
    
    ctx.save(); 
    ctx.translate(0, 0); 
    ctx.rotate(wobble);
    
    ctx.fillStyle = '#78350F'; 
    ctx.beginPath(); 
    ctx.roundRect(-tankW / 2, -tankH, tankW, tankH, 5 * s); 
    ctx.fill();
    ctx.strokeStyle = '#0f172a'; 
    ctx.lineWidth = 2; 
    ctx.stroke();
    
    ctx.fillStyle = '#65A30D'; 
    ctx.fillRect(-tankW / 2 + 2, -tankH * 0.55, tankW - 4, 4 * s);
    ctx.strokeStyle = '#334155'; 
    ctx.strokeRect(-tankW / 2, -tankH, tankW, tankH);
    
    ctx.fillStyle = '#92400E'; 
    ctx.beginPath(); 
    ctx.roundRect(-towerW / 2, -tankH - towerH + 4, towerW, towerH, 4 * s); 
    ctx.fill(); 
    ctx.stroke();
    
    ctx.fillStyle = '#1e293b'; 
    ctx.fillRect(dir === 1 ? towerW * 0.25 : -towerW * 0.25 - 16 * s, -tankH - towerH * 0.65, 16 * s, 6 * s);
    
    ctx.fillStyle = '#F8FAFC'; 
    ctx.beginPath(); 
    ctx.arc(0, -tankH - towerH, 6.5 * s, 0, Math.PI * 2); 
    ctx.fill(); 
    ctx.stroke();
    
    ctx.fillStyle = '#FACC15'; 
    ctx.beginPath(); 
    ctx.arc(0, -tankH - towerH - 2*s, 6.5 * s, Math.PI, 0); 
    ctx.fill();
    
    ctx.restore(); // Restaurar tras el wobble
    
    const barW = Math.max(36, 48 * s); 
    const pct = Math.max(0, unit.hp / unit.maxHp);
    ctx.fillStyle = '#0f172a'; 
    ctx.fillRect(-barW / 2, -tankH - towerH - 18, barW, 6);
    ctx.fillStyle = isAlly ? '#22c55e' : '#ef4444'; 
    ctx.fillRect(-barW / 2, -tankH - towerH - 18, barW * pct, 6);
    
    ctx.restore(); // Restaurar contexto principal
    return; 
  }

  // ✅ RENDERIZADO PERSONALIZADO: LOBITO OPERADOR
  if (unit.id === 'lobito_operador') {
    // Usamos variables locales seguras por si animPhase no existe aún
    const animPhase = unit.animPhase || 'idle';
    const animTimer = unit.animTimer || 0;
    const hasWeapon = unit.hasWeapon || false;

    let opTilt = 0; 
    let stretchFactor = 1.0;
    
    // Animación de carga (Grito + Estiramiento)
    if (animPhase === 'stretch') {
        opTilt = -0.3 * Math.sin((animTimer / 1.0) * Math.PI); 
        stretchFactor = 1.2;
    } else if (animPhase === 'crouch') {
        opTilt = 0.4 * Math.sin(((animTimer - 1.0) / 1.0) * Math.PI);
        stretchFactor = 0.8;
    }
    
    // Guardamos el estado actual para aplicar la animación sobre el translate/rotate base
    ctx.save(); 
    ctx.rotate(opTilt); // Rotación adicional a la del movimiento
    ctx.scale(1, stretchFactor);
    
    // Cuerbo Base
    ctx.fillStyle = unit.color || '#374151';
    ctx.beginPath(); 
    ctx.roundRect(-halfW, -h, w, h, 7 * s); 
    ctx.fill();
    ctx.strokeStyle = '#0f172a'; 
    ctx.lineWidth = 2; 
    ctx.stroke();
    
    // Walkie-Talkie (si no tiene arma aún)
    if (!hasWeapon) {
        ctx.fillStyle = '#1F2937';
        ctx.fillRect(dir === 1 ? halfW - 4*s : -halfW, -h * 0.6, 8*s, 12*s);
        ctx.fillStyle = '#EF4444'; // Luz roja parpadeante
        if (Math.floor((battle?.elapsed || 0) * 5) % 2 === 0) {
            ctx.beginPath(); 
            ctx.arc(dir === 1 ? halfW : -halfW, -h * 0.55, 2*s, 0, Math.PI * 2); 
            ctx.fill();
        }
    }
    
    // Glock 17 (si ya tiene arma)
    if (hasWeapon) {
        ctx.fillStyle = '#111827';
        ctx.fillRect(dir === 1 ? halfW : -halfW - 10*s, -h * 0.5, 10*s, 6*s);
    }
    
    // Orejas
    ctx.fillStyle = unit.color || '#374151'; 
    ctx.strokeStyle = '#0f172a'; 
    ctx.lineWidth = 2;
    ctx.beginPath(); 
    ctx.moveTo(-10*s, -h); 
    ctx.lineTo(-5*s, -h-earH); 
    ctx.lineTo(-1*s, -h);
    ctx.moveTo(1*s, -h); 
    ctx.lineTo(5*s, -h-earH); 
    ctx.lineTo(10*s, -h); 
    ctx.fill(); 
    ctx.stroke();
    
    // Ojos
    ctx.fillStyle = '#0f172a'; 
    ctx.beginPath(); 
    ctx.arc(dir*6*s, -17*s, 2.5*s, 0, Math.PI*2); 
    ctx.fill();
    
    ctx.restore(); // Restaurar escala/tilt del operador
    
    // Barra de vida (fuera del save/restore para que no se escale)
    const barW = Math.max(22, 32 * s); 
    const pct = Math.max(0, unit.hp / unit.maxHp);
    ctx.fillStyle = '#0f172a'; 
    ctx.fillRect(-barW/2, -h - earH - 8, barW, 5);
    ctx.fillStyle = isAlly ? '#22c55e' : '#ef4444'; 
    ctx.fillRect(-barW/2, -h - earH - 8, barW * pct, 5);
    
    ctx.restore(); // Restaurar contexto principal (translate/rotate base)
    return;
  }

  // Renderizado personalizado para Lobito Patinador
  if (unit.id === 'lobito_patinador') {
    const skateLift = 6 * s; 
    const wheelPulse = Math.sin((battle?.elapsed || 0) * 14) * 1.5 * s; 
    const accentColor = isAlly ? '#38BDF8' : '#EF4444'; 
    const skaterColor = unit.color || '#38BDF8';
    
    ctx.strokeStyle = '#0f172a'; 
    ctx.lineWidth = Math.max(2, 2.4 * s); 
    ctx.beginPath(); 
    ctx.moveTo(-halfW - 3 * s, -2 * s); 
    ctx.lineTo(halfW + 3 * s, -2 * s); 
    ctx.stroke();
    
    ctx.fillStyle = skaterColor; 
    ctx.strokeStyle = '#0f172a'; 
    ctx.lineWidth = 1.6; 
    [-halfW * 0.45, halfW * 0.45].forEach((wx, idx) => { 
      const wy = -2 * s + (idx === 0 ? wheelPulse : -wheelPulse); 
      ctx.beginPath(); 
      ctx.arc(wx, wy, 3.2 * s, 0, Math.PI * 2); 
      ctx.fill(); 
      ctx.stroke(); 
    });
    
    const bodyTop = -h - skateLift; 
    ctx.fillStyle = skaterColor; 
    ctx.beginPath(); 
    ctx.roundRect(-halfW, bodyTop, w, h, 7 * s); 
    ctx.fill(); 
    ctx.strokeStyle = '#0f172a'; 
    ctx.lineWidth = 2; 
    ctx.stroke();
    
    ctx.fillStyle = '#0f172a'; 
    ctx.beginPath(); 
    ctx.roundRect(-halfW - 1 * s, bodyTop - 5 * s, w + 2 * s, 11 * s, [8 * s, 8 * s, 2 * s, 2 * s]); 
    ctx.fill(); 
    ctx.strokeStyle = '#020617'; 
    ctx.lineWidth = 1.8; 
    ctx.stroke();
    
    ctx.fillStyle = accentColor; 
    ctx.fillRect(-halfW + 2 * s, bodyTop + 2 * s, w - 4 * s, 3 * s); 
    ctx.fillRect(dir === 1 ? 2 * s : -8 * s, bodyTop - 4 * s, 6 * s, 3 * s);
    
    ctx.fillStyle = '#0f172a'; 
    ctx.beginPath(); 
    ctx.arc(dir * 6 * s, bodyTop + h * 0.62, Math.max(1.8, 2.3 * s), 0, Math.PI * 2); 
    ctx.fill();
    
    ctx.restore(); 
    const barW = Math.max(22, 32 * s); 
    const pct = Math.max(0, unit.hp / unit.maxHp); 
    ctx.fillStyle = '#0f172a'; 
    ctx.fillRect(ux - barW / 2, uy - h - skateLift - 12, barW, 5); 
    ctx.fillStyle = isAlly ? '#22c55e' : '#ef4444'; 
    ctx.fillRect(ux - barW / 2, uy - h - skateLift - 12, barW * pct, 5); 
    return;
  }

  // ✅ RENDERIZADO PERSONALIZADO: CRIMSON TEMPEST
if (unit.id === 'crimson_tempest') {
    const s = unit.scale || 1.5;
    const w = 36 * s;
    const h = 36 * s;
    const halfW = w / 2;
    
    // Color del cuerpo (cambia en fase 2)
    let bodyColor = unit.hasEnteredPhase2 ? '#7F1D1D' : (unit.color || '#DC2626');
    
    // Cuerpo
    ctx.fillStyle = bodyColor;
    ctx.beginPath();
    ctx.roundRect(-halfW, -h, w, h, 10 * s);
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3;
    ctx.stroke();
    
    // Armadura (placa en el pecho)
    if (!unit.hasEnteredPhase2) {
        ctx.fillStyle = unit.armorColor || '#7F1D1D';
        ctx.fillRect(-halfW + 4, -h * 0.7, w - 8, 12 * s);
        ctx.strokeStyle = '#FBBF24';
        ctx.lineWidth = 2;
        ctx.strokeRect(-halfW + 4, -h * 0.7, w - 8, 12 * s);
    }
    
    // Casco (desaparece en fase 2)
    if (!unit.hasEnteredPhase2) {
        ctx.fillStyle = unit.helmetColor || '#1F2937';
        ctx.beginPath();
        ctx.moveTo(-halfW, -h);
        ctx.lineTo(-halfW - 8 * s, -h - 14 * s);
        ctx.lineTo(-halfW + 10 * s, -h);
        ctx.lineTo(halfW - 10 * s, -h);
        ctx.lineTo(halfW + 8 * s, -h - 14 * s);
        ctx.lineTo(halfW, -h);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
    }
    
    // Ojos brillantes (más intensos en fase 2)
    ctx.fillStyle = unit.hasEnteredPhase2 ? '#FBBF24' : '#EF4444';
    ctx.beginPath();
    ctx.arc(dir * 10 * s, -18 * s, 4 * s, 0, Math.PI * 2);
    ctx.fill();
    
    // Arma (rifle largo en fase 1, desaparece en fase 2)
    if (!unit.hasEnteredPhase2) {
        ctx.fillStyle = '#374151';
        ctx.fillRect(dir === 1 ? halfW : -halfW - 20 * s, -h * 0.5, 20 * s, 6 * s);
        ctx.strokeStyle = '#0f172a';
        ctx.lineWidth = 2;
        ctx.strokeRect(dir === 1 ? halfW : -halfW - 20 * s, -h * 0.5, 20 * s, 6 * s);
    }
    
    // Efecto de carga en fase 2
    if (unit.isCharging) {
        ctx.strokeStyle = '#EF4444';
        ctx.lineWidth = 3;
        ctx.globalAlpha = 0.6;
        ctx.beginPath();
        ctx.arc(0, -h / 2, (w / 2) + 8 + Math.sin((battle?.elapsed || 0) * 20) * 4, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = 1;
    }
    
    // Barra de vida
    const barW = Math.max(40, 56 * s);
    const pct = Math.max(0, unit.hp / unit.maxHp);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-barW / 2, -h - 24, barW, 8);
    ctx.fillStyle = unit.hasEnteredPhase2 ? '#EF4444' : '#DC2626';
    ctx.fillRect(-barW / 2, -h - 24, barW * pct, 8);
    
    ctx.restore();
    return;
}
  
// ✅ RENDERIZADO PERSONALIZADO: TURBOFURY WOLF
if (unit.id === 'turbofury_wolf') {
    const s = unit.scale || 1.3;
    const w = 32 * s;
    const h = 32 * s;
    const halfW = w / 2;
    
    // Color dinámico según la fase
    let bodyColor = unit.currentFuryColor || '#FDFDFD';

    // Cuerpo
    ctx.fillStyle = bodyColor;
    ctx.beginPath();
    ctx.roundRect(-halfW, -h, w, h, 8 * s);
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Armadura de acero rojo (hombros/pecho)
    ctx.fillStyle = unit.armorColor || '#DC2626';
    ctx.fillRect(-halfW + 2, -h * 0.6, w - 4, 8 * s);

    // Casco con cuernos negro y rojo
    ctx.fillStyle = unit.helmetColor || '#000000';
    ctx.beginPath();
    ctx.moveTo(-halfW, -h);
    ctx.lineTo(-halfW - 6 * s, -h - 12 * s); // Cuerno izquierdo
    ctx.lineTo(-halfW + 8 * s, -h);
    ctx.lineTo(halfW - 8 * s, -h);
    ctx.lineTo(halfW + 6 * s, -h - 12 * s); // Cuerno derecho
    ctx.lineTo(halfW, -h);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Ojos brillantes (más intensos si está enrage)
    ctx.fillStyle = unit.hasEnraged ? '#FBBF24' : '#EF4444';
    ctx.beginPath();
    ctx.arc(dir * 8 * s, -16 * s, 3.5 * s, 0, Math.PI * 2);
    ctx.fill();

    // Efecto de llamas si está en Inferno
    if (unit.hasEnraged) {
        ctx.strokeStyle = '#F97316';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(0, -h / 2, (w / 2) + 4 + Math.sin((battle?.elapsed || 0) * 15) * 3, 0, Math.PI * 2);
        ctx.stroke();
    }

    // Barra de vida
    const barW = Math.max(36, 48 * s);
    const pct = Math.max(0, unit.hp / unit.maxHp);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-barW / 2, -h - 20, barW, 6);
    ctx.fillStyle = unit.hasEnraged ? '#EF4444' : '#F97316';
    ctx.fillRect(-barW / 2, -h - 20, barW * pct, 6);
    
    ctx.restore();
    return; 
}
  
  // Renderizado personalizado para Trickpound (efecto visual cuando está en el aire)
  if (unit.id === 'lobito_trickpound' && unit.isAirborne) {
    const jumpHeight = Math.sin((unit.airTimer / (unit.trickJumpSkill?.airTimeSeconds || 2.0)) * Math.PI) * 20 * s;
    ctx.fillStyle = unit.color || '#0655D4';
    ctx.beginPath();
    ctx.roundRect(-halfW, -h - jumpHeight, w, h, 7 * s);
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#0f172a'; 
    ctx.beginPath(); 
    ctx.arc(dir * 6 * s, -h - jumpHeight + h * 0.4, Math.max(1.8, 2.5 * s), 0, Math.PI * 2); 
    ctx.fill();
    ctx.restore(); 
    const barW = Math.max(22, 32 * s); 
    const pct = Math.max(0, unit.hp / unit.maxHp); 
    ctx.fillStyle = '#0f172a'; 
    ctx.fillRect(ux - barW / 2, uy - h - jumpHeight - earH - 8, barW, 5); 
    ctx.fillStyle = isAlly ? '#22c55e' : '#ef4444'; 
    ctx.fillRect(ux - barW / 2, uy - h - jumpHeight - earH - 8, barW * pct, 5); 
    return;
  }

  // Renderizado estándar o Callejero
  if (unit.id === 'lobito_callejero') {
    const furPrimary = unit.canvasRender?.palette?.furPrimary || '#8C96A6'; 
    const hairColor = unit.canvasRender?.palette?.hairColor || '#3E4654'; 
    const collarColor = unit.canvasRender?.palette?.collarColor || '#5BC0EB';
    
    ctx.fillStyle = furPrimary; 
    ctx.beginPath(); 
    ctx.roundRect(-halfW, -h, w, h, 7 * s); 
    ctx.fill(); 
    ctx.strokeStyle = '#1C2028'; 
    ctx.lineWidth = 2; 
    ctx.stroke();
    
    ctx.fillStyle = collarColor; 
    ctx.fillRect(-halfW + 1, -h * 0.34, w - 2, 4.5 * s); 
    ctx.strokeStyle = '#0f172a'; 
    ctx.lineWidth = 1.5; 
    ctx.strokeRect(-halfW + 1, -h * 0.34, w - 2, 4.5 * s);
    
    ctx.fillStyle = furPrimary; 
    ctx.strokeStyle = '#1C2028'; 
    ctx.lineWidth = 2; 
    ctx.beginPath(); 
    ctx.moveTo(-10 * s, -h); 
    ctx.lineTo(-5 * s, -h - earH); 
    ctx.lineTo(-1 * s, -h); 
    ctx.moveTo(1 * s, -h); 
    ctx.lineTo(5 * s, -h - earH); 
    ctx.lineTo(10 * s, -h); 
    ctx.fill(); 
    ctx.stroke();
    
    ctx.fillStyle = '#0f172a'; 
    ctx.beginPath(); 
    ctx.arc(dir * 6 * s, -17 * s, 2.3 * s, 0, Math.PI * 2); 
    ctx.fill();
    
    const sway = Math.sin((battle?.elapsed || 0) * 7) * 2 * s; 
    ctx.fillStyle = hairColor; 
    ctx.beginPath(); 
    ctx.moveTo(-halfW - 1, -h + 1); 
    ctx.lineTo(halfW + 1, -h + 1); 
    ctx.lineTo(halfW + sway, -h * 0.56); 
    ctx.lineTo(dir * 5 * s + sway, -h * 0.44); 
    ctx.lineTo(0 + sway, -h * 0.62); 
    ctx.lineTo(-dir * 6 * s + sway, -h * 0.48); 
    ctx.lineTo(-halfW - sway, -h * 0.58); 
    ctx.closePath(); 
    ctx.fill(); 
    ctx.strokeStyle = '#1C2028'; 
    ctx.lineWidth = 1.5; 
    ctx.stroke();
  } else {
    ctx.fillStyle = unit.color;
    ctx.beginPath();
    ctx.roundRect(-halfW, -h, w, h, 7 * s);
    ctx.fill();
  }

  // Contornos de rasgos especiales
  let traitStroke = null;
  if (hasZombieTrait) traitStroke = '#22c55e';
  else if (hasRedTrait) traitStroke = '#ef4444';
  else if (hasAngelTrait) traitStroke = '#facc15';
  
  if (traitStroke) {
    ctx.strokeStyle = traitStroke;
    ctx.lineWidth = 3.5;
  } else {
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
  }
  ctx.stroke();

  // Accesorios (Cinturones, manchas)
  if (unit.beltColor) {
    ctx.fillStyle = unit.beltColor;
    ctx.fillRect(-halfW + 1, -h * 0.42, w - 2, 4 * s);
  }
  if (unit.spotsColor) {
    ctx.fillStyle = unit.spotsColor;
    ctx.beginPath();
    ctx.arc(-w * 0.18, -h * 0.48, 3.8 * s, 0, Math.PI * 2);
    ctx.arc(w * 0.14, -h * 0.25, 3 * s, 0, Math.PI * 2);
    ctx.fill();
  }

  // Armas y herramientas específicas
  if (unit.id === 'lobito_bateador') {
    ctx.fillStyle = '#0D9488';
    ctx.beginPath();
    ctx.roundRect(-halfW, -h - 5, w, 9, [6, 6, 0, 0]);
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillRect(dir === 1 ? 4 : -18, -h + 1, 14, 4);
    ctx.strokeStyle = '#D97706';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(dir * 11, -10);
    ctx.lineTo(dir * 25, -28);
    ctx.stroke();
  }
  else {
    // Orejas estándar (solo si no es callejero ni bateador ni otros especiales ya dibujados)
    if (unit.id !== 'lobito_callejero' && unit.id !== 'lobito_bateador') {
        ctx.fillStyle = unit.color;
        ctx.strokeStyle = traitStroke || '#0f172a';
        ctx.lineWidth = traitStroke ? 2.5 : 2;
        ctx.beginPath();
        ctx.moveTo(-10 * s, -h);
        ctx.lineTo(-5 * s, -h - earH);
        ctx.lineTo(-1 * s, -h);
        ctx.moveTo(1 * s, -h);
        ctx.lineTo(5 * s, -h - earH);
        ctx.lineTo(10 * s, -h);
        ctx.fill();
        ctx.stroke();
    }
  }

  // Katanas y espadas
  if (unit.id === 'steelfang' || unit.id === 'lil_steelfang') {
    ctx.strokeStyle = unit.id === 'lil_steelfang' ? '#93C5FD' : '#f8fafc';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(dir * 12, -14);
    ctx.lineTo(dir * 32, -32);
    ctx.moveTo(-dir * 12, -14);
    ctx.lineTo(-dir * 32, -32);
    ctx.moveTo(-dir * 10, -6);
    ctx.lineTo(-dir * 28, -14);
    ctx.stroke();
  }
  if (unit.id === 'lobito_espadachin' || unit.id === 'lobito_espadachin_dual') {
    ctx.strokeStyle = '#f8fafc';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(dir * 10, -12);
    ctx.lineTo(dir * 24, -24);
    ctx.stroke();
    if (unit.id === 'lobito_espadachin_dual') {
      ctx.strokeStyle = '#f472b6';
      ctx.beginPath();
      ctx.moveTo(-dir * 10, -12);
      ctx.lineTo(-dir * 24, -24);
      ctx.stroke();
    }
  }
  if (unit.id === 'lobito_katana') {
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(dir * 10, -11);
    ctx.lineTo(dir * 27, -25);
    ctx.stroke();
  }
  if (unit.id === 'lobita_daga_agil') {
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(dir * 11, -10);
    ctx.lineTo(dir * 20, -15);
    ctx.stroke();
    ctx.strokeStyle = '#4C1D95';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(dir * 9, -9);
    ctx.lineTo(dir * 12, -11);
    ctx.stroke();
  }
  if (unit.id === 'lobito_resortero') {
    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(dir * 11, -8);
    ctx.lineTo(dir * 14, -20);
    ctx.stroke();
  }

  // Pelotas y proyectiles visuales
  if (unit.id === 'lobito_dodgeball') {
    ctx.fillStyle = '#FB7185';
    ctx.beginPath();
    ctx.arc(dir * 14, -12, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  if (unit.id === 'lobita_volleyball') {
    ctx.fillStyle = '#4AFFFF';
    ctx.beginPath();
    ctx.arc(dir * 14, -12, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(dir * 14 - 4, -15);
    ctx.quadraticCurveTo(dir * 14, -10, dir * 14 + 4, -15);
    ctx.stroke();
  }
  if (unit.id === 'lobito_trainee') {
    ctx.fillStyle = '#334155';
    ctx.fillRect(dir * 10, -13, dir * 4, 7);
    ctx.fillStyle = '#86A7B0';
    ctx.fillRect(dir * 10, -16, dir * 11, 4.5);
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 1.4;
    ctx.strokeRect(dir * 10, -16, dir * 11, 4.5);
  }

  // Gamma-W Helmet & Biograft
  if (unit.id === 'gamma_w') {
    const helmetColor = '#024d14';
    ctx.fillStyle = helmetColor;
    ctx.beginPath();
    ctx.roundRect(-halfW - 1, -h - 4, w + 2, 13 * s, [8 * s, 8 * s, 2, 2]);
    ctx.fill();
    ctx.strokeStyle = '#090d16';
    ctx.lineWidth = 1.8;
    ctx.stroke();
    ctx.fillStyle = helmetColor; 
    ctx.beginPath(); 
    ctx.moveTo(-10 * s, -h - 3); 
    ctx.lineTo(-14 * s, -h - 14 * s); 
    ctx.lineTo(-5 * s, -h - 4); 
    ctx.moveTo(10 * s, -h - 3); 
    ctx.lineTo(14 * s, -h - 14 * s); 
    ctx.lineTo(5 * s, -h - 4); 
    ctx.fill(); 
    ctx.stroke();
    ctx.fillStyle = '#4ADE80'; 
    ctx.fillRect(dir === 1 ? 1 * s : -12 * s, -h + 2, 11 * s, 4.5 * s);
    ctx.save(); 
    ctx.translate(dir * 12, -14); 
    const slashProg = (unit.biograftAnimTimer || 0) / 0.45; 
    const rot = slashProg > 0 ? dir * (slashProg > 0.5 ? 0.9 : -0.45) : dir * -0.35; 
    ctx.rotate(rot); 
    ctx.fillStyle = '#1e293b'; 
    ctx.fillRect(-4, -2, 8, 5); 
    ctx.strokeStyle = '#22c55e'; 
    ctx.lineWidth = 2.2; 
    ctx.beginPath(); 
    ctx.moveTo(-4, 0); 
    ctx.lineTo(-7, -11); 
    ctx.lineTo(-3, -24); 
    ctx.lineTo(-1, -10); 
    ctx.lineTo(1, -10); 
    ctx.lineTo(3, -24); 
    ctx.lineTo(7, -11); 
    ctx.lineTo(4, 0); 
    ctx.stroke(); 
    ctx.restore();
  }

  // Ojos estándar (solo si no fue capturado por un return anterior)
  if (unit.id !== 'lobito_callejero' && unit.id !== 'lobito_bateador' && unit.id !== 'lobito_operador') {
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(dir * 6 * s, -17 * s, Math.max(1.8, 2.5 * s), 0, Math.PI * 2);
      ctx.fill();
  }
  
  ctx.restore();

  // Barra de vida estándar
  const barW = Math.max(22, 32 * s);
  const pct = Math.max(0, unit.hp / unit.maxHp);
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(ux - barW / 2, uy - h - earH - 8, barW, 5);
  ctx.fillStyle = isAlly ? '#22c55e' : '#ef4444';
  ctx.fillRect(ux - barW / 2, uy - h - earH - 8, barW * pct, 5);

  // Estados visuales (Stun/Rest)
  if ((unit.restTimer || 0) > 0) {
    ctx.fillStyle = '#cbd5e1';
    ctx.font = 'bold 10px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(`💤 ${unit.restTimer.toFixed(1)}s`, ux, uy - h - earH - 13);
  }
  else if ((unit.stunTimer || 0) > 0) {
    ctx.fillStyle = '#fde047';
    ctx.font = 'bold 11px Segoe UI, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('💫 STUN', ux, uy - h - earH - 13);
  }
}
function evaluateLilSteelfangChallenge() {
  const lilDef = unitDB.allies.lil_steelfang || FALLBACK_UNITS.allies.lil_steelfang; const req = lilDef?.unlockChallenge; if (!req || !battle?.challengeTracker) return null; if (saveData.unlockedAllies.includes('lil_steelfang')) return null;
  const tr = battle.challengeTracker; const passed = tr.steelfangEncountered && !tr.usedGachaUnit && tr.katanaSpawns >= (req.minKatanaSpawns ?? 3) && tr.katanaBaseHits >= (req.minKatanaBaseHits ?? 1) && tr.katanaBossHits >= (req.minKatanaBossHits ?? 1);
  if (!passed) return null; saveData.unlockedAllies.push('lil_steelfang'); if (saveData.loadout.length < saveData.maxLoadoutSlots && !saveData.loadout.includes('lil_steelfang')) saveData.loadout.push('lil_steelfang'); persistSave(); return lilDef;
}
function finishBattle(victory) {
  battle.active = false;
  persistSave();
  if (animFrameId) cancelAnimationFrame(animFrameId);
  const hadSpecialTrack = Boolean(battle.stage.trackKey);

  if (victory) {
    const st = battle.stage;
    const chNum = st.chapter ?? activeChapter ?? 0;
    const stageKey = `${chNum}-${st.stage}`;
    const firstClear = !saveData.clearedStages.includes(stageKey);

    if (firstClear) saveData.clearedStages.push(stageKey);

    const reward = firstClear ? st.rewardCoins : st.replayCoins;
    saveData.wolfichas += reward;
    let extraMsg = '';
    let unlockedFifthSlotNow = false;
    let unlockedChapter1Now = false;

    // ✅ RECOMPENSA ESPECIAL: COIL CHAOS
    const isCoilChaosStage = COIL_CHAOS_STAGES.some(s => s.id === battle.stage?.id);
    if (victory && isCoilChaosStage && !saveData.completedSubchapters?.includes('coil_chaos')) {
      if (!saveData.completedSubchapters) saveData.completedSubchapters = [];
      if (!saveData.completedSubchapters.includes('coil_chaos')) {
        saveData.completedSubchapters.push('coil_chaos');
        setTimeout(() => {
          const modal = document.getElementById('modal-bronze-wheel');
          if (modal) modal.classList.remove('hidden');
        }, 500);
      }
    }

    // ✅ RECOMPENSA ESPECIAL: CHRISTMAS RAMPAGE 2026
    const isChristmasRampageStage = CHRISTMAS_RAMPAGE_2026_STAGES.some(s => s.stage === battle.stage?.stage && s.chapter === 'christmas_rampage_2026');
    if (victory && isChristmasRampageStage && battle.stage?.stage === 10 && !saveData.completedSubchapters?.includes('christmas_rampage_2026')) {
      if (!saveData.completedSubchapters) saveData.completedSubchapters = [];
      saveData.completedSubchapters.push('christmas_rampage_2026');
      setTimeout(() => {
        showModal('🎄 ¡CHRISTMAS RAMPAGE COMPLETADO!',
          '¡Has derrotado a Steelfang Claus y salvado la Navidad!\n\n' +
          'Recompensa especial:\n' +
          '🏆 Trofeo "Rueda de Resortes Dorada"\n' +
          '🦌 Unidad secreta: Lobito Trineo Veloz\n' +
          '🛎️ +1000 Cascabeles');
        saveData.cascabeles += 1000;
        if (!saveData.unlockedAllies.includes('lobito_trineo_veloz')) {
          saveData.unlockedAllies.push('lobito_trineo_veloz');
          saveData.unitLevels['lobito_trineo_veloz'] = 1;
        }
        persistSave();
      }, 500);
    }

    // Desbloqueo de Capítulo 1
    if (stageKey === '0-10') {
      unlockedChapter1Now = true;
      activeChapter = 1;
      if (firstClear) extraMsg += ' ¡Desbloqueaste CHAPTER 1: THE BATTLE BEGINS!';
    }

    // Recompensas extras
    if (firstClear && st.firstClearExtras) {
      const wCount = st.firstClearExtras.normalWhistles || 0;
      const bCount = st.firstClearExtras.wolfilletes || 0;
      saveData.normalWhistles += wCount;
      saveData.wolfilletes += bCount;

      const addedParts = [];
      if (wCount > 0) addedParts.push(`+${wCount} Silbato${wCount === 1 ? '' : 's'} Normal${wCount === 1 ? '' : 'es'}`);
      if (bCount > 0) addedParts.push(`+${bCount} Wolfilletes`);

      if (addedParts.length > 0) extraMsg += ` Además recibiste ${addedParts.join(' y ')}.`;

      if (st.firstClearExtras.unlockFifthSlot && saveData.maxLoadoutSlots < 5) {
        saveData.maxLoadoutSlots = 5;
        unlockedFifthSlotNow = true;
      }
    }

    // Mensajes de desbloqueo de unidades
    if (st.unlockReward && !saveData.unlockedAllies.includes(st.unlockReward)) {
      saveData.unlockedAllies.push(st.unlockReward);
      extraMsg += ' ¡Desbloqueaste gratis al Lobito Obrero en el Campamento!';
    }
    else if (st.shopUnlockAvailable === 'lobito_espadachin' && !saveData.unlockedAllies.includes('lobito_espadachin'))
      extraMsg += ' ¡Ya puedes reclutar al Lobito Espadachín en el Campamento por 750 ¢!';
    else if (st.shopUnlockAvailable === 'lobito_resortero' && !saveData.unlockedAllies.includes('lobito_resortero'))
      extraMsg += ' ¡Ya puedes reclutar al Lobito Resortero en el Campamento por 1200 ¢!';
    else if (st.shopUnlockAvailable === 'lobito_dodgeball' && !saveData.unlockedAllies.includes('lobito_dodgeball'))
      extraMsg += ' ¡Ya puedes reclutar a Lobito Dodgeball en el Campamento por 2500 ¢!';
    else if (st.shopUnlockAvailable === 'lobita_daga_agil' && !saveData.unlockedAllies.includes('lobita_daga_agil'))
      extraMsg += ' ¡Ya puedes reclutar a Lobita Daga Ágil en el Campamento por 50 Wolfilletes!';
    else if (st.shopUnlockAvailable === 'lobito_katana' && !saveData.unlockedAllies.includes('lobito_katana'))
      extraMsg += ' ¡Ya puedes reclutar a Lobito Katana en el Campamento por 100 Wolfilletes!';
    else if (st.shopUnlockAvailable === 'lobito_paintball' && !saveData.unlockedAllies.includes('lobito_paintball'))
      extraMsg += ' ¡Ya puedes reclutar a Lobito Paintball en el Campamento por 400 ¢!';
    else if (st.shopUnlockAvailable === 'lobito_demoledor' && !saveData.unlockedAllies.includes('lobito_demoledor'))
      extraMsg += ' ¡Ya puedes reclutar a Lobito Demoledor en el Campamento por 3000 ¢!';

    // ✅ RETO LIL STEELFANG: Éxito o debug de qué faltó
    const unlockedLilSteelfang = evaluateLilSteelfangChallenge();
    if (unlockedLilSteelfang) {
      extraMsg += ` ¡GLORIA ABSOLUTA! Completaste el reto contra Steelfang con Lobito Katana y desbloqueaste a "${unlockedLilSteelfang.name}" ("${unlockedLilSteelfang.motto}")!`;
    } else if (stageKey === '0-10' && battle.challengeTracker?.steelfangEncountered && !saveData.unlockedAllies.includes('lil_steelfang')) {
      // ✅ DEBUG: Te dice qué faltó para desbloquear a Lil' Steelfang
      const tr = battle.challengeTracker;
      const faltan = [];
      if (tr.usedGachaUnit) faltan.push('usaste unidades Gacha en el loadout');
      if (tr.katanaSpawns < 3) faltan.push(`invocar al Katana (llevas ${tr.katanaSpawns}/3)`);
      if (tr.katanaBaseHits < 1) faltan.push('golpear la base enemiga con el Katana');
      if (tr.katanaBossHits < 1) faltan.push('golpear a Steelfang con el Katana');
      if (faltan.length > 0) extraMsg += ` 🔒 El reto de Lil' Steelfang falló por: ${faltan.join(', ')}.`;
    }

    persistSave();
    refreshChapterButtonsUI();

    showModal(
      unlockedChapter1Now ? '¡Victoria y Chapter 1 Desbloqueado!' : '¡Victoria!',
      `Superaste ${st.name} y ganaste +${reward} Wolfichas.${extraMsg}`,
      () => {
        if (hadSpecialTrack) restoreMenuTrackIfEnabled();
        if (unlockedLilSteelfang) {
          playWhistleSummonScene(unlockedLilSteelfang, '¡Te juró lealtad eterna tras vencer a Steelfang!', () => {
            showScreen('screen-hub');
            showHubSubpanel('panel-camp');
          });
        } else if (unlockedFifthSlotNow) {
          playSlotUpgradeCelebration(() => {
            showScreen('screen-hub');
            showHubSubpanel('panel-camp');
          });
        } else {
          showScreen('screen-hub');
          showHubSubpanel(st.shopUnlockAvailable ? 'panel-camp' : 'panel-map');
        }
      }
    );

  } else {
    showModal('Derrota', 'La base aliada cayó. Ajusta tu equipo o sube niveles en el Campamento e inténtalo de nuevo.', () => {
      if (hadSpecialTrack) restoreMenuTrackIfEnabled();
      showScreen('screen-hub');
      showHubSubpanel('panel-camp');
    });
  }
}

function battleLoop(now) {
  if (!battle || !battle.active) return; 
  const dt = Math.min(0.05, (now - battle.lastFrameTime) / 1000); 
  battle.lastFrameTime = now; 
  battle.elapsed += dt;
  
  battle.energy = Math.min(battle.maxEnergy, battle.energy + battle.energyRate * dt); 
  for (const id of Object.keys(battle.cooldowns)) { 
      if (battle.cooldowns[id] > 0) battle.cooldowns[id] = Math.max(0, battle.cooldowns[id] - dt); 
  }
  
  handleSpawns(dt); updateLobitoSurvivalMastery(dt); updateBurstQueue(dt); updateShopTowers(dt);
  updateFactionUnits(battle.allies, battle.enemies, battle.enemyBase, battle.enemyBaseX, true, dt); 
  updateFactionUnits(battle.enemies, battle.allies, battle.allyBase, battle.allyBaseX, false, dt);
  updateProjectiles(dt); updateAirSlashes(dt); updateElfGifts(dt);

  // AHORA SÍ FILTRAMOS LOS MUERTOS (el tanque ya fue marcado como destroyed y explotó)
  battle.allies = battle.allies.filter((u) => u.hp > 0);
 battle.enemies = battle.enemies.filter((u) => u.hp > 0 || u.hasReleased);
  
  battle.dashTrails.forEach((tr) => { tr.life -= dt; }); battle.dashTrails = battle.dashTrails.filter((tr) => tr.life > 0);
  battle.clashBursts.forEach((cb) => { cb.life -= dt; }); battle.clashBursts = battle.clashBursts.filter((cb) => cb.life > 0);
  battle.blastZones.forEach((bz) => { bz.life -= dt; }); battle.blastZones = battle.blastZones.filter((bz) => bz.life > 0);
  battle.floatingTexts.forEach((ft) => { ft.y -= 24 * dt; ft.life -= dt; }); battle.floatingTexts = battle.floatingTexts.filter((ft) => ft.life > 0);

  // ✅ ACTUALIZAR COPOS DE NIEVE
if (battle.snowflakes) {
    battle.snowflakes.forEach(flake => {
        flake.y += flake.speed * dt;
        flake.x += Math.sin(battle.elapsed * 2 + flake.wobble) * 0.5;
        if (flake.y > battle.logicalHeight) {
            flake.y = -5;
            flake.x = Math.random() * battle.logicalWidth;
        }
    });
}
  updateBattleHUD(); renderBattle();
  if (battle.enemyBase.hp <= 0) { finishBattle(true); return; } if (battle.allyBase.hp <= 0) { finishBattle(false); return; }
  animFrameId = requestAnimationFrame(battleLoop);
}

// ✅ LÓGICA DEL TALLER DE SANTA PAWS
function getSantaWorkshopDailyKey() {
    const now = new Date();
    return `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}-${String(now.getDate()).padStart(2,'0')}`;
}

function getDailyPurchaseCount(itemId) {
    const key = getSantaWorkshopDailyKey();
    return saveData.santaWorkshop.dailyPurchases[key]?.[itemId] || 0;
}

function incrementDailyPurchase(itemId) {
    const key = getSantaWorkshopDailyKey();
    if (!saveData.santaWorkshop.dailyPurchases[key]) saveData.santaWorkshop.dailyPurchases[key] = {};
    saveData.santaWorkshop.dailyPurchases[key][itemId] = (saveData.santaWorkshop.dailyPurchases[key][itemId] || 0) + 1;
}

function rollFestiveCardGacha() {
    const pool = SANTA_WORKSHOP_CATALOG.find(c => c.id === 'festive_cards').pool;
    const totalWeight = pool.reduce((sum, item) => sum + item.weight, 0);
    let r = Math.random() * totalWeight;
    for (const entry of pool) {
        r -= entry.weight;
        if (r <= 0) return entry.unitId;
    }
    return pool[0].unitId; // Fallback seguro
}

function rollJackpot() {
    const catalog = SANTA_WORKSHOP_CATALOG.find(c => c.id === 'mystery_box_wolfy');
    let r = Math.random();
    let cumulative = 0;
    for (const tier of catalog.jackpotPool) {
        cumulative += tier.chance;
        if (r <= cumulative) return tier.rewardFn();
    }
    return catalog.jackpotPool[0].rewardFn(); // Fallback al premio común
}

function purchaseSantaWorkshopItem(itemId) {
    const item = SANTA_WORKSHOP_CATALOG.find(c => c.id === itemId);
    if (!item) return { success: false, msg: 'Item no encontrado.' };

    // Verificar compra única
    if (item.oneTimeOnly && saveData.santaWorkshop.purchasedOneTime.includes(itemId)) {
        return { success: false, msg: 'Ya compraste este item anteriormente.' };
    }

    // Verificar límite diario
    if (item.dailyLimit && getDailyPurchaseCount(itemId) >= item.dailyLimit) {
        return { success: false, msg: `Límite diario alcanzado (${item.dailyLimit}/día).` };
    }

    // Verificar saldo
    const balance = saveData[item.currency] || 0;
    if (balance < item.price) {
        return { success: false, msg: `No tienes suficientes ${item.currency}. Necesitas ${item.price}.` };
    }

    // Procesar compra
    saveData[item.currency] -= item.price;
    
    // Aplicar recompensa
    let rewardSummary = [];
    if (item.type === 'gacha') {
        const unitId = rollFestiveCardGacha();
        const bundle = { unlockUnitId: unitId };
        rewardSummary = applyRewardBundle(bundle);
        
        // Manejo de duplicados en gacha
        if (saveData.unlockedAllies.includes(unitId)) {
            const curLv = saveData.unitLevels[unitId] || 1;
            if (curLv < 10) {
                saveData.unitLevels[unitId] = curLv + 1;
                rewardSummary.push(`Duplicado: ${unitId} subió a Lv.${curLv + 1}`);
            } else {
                saveData.cascabeles += 25;
                rewardSummary.push('Duplicado MAX: +25 Cascabeles');
            }
        }
    } else if (item.type === 'jackpot') {
        const jackpotReward = rollJackpot();
        rewardSummary = applyRewardBundle(jackpotReward);
    } else if (item.rewardFn) {
        const bundle = item.rewardFn();
        rewardSummary = applyRewardBundle(bundle);
    }

    // Registrar compra
    if (item.oneTimeOnly) saveData.santaWorkshop.purchasedOneTime.push(itemId);
    if (item.dailyLimit) incrementDailyPurchase(itemId);

    persistSave();
    return { success: true, msg: `¡Compra exitosa!`, rewards: rewardSummary };
}
// ✅ RENDERIZADO DEL TALLER DE SANTA PAWS
function renderSantaWorkshopPanel() {
    const container = document.getElementById('santa-workshop-content');
    if (!container) return;
    container.innerHTML = '';

    // Header con saldo
    const header = document.createElement('div');
    header.style.cssText = 'display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; padding:12px; background:rgba(220,38,38,0.15); border-radius:8px; border:1px solid rgba(220,38,38,0.3);';
    header.innerHTML = `
        <strong style="font-size:1.1rem; color:#FCA5A5;">🎅 Taller de Santa Paws</strong>
        <span style="color:#FDE68A; font-weight:bold;">🛎️ ${saveData.cascabeles || 0} Cascabeles</span>
    `;
    container.appendChild(header);

    // Grid de items
    const grid = document.createElement('div');
    grid.style.cssText = 'display:grid; grid-template-columns:repeat(auto-fill, minmax(280px, 1fr)); gap:12px;';

    SANTA_WORKSHOP_CATALOG.forEach(item => {
        const isOneTimePurchased = item.oneTimeOnly && saveData.santaWorkshop.purchasedOneTime.includes(item.id);
        const dailyCount = item.dailyLimit ? getDailyPurchaseCount(item.id) : 0;
        const isDailyMaxed = item.dailyLimit && dailyCount >= item.dailyLimit;
        const canAfford = (saveData[item.currency] || 0) >= item.price;
        const isDisabled = isOneTimePurchased || isDailyMaxed || !canAfford;

        const card = document.createElement('div');
        card.className = 'stage-card';
        card.style.borderColor = isOneTimePurchased ? '#22C55E' : (isDailyMaxed ? '#EF4444' : 'rgba(148,163,184,0.2)');
        
        let statusText = '';
        if (isOneTimePurchased) statusText = '✅ Comprado';
        else if (isDailyMaxed) statusText = `⏳ Límite diario (${dailyCount}/${item.dailyLimit})`;
        else if (!canAfford) statusText = `🔒 ${item.price} 🛎️`;
        else statusText = `${item.price} 🛎️`;

        card.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;">
                <strong>${item.name}</strong>
                <span style="font-size:0.85rem; color:${isDisabled ? '#94A3B8' : '#FDE68A'};">${statusText}</span>
            </div>
            <p style="font-size:0.82rem;color:#CBD5E1; margin:6px 0;">${item.desc}</p>
            ${item.dailyLimit ? `<div style="font-size:0.75rem;color:#94A3B8;">Compras hoy: ${dailyCount}/${item.dailyLimit}</div>` : ''}
        `;

        const btn = document.createElement('button');
        btn.className = isDisabled ? 'btn btn-secondary' : 'btn btn-success';
        btn.textContent = isOneTimePurchased ? 'Adquirido' : (isDailyMaxed ? 'Agotado Hoy' : `Comprar (${item.price} 🛎️)`);
        btn.disabled = isDisabled;
        btn.onclick = () => {
            const result = purchaseSantaWorkshopItem(item.id);
            if (result.success) {
                showModal('🎄 ¡Compra Exitosa!', `Recibiste:\n${result.rewards.join('\n')}`, () => renderSantaWorkshopPanel());
            } else {
                showModal('⚠️ No se pudo comprar', result.msg);
            }
        };
        card.appendChild(btn);
        grid.appendChild(card);
    });

    container.appendChild(grid);
}
function initEvents() {
    document.getElementById('btn-open-chapters').onclick = () => { updateCurrencyUI(); refreshChapterButtonsUI(); showScreen('screen-chapters'); };
    document.getElementById('btn-toggle-audio').onclick = (e) => { audioEnabled = !audioEnabled; if (audioEnabled) { e.target.textContent = 'Audio: ON'; if (!battle || !battle.active || !battle.stage.trackKey) playStageTrack('menu'); } else { e.target.textContent = 'Audio: OFF'; if (!battle || !battle.active || !battle.stage.trackKey) stopCurrentAudio(); } };
    document.getElementById('btn-back-title').onclick = () => showScreen('screen-title');
    document.getElementById('btn-back-chapters').onclick = () => showScreen('screen-chapters');
    document.getElementById('btn-enter-ch0').onclick = () => enterChapter(0);
    
    const ch1Btn = document.getElementById('btn-enter-ch1');
    if (ch1Btn) ch1Btn.onclick = () => enterChapter(1);
    
    document.getElementById('hub-open-map').onclick = () => showHubSubpanel('panel-map');
    document.getElementById('hub-open-camp').onclick = () => showHubSubpanel('panel-camp');
    document.getElementById('hub-open-shop').onclick = () => showHubSubpanel('panel-shop');
    document.getElementById('hub-open-daily').onclick = () => openDailyRewardModal();
  document.getElementById('hub-open-santa-workshop')?.addEventListener('click', () => {
    showHubSubpanel('panel-santa-workshop');
});
    document.getElementById('btn-use-whistle').onclick = () => useNormalWhistle();
    document.getElementById('btn-free-coins').onclick = () => { saveData.wolfichas += 500; persistSave(); showModal('Suministros recibidos', '¡Obtuviste +500 Wolfichas para reclutar o subir niveles!'); };
    document.getElementById('btn-reset-save').onclick = () => { activeChapter = 0; saveData = defaultSave(); persistSave(); refreshChapterButtonsUI(); renderStagesList(); renderCampUnits(); renderShopPanel(); showModal('Progreso reiniciado', 'Volviste al inicio del Chapter 0.'); };
    document.getElementById('btn-upgrade-wallet').onclick = () => {
        if (!battle || !battle.active || battle.walletLevel >= (battle.maxWalletLevel || 5)) return;
        if (battle.energy >= battle.walletUpgradeCost) {
            battle.energy -= battle.walletUpgradeCost;
            battle.walletLevel += 1;
            battle.maxEnergy += 120;
            battle.energyRate += 5;
            battle.walletUpgradeCost += battle.walletCostStep || 40;
        }
    };
    document.addEventListener('keydown', handleKeyboardShortcuts); 
    document.getElementById('btn-retreat').onclick = () => {
        const hadSpecialTrack = Boolean(battle?.stage?.trackKey);
        if (battle) battle.active = false;
        if (animFrameId) cancelAnimationFrame(animFrameId);
        if (hadSpecialTrack) restoreMenuTrackIfEnabled();
        showScreen('screen-hub');
        showHubSubpanel('panel-map');
    };
    initMailboxPatchCC1();

    // Evento de clic en el canvas de batalla para seleccionar objetivo de cura (Lobito Medico)
    canvas.addEventListener('click', (e) => {
        if (!battle || !battle.active) return;
        const rect = canvas.getBoundingClientRect();
        const clickX = (e.clientX - rect.left) / battle.zoom;
        const clickY = (e.clientY - rect.top) / battle.zoom;
        let clickedAlly = null;
        for (const ally of battle.allies) {
            if (ally.hp <= 0 || ally.isStructure) continue;
            const w = 28 * (ally.scale || 1.0);
            const h = 28 * (ally.scale || 1.0);
            if (clickX >= ally.x - w/2 && clickX <= ally.x + w/2 && clickY >= ally.y - h && clickY <= ally.y) {
                clickedAlly = ally;
                break;
            }
        }
        if (clickedAlly) {
            const medic = battle.allies.find(u =>
                u.id === 'lobito_medico' &&
                u.hp > 0 &&
                !u.pendingHealTargetId &&
                (battle.elapsed - (u.lastManualHealTime || -999)) >= u.manualHealSkill.cooldownSeconds
            );
            if (medic) {
                medic.pendingHealTargetId = clickedAlly.instanceId;
                addFloatingText(medic.x, medic.y - 50, '🎯 ¡Orden recibida!', '#EC4899', 1.0);
            } else {
                setBattleLog("No hay Lobito Médico disponible para curar ahora.");
            }
        }
    });

    // ✅ NUEVO: Navegación Sub-capítulos (DENTRO de initEvents)
    const btnOpenSub = document.getElementById('btn-open-subchapters');
    if (btnOpenSub) {
        btnOpenSub.onclick = () => {
            showScreen('screen-subchapters');
            updateSubchapterUI();
        };
    }

    const btnBackToChap = document.getElementById('btn-back-to-chapters');
    if (btnBackToChap) {
        btnBackToChap.onclick = () => showScreen('screen-chapters');
    }

    const btnEnterCoil = document.getElementById('btn-enter-coil-chaos');
    if (btnEnterCoil) {
        btnEnterCoil.onclick = () => startCoilChaosStage();
    }
  const btnEnterChristmas = document.getElementById('btn-enter-christmas-rampage');
if (btnEnterChristmas) {
    btnEnterChristmas.onclick = () => {
        if (!saveData.unlockedSubchapters?.includes('christmas_rampage_2026')) return;
        startChristmasRampage2026();
    };
  }
}

// ✅ NUEVO: Funciones auxiliares (ponlas justo DESPUÉS de initEvents)
function updateSubchapterUI() {
    const subchapters = [
        { id: 'coil_chaos', btnId: 'btn-enter-coil-chaos' },
        { id: 'christmas_rampage_2026', btnId: 'btn-enter-christmas-rampage' }
    ];
    
    subchapters.forEach(sub => {
        const btn = document.getElementById(sub.btnId);
        if (!btn) return;
        const statusSpan = btn.querySelector('.sub-status');
        const isUnlocked = saveData.unlockedSubchapters?.includes(sub.id);
        const isCompleted = saveData.completedSubchapters?.includes(sub.id);
        
        if (!isUnlocked) {
            btn.classList.add('locked');
            btn.classList.remove('completed');
            btn.disabled = true;
            if (statusSpan) statusSpan.textContent = 'Bloqueado';
        } else if (!isCompleted) {
            btn.classList.remove('locked', 'completed');
            btn.disabled = false;
            if (statusSpan) statusSpan.textContent = 'Explorar Sub-sector';
        } else {
            btn.classList.remove('locked');
            btn.classList.add('completed');
            btn.disabled = false;
            if (statusSpan) statusSpan.textContent = 'Revivir Recuerdo';
        }
    });
}

function startCoilChaosStage() {
    // Activamos una bandera global temporal para saber que estamos en modo Sub-capítulo
    window.activeSubchapterMode = 'coil_chaos'; 
    
    // Navegamos al Hub y abrimos el panel del mapa
    showScreen('screen-hub');
    showHubSubpanel('panel-map');
    
    // Renderizamos la lista personalizada
    renderStagesList(); 
}

function startChristmasRampage2026() {
    window.activeSubchapterMode = 'christmas_rampage_2026';
    showScreen('screen-hub');
    showHubSubpanel('panel-map');
    renderStagesList();
}

// Función global para cerrar modal de rueda bronce
window.closeBronzeWheel = () => {
    const modal = document.getElementById('modal-bronze-wheel');
    if (modal) modal.classList.add('hidden');
    showScreen('screen-subchapters');
};
// ✅ CALENDARIO DE ADVIENTO DINÁMICO POR FECHA REAL
function getAdventCalendarDays() {
    const now = new Date();
    const currentDayInDec = now.getMonth() === 11 ? now.getDate() : 0; 
    
    const rewardsTemplate = [ 
        { day: 1, label: '25000 XP/Wolfichas + 50 Cascabeles', wolfichas: 25000, cascabeles: 50 },
        { day: 2, label: '250 Wolfilletes + 75 Cascabeles', wolfilletes: 250, cascabeles: 75 },
        { day: 3, label: '10 Silbatos Normales + 75 Cascabeles', normalWhistles: 10, cascabeles: 75 },
        { day: 4, label: '30000 XP/Wolfichas + 100 Cascabeles', wolfichas: 30000, cascabeles: 100 },
        { day: 5, label: '300 Wolfilletes + 150 Cascabeles', wolfilletes: 300, cascabeles: 150 },
        { day: 6, label: '5 Silbatos Dorados + 150 Cascabeles', goldenWhistles: 5, cascabeles: 150 },
        { day: 7, label: 'Unidad: Cachorrito Elfo', unlockUnitId: 'cachorrito_elfo' },
        { day: 8, label: '45000 XP/Wolfichas + 200 Cascabeles', wolfichas: 45000, cascabeles: 200 },
        { day: 9, label: '450 Wolfilletes + 200 Cascabeles', wolfilletes: 450, cascabeles: 200 },
        { day: 10, label: '20 Silbatos Normales + 200 Cascabeles', normalWhistles: 20, cascabeles: 200 },
        { day: 11, label: '60000 XP/Wolfichas + 200 Cascabeles', wolfichas: 60000, cascabeles: 200 },
        { day: 12, label: 'Cañón "Laser de Santa"', specialItem: 'canon_laser_santa' },
        { day: 13, label: '550 Wolfilletes + 200 Cascabeles', wolfilletes: 550, cascabeles: 200 },
        { day: 14, label: '10 Silbatos Dorados + 200 Cascabeles', goldenWhistles: 10, cascabeles: 200 },
        { day: 15, label: '1 Caja de Santa + 200 Cascabeles', specialItem: 'caja_de_santa', cascabeles: 200 },
        { day: 16, label: '75000 XP/Wolfichas + 200 Cascabeles', wolfichas: 75000, cascabeles: 200 },
        { day: 17, label: '700 Wolfilletes + 200 Cascabeles', wolfilletes: 700, cascabeles: 200 },
        { day: 18, label: '30 Silbatos Normales + 200 Cascabeles', normalWhistles: 30, cascabeles: 200 },
        { day: 19, label: 'Unidad: Lobito Regalo Sorpresa', unlockUnitId: 'lobito_regalo_sorpresa' },
        { day: 20, label: '100000 XP/Wolfichas + 250 Cascabeles', wolfichas: 100000, cascabeles: 250 },
        { day: 21, label: '15 Silbatos Dorados + 250 Cascabeles', goldenWhistles: 15, cascabeles: 250 },
        { day: 22, label: '1000 Wolfilletes + 300 Cascabeles', wolfilletes: 1000, cascabeles: 300 },
        { day: 23, label: '40 Silbatos Normales + 10 Silbatos Dorados + 300 Cascabeles', normalWhistles: 40, goldenWhistles: 10, cascabeles: 300 },
        { day: 24, label: '202600 XP/Wolfichas + 2026 Wolfilletes + 20 Silbatos Dorados + 500 Cascabeles', wolfichas: 202600, wolfilletes: 2026, goldenWhistles: 20, cascabeles: 500 }
    ];
    
    return rewardsTemplate.map(entry => ({
        ...entry,
        unlocked: entry.day <= currentDayInDec, 
        isExpired: now.getMonth() !== 11 || now.getDate() >= entry.day + 1 
    }));
}

// ✅ FUNCIÓN PARA APLICAR RECOMPENSAS
function applyRewardBundle(bundle = {}) {
    ensureCC1SaveState(); 
    const summary = [];
    
    if (bundle.wolfichas) { saveData.wolfichas += bundle.wolfichas; summary.push(`+${bundle.wolfichas} XP/Wolfichas`); }
    if (bundle.wolfilletes) { saveData.wolfilletes += bundle.wolfilletes; summary.push(`+${bundle.wolfilletes} Wolfilletes`); }
    if (bundle.normalWhistles) { saveData.normalWhistles += bundle.normalWhistles; summary.push(`+${bundle.normalWhistles} Silbato${bundle.normalWhistles === 1 ? '' : 's'} Normal${bundle.normalWhistles === 1 ? '' : 'es'}`); }
    if (bundle.goldenWhistles) { saveData.goldenWhistles += bundle.goldenWhistles; summary.push(`+${bundle.goldenWhistles} Silbato${bundle.goldenWhistles === 1 ? '' : 's'} Dorado${bundle.goldenWhistles === 1 ? '' : 's'}`); }
    if (bundle.cascabeles) { saveData.cascabeles += bundle.cascabeles; summary.push(`+${bundle.cascabeles} Cascabeles`); }
    
    if (bundle.unlockUnitId) {
        if (!saveData.unlockedAllies.includes(bundle.unlockUnitId)) {
            saveData.unlockedAllies.push(bundle.unlockUnitId);
            if (!saveData.unitLevels[bundle.unlockUnitId]) saveData.unitLevels[bundle.unlockUnitId] = 1;
            if (saveData.loadout.length < saveData.maxLoadoutSlots && !saveData.loadout.includes(bundle.unlockUnitId)) saveData.loadout.push(bundle.unlockUnitId);
        }
        const unitName = unitDB.allies[bundle.unlockUnitId]?.name || FALLBACK_UNITS.allies[bundle.unlockUnitId]?.name || bundle.unlockUnitId;
        summary.push(`Unidad desbloqueada: ${unitName}`);
    }
    
    if (bundle.specialItem) {
        if (!saveData.specialItems.includes(bundle.specialItem)) saveData.specialItems.push(bundle.specialItem);
        if (bundle.specialItem === 'caja_almacenamiento') saveData.hasStorageBox = true;
        summary.push(SPECIAL_ITEM_LABELS[bundle.specialItem] || bundle.specialItem);
    }
    
    return summary;
}

// ✅ GENERADOR DE REGALOS DEL RENO
function trySpawnRenoGift(reaper, deadTarget, isAlly) {
    if (!reaper || reaper.id !== 'lobito_reno' || !deadTarget || deadTarget.hp > 0) return;
    if (Math.random() >= (reaper.giftDropChance ?? 0.25)) return;
    
    if (!Array.isArray(battle.elfGifts)) battle.elfGifts = [];
    battle.elfGifts.push({ 
        x: deadTarget.x, y: battle.laneY - 12, isAlly, fuseTimer: 0.8, maxFuse: 0.8, 
        healAmount: reaper.giftHealAmount ?? 15, isFixedHeal: true 
    });
    addFloatingText(deadTarget.x, battle.laneY - 34, '🎁 ¡Regalo Reno!', '#D97706', 0.85);
}
        

function renderMailboxPanel() {
    ensureCC1SaveState(); 
    const container = document.getElementById('mailbox-content'); 
    if (!container) return; 
    container.innerHTML = '';
    
    document.querySelectorAll('#mailbox-tabs [data-mail-tab]').forEach((btn) => { 
        btn.classList.toggle('active', btn.dataset.mailTab === activeMailboxTab); 
    });

    if (activeMailboxTab === 'wolfy') {
        const mobGift = MOBILE_COMPENSATION_GIFT; 
        const mobClaimed = Boolean(saveData.mailbox.mobileCompensationClaimed);
        const isMobExpired = Date.now() > mobGift.expiresAt; 
        const daysLeft = Math.max(0, Math.ceil((mobGift.expiresAt - Date.now()) / (1000 * 60 * 60 * 24)));
        
        const mobCard = document.createElement('div'); 
        mobCard.className = `mail-card ${mobClaimed ? 'claimed' : 'ready'}`; 
        mobCard.style.borderColor = '#FACC15';
        
        mobCard.innerHTML = `<div class="mail-header"><strong>📱 ${mobGift.title}</strong><span>${isMobExpired ? '⏰ Expirado' : mobClaimed ? '✅ Reclamado' : `⏳ Vence en ${daysLeft}d`}</span></div><p style="font-size:0.88rem;color:#cbd5e1;font-style:italic;margin:8px 0;">"${mobGift.message}"</p><div class="mail-rewards-list">• <strong>Mini-Tanque Dextroyer</strong> (Desbloqueado Lv.1)<br/>• <strong>Tesoro "Caja de almacenamiento"</strong> (+400 Energía Max)</div>`;
        
        const mobBtn = document.createElement('button'); 
        mobBtn.className = mobClaimed || isMobExpired ? 'btn btn-secondary' : 'btn btn-success'; 
        mobBtn.disabled = mobClaimed || isMobExpired;  
        mobBtn.textContent = mobClaimed ? 'Ya reclamado' : isMobExpired ? 'Expirado' : 'Reclamar Compensación';
        
        mobBtn.onclick = () => {
            if (mobClaimed || isMobExpired) return; 
            saveData.mailbox.mobileCompensationClaimed = true;
            applyRewardBundle(mobGift.rewards); 
            persistSave(); 
            renderMailboxPanel();
            showModal('¡Compensación Móvil Reclamada!', `Has recibido:\n• Mini-Tanque Dextroyer (Lv.1)\n• Caja de Almacenamiento (+400 Energía Max)\n\n¡Gracias por jugar desde móvil! 🐺📱`);
        };
        mobCard.appendChild(mobBtn); 
        container.appendChild(mobCard);
        
        const separator = document.createElement('hr'); 
        separator.style.cssText = 'border:none;border-top:1px solid rgba(148,163,184,0.2);margin:16px 0;'; 
        container.appendChild(separator);
        
        // ✅ REGALO DE WOLFY CON EXPIRACIÓN ENERO
        const claimed = Boolean(saveData.mailbox.wolfyClaimed); 
        const wolfyExpired = new Date().getMonth() > 11; 
        
        const card = document.createElement('div'); 
        card.className = `mail-card ${claimed ? 'claimed' : 'ready'}`;
        
        card.innerHTML = `<div class="mail-header"><strong>🎁 ${WOLFY_WELCOME_GIFT.title}</strong><span>${claimed ? '✅ Reclamado' : wolfyExpired ? '⏰ Expirado' : '📩 Disponible'}</span></div><p style="font-size:0.88rem;color:#cbd5e1;font-style:italic;">"${WOLFY_WELCOME_GIFT.message}"</p><div class="mail-rewards-list">• <strong>20</strong> Silbatos Dorados<br/>• <strong>2026</strong> Wolfilletes<br/>• <strong>202600</strong> XP / Wolfichas</div>`;
        
        const btn = document.createElement('button'); 
        btn.className = claimed || wolfyExpired ? 'btn btn-secondary' : 'btn btn-success'; 
        btn.disabled = claimed || wolfyExpired; 
        btn.textContent = claimed ? 'Ya reclamado' : wolfyExpired ? 'Oferta Expirada' : 'Reclamar Regalo de Wolfy';
        
        btn.onclick = () => { 
            if (saveData.mailbox.wolfyClaimed || wolfyExpired) return; 
            saveData.mailbox.wolfyClaimed = true; 
            const got = applyRewardBundle(WOLFY_WELCOME_GIFT.rewards); 
            persistSave(); 
            renderMailboxPanel();  
            showModal('¡REGALO DE WOLFY!', `Recibiste:\n${got.join('\n')}`); 
        };
        card.appendChild(btn); 
        container.appendChild(card); 
        return; // ⚠️ IMPORTANTE: Este return evita que se dibuje el Adviento debajo
    }

    if (activeMailboxTab === 'coil7') {
        COIL_CHAOS_7_DAYS.forEach((entry) => {
            const claimed = saveData.mailbox.coilChaosClaimedDays.includes(entry.day); 
            const card = document.createElement('div'); 
            card.className = `mail-card ${claimed ? 'claimed' : 'ready'}`;
            
            const rewardText = entry.goldenWhistles > 0 ? `<strong>${entry.goldenWhistles} Silbatos Dorados</strong>` : `<strong>${entry.normalWhistles} Silbatos Normales</strong>`;
            
            card.innerHTML = `<div class="mail-header"><strong>⚡ Coil Chaos — Día ${entry.day}/7</strong><span>${claimed ? '✅ Reclamado' : '📩 Entregado'}</span></div><div class="mail-rewards-list">Recompensa: ${rewardText}</div>`;
            
            const btn = document.createElement('button'); 
            btn.className = claimed ? 'btn btn-secondary' : 'btn btn-primary'; 
            btn.disabled = claimed; 
            btn.textContent = claimed ? 'Reclamado' : `Reclamar Día ${entry.day}`;
            
            btn.onclick = () => { 
                if (saveData.mailbox.coilChaosClaimedDays.includes(entry.day)) return; 
                saveData.mailbox.coilChaosClaimedDays.push(entry.day); 
                const got = applyRewardBundle(entry); 
                persistSave(); 
                renderMailboxPanel(); 
                showModal(`Coil Chaos • Día ${entry.day}/7`, `Obtuviste: ${got.join(', ')}`); 
            };
            card.appendChild(btn); 
            container.appendChild(card);
        });
        return;
    }

    // ✅ RENDERIZADO DINÁMICO DEL ADVIENTO
    const adventDays = getAdventCalendarDays();
    adventDays.forEach((entry) => {
        const claimed = saveData.mailbox.adventClaimedDays.includes(entry.day);
        
        let stateClass = claimed ? 'claimed' : entry.unlocked ? 'ready' : 'locked';
        let statusLabel = claimed ? '✅ Reclamado' : 
                          entry.isExpired ? '⏰ Expirado' : 
                          entry.unlocked ? '🎄 ¡Disponible!' : '🔒 Bloqueado';
                          
        const card = document.createElement('div'); 
        card.className = `mail-card ${stateClass}`;
        card.innerHTML = `<div class="mail-header"><strong>🎄 Adviento — Día ${String(entry.day).padStart(2, '0')}</strong><span>${statusLabel}</span></div><div class="mail-rewards-list">${entry.label}</div>`;
        
        const btn = document.createElement('button'); 
        btn.className = claimed || entry.isExpired ? 'btn btn-secondary' : entry.unlocked ? 'btn btn-success' : 'btn btn-disabled'; 
        btn.disabled = claimed || !entry.unlocked || entry.isExpired;
        btn.textContent = claimed ? 'Reclamado' : entry.isExpired ? 'Expirado' : entry.unlocked ? `Abrir Día ${entry.day}` : `Bloqueado (Día ${entry.day})`;
        
        btn.onclick = () => { 
            if (!entry.unlocked || claimed || entry.isExpired) return; 
            saveData.mailbox.adventClaimedDays.push(entry.day); 
            const got = applyRewardBundle(entry); 
            persistSave(); 
            renderMailboxPanel(); 
            
            if (entry.unlockUnitId === 'cachorrito_elfo') { 
                const elfDef = unitDB.allies.cachorrito_elfo || FALLBACK_UNITS.allies.cachorrito_elfo; 
                playWhistleSummonScene(elfDef, '¡Se unió desde el Calendario de Adviento con robo de vida y regalos curativos!'); 
            } else { 
                showModal(`Calendario de Adviento • Día ${entry.day}`, `Recibiste:\n${got.join('\n')}`); 
            } 
        };
        card.appendChild(btn); 
        container.appendChild(card);
    });
}

const WOLFY_WELCOME_GIFT = { 
    id: 'wolfy_welcome_2026', 
    title: 'REGALO DE WOLFY', 
    message: 'Disculpa bro, andabamos haciendo unas mejoras, toma esto como un regalo', 
    rewards: { goldenWhistles: 20, wolfilletes: 2026, wolfichas: 202600 } 
};

const MOBILE_COMPENSATION_GIFT = { 
    id: 'mobile_compensation_2026', 
    title: 'Regalo de Wolfy (2026.12.08)', 
    expiresAt: Date.now() + (2 * 24 * 60 * 60 * 1000), 
    message: 'Lo siento mucho, amigos de móvil, tomen este regalo como una compensación, jeje, espero lo disfruten.', 
    rewards: { unlockUnitId: 'mini_tanque_dextroyer', unitLevel: 1, specialItem: 'caja_almacenamiento' } 
};

const COIL_CHAOS_7_DAYS = [
    { day: 1, normalWhistles: 5, goldenWhistles: 0 }, { day: 2, normalWhistles: 5, goldenWhistles: 0 },
    { day: 3, normalWhistles: 5, goldenWhistles: 0 }, { day: 4, normalWhistles: 5, goldenWhistles: 0 },
    { day: 5, normalWhistles: 5, goldenWhistles: 0 }, { day: 6, normalWhistles: 5, goldenWhistles: 0 },
    { day: 7, normalWhistles: 0, goldenWhistles: 10 }
];

let activeMailboxTab = 'wolfy';

function ensureCC1SaveState() {
    // ✅ LIMPIEZA AUTOMÁTICA POST-DICIEMBRE
    const now = new Date();
    const isDecemberOver = now.getFullYear() > 2026 || (now.getFullYear() === 2026 && now.getMonth() > 11);
    
    // Si ya pasó diciembre, marcamos como "expirados/reclamados" los no reclamados para que no molesten
    if (isDecemberOver) {
        if (!saveData.mailbox.wolfyClaimed) saveData.mailbox.wolfyClaimed = true; 
        if (!saveData.mailbox.mobileCompensationClaimed) saveData.mailbox.mobileCompensationClaimed = true;
    }

    if (!Number.isFinite(saveData.goldenWhistles)) saveData.goldenWhistles = 0;
    if (!Number.isFinite(saveData.cascabeles)) saveData.cascabeles = 0;
    if (!Array.isArray(saveData.specialItems)) saveData.specialItems = [];
    if (!saveData.hasStorageBox) saveData.hasStorageBox = false;
    
    if (!saveData.mailbox || typeof saveData.mailbox !== 'object') {
        saveData.mailbox = { 
            wolfyClaimed: false, 
            coilChaosClaimedDays: [], 
            adventClaimedDays: [], 
            mobileCompensationClaimed: false 
        };
    }
    
    if (!Array.isArray(saveData.mailbox.coilChaosClaimedDays)) saveData.mailbox.coilChaosClaimedDays = [];
    if (!Array.isArray(saveData.mailbox.adventClaimedDays)) saveData.mailbox.adventClaimedDays = [];
}

function getPendingMailboxCount() {
    ensureCC1SaveState(); 
    let count = 0;
    
    // Contar pendientes solo si NO han expirado
    const wolfyExpired = new Date().getMonth() > 11;
    if (!saveData.mailbox.wolfyClaimed && !wolfyExpired) count += 1;
    
    COIL_CHAOS_7_DAYS.forEach((d) => { 
        if (!saveData.mailbox.coilChaosClaimedDays.includes(d.day)) count += 1; 
    });
    
    // Usar la función dinámica para contar advientos válidos
    const adventDays = getAdventCalendarDays();
    adventDays.forEach((d) => { 
        if (d.unlocked && !d.isExpired && !saveData.mailbox.adventClaimedDays.includes(d.day)) count += 1; 
    });
    
    return count;
}

function updateMailboxBadgeUI() {
    ensureCC1SaveState(); 
    const badge = document.getElementById('mailbox-badge'); 
    if (!badge) return;
    
    const pending = getPendingMailboxCount();
    if (pending > 0) { 
        badge.textContent = String(pending); 
        badge.classList.remove('claimed'); 
    } else { 
        badge.textContent = '✓'; 
        badge.classList.add('claimed'); 
    }
}

function initMailboxPatchCC1() {
    ensureCC1SaveState();
    const openBtn = document.getElementById('hub-open-mailbox');
    if (openBtn) openBtn.onclick = () => { showHubSubpanel('panel-mailbox'); renderMailboxPanel(); };
    document.querySelectorAll('#mailbox-tabs [data-mail-tab]').forEach((btn) => { 
        btn.onclick = () => { activeMailboxTab = btn.dataset.mailTab; renderMailboxPanel(); }; 
    });
    updateMailboxBadgeUI();
}
function applyElfLifesteal(elfUnit, damageDealt) {
  if (!elfUnit || elfUnit.id !== 'cachorrito_elfo' || elfUnit.hp <= 0) return;
  const ratio = elfUnit.elfHealSkill?.lifestealRatio ?? 1.0;
  const healAmt = Math.max(1, Math.round(damageDealt * ratio * 10) / 10);
  const prevHp = elfUnit.hp;
  elfUnit.hp = Math.min(elfUnit.maxHp, Math.round((elfUnit.hp + healAmt) * 10) / 10);
  if (elfUnit.hp > prevHp) addFloatingText(elfUnit.x, elfUnit.y - 38, `💚 +${healAmt}`, '#4ADE80', 0.75);
}
function trySpawnElfHealingGift(elfUnit, deadTarget, isAlly) {
  if (!elfUnit || elfUnit.id !== 'cachorrito_elfo' || !deadTarget || deadTarget.hp > 0) return;
  const cfg = elfUnit.elfHealSkill || {}; const chance = cfg.giftDropChance ?? 0.20;
  if (Math.random() >= chance) return;
  if (!Array.isArray(battle.elfGifts)) battle.elfGifts = [];
  battle.elfGifts.push({ x: deadTarget.x, y: battle.laneY - 12, isAlly, fuseTimer: cfg.giftFuseSeconds ?? 1.6, maxFuse: cfg.giftFuseSeconds ?? 1.6, healRatio: cfg.giftHealRatio ?? 0.25, lowHpThreshold: cfg.lowHpThresholdRatio ?? 0.25 });
  addFloatingText(deadTarget.x, battle.laneY - 34, '🎁 ¡Regalo Elfo!', '#22C55E', 0.85);
}
function detonateElfGift(gift) {
    const recipients = gift.isAlly ? battle.allies : battle.enemies; 
    let healedAny = false;
    
    for (const unit of recipients) {
        if (unit.hp <= 0 || unit.isStructure) continue;
        
        let healAmt = 0;
        if (gift.isFixedHeal) {
            healAmt = gift.healAmount ?? 15; // Curación fija del Reno
        } else {
            const isVeryLowHp = unit.hp <= unit.maxHp * (gift.lowHpThreshold ?? 0.25);
            if (isVeryLowHp) { 
                healAmt = unit.maxHp - unit.hp; 
            } else { 
                healAmt = Math.round(unit.maxHp * (gift.healRatio ?? 0.25) * 10) / 10; 
            }
        }
        
        const prevHp = unit.hp;
        unit.hp = Math.min(unit.maxHp, Math.round((unit.hp + healAmt) * 10) / 10);
        const gained = Math.round((unit.hp - prevHp) * 10) / 10;
        
        if (gained > 0) {
            healedAny = true;
            const label = gift.isFixedHeal ? `🎁 +${gained}` : (gained === unit.maxHp - prevHp ? `✨ FULL HP` : `🎁 +${gained} HP`);
            const color = gift.isFixedHeal ? '#D97706' : (gained === unit.maxHp - prevHp ? '#FDE047' : '#4ADE80');
            addFloatingText(unit.x, unit.y - 42, label, color, 0.95);
        }
    }
    
    battle.blastZones.push({ x1: gift.x - 28, x2: gift.x + 28, y: gift.y - 8, color: gift.isFixedHeal ? '#D97706' : '#22C55E', life: 0.4 });
    if (healedAny && battle.active) setBattleLog(gift.isFixedHeal ? '¡El regalo del Reno estalló curando!' : '¡El regalo del Elfo estalló curando!');
}
function updateElfGifts(dt) {
  if (!Array.isArray(battle?.elfGifts) || battle.elfGifts.length === 0) return;
  const remaining = [];
  for (const gift of battle.elfGifts) { gift.fuseTimer -= dt; if (gift.fuseTimer <= 0) { detonateElfGift(gift); } else { remaining.push(gift); } }
  battle.elfGifts = remaining;
}
function drawElfGifts() {
  if (!Array.isArray(battle?.elfGifts) || battle.elfGifts.length === 0) return;
  for (const gift of battle.elfGifts) {
    const pulse = 1 + Math.sin((battle.elapsed || 0) * 14) * 0.12;
    ctx.save(); ctx.translate(gift.x, gift.y); ctx.scale(pulse, pulse);
    ctx.fillStyle = '#EF4444'; ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(-10, -18, 20, 18, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#22C55E'; ctx.fillRect(-2, -18, 4, 18); ctx.fillRect(-10, -11, 20, 4);
    ctx.restore();
    ctx.fillStyle = '#fde68a'; ctx.font = 'bold 10px Segoe UI, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(`🎁 ${gift.fuseTimer.toFixed(1)}s`, gift.x, gift.y - 23);
  }
}
window.addEventListener('DOMContentLoaded', async () => { initEvents(); updateCurrencyUI(); refreshChapterButtonsUI(); await loadAllUnits(); });
