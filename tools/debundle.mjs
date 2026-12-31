import ts from 'typescript';
import fs from 'node:fs';
import path from 'node:path';

const root = '/Users/daniel/dev/spiel';
const srcFilePath = path.join(root, 'reference/analysis/src/game_pretty.js');
const text = fs.readFileSync(srcFilePath, 'utf8');
let sf = ts.createSourceFile('game.js', text, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);

const top0 = sf.statements[0];
const callExpr = top0.expression;
const arrow = ts.isParenthesizedExpression(callExpr.expression) ? callExpr.expression.expression : callExpr.expression;
const stmts = Array.from(arrow.body.statements);
if (stmts.length !== 675) throw new Error('Unexpected statement count: ' + stmts.length);

const RENAME_MAP = {
  Jn: 'COURSES',
  Zv: 'WEEKEND_STAGE_SPECS',
  xs: 'CAR_NAMES',
  Jv: 'estimateStageDuration',
  yl: 'hashStringSeed',
  bu: 'createSeededRng',
  bl: 'RIVAL_DRIVERS',
  To: 'sortStageResults',
  Rs: 'CAR_SPECS',
  Ml: 'TYRE_COMPOUNDS',
  ks: 'defaultTyreForCondition',
  be: 'BODY_CONTACT_PARAMS',
  zu: 'DamageBeamGraph',
  Nu: 'DeformableBodySolver',
  Vu: 'VehicleDamageModel',
  Rl: 'VehiclePhysics',
  ix: 'buildStage',
  nx: 'stageBuilderRunner',
  QE: 'stageGenerationSteps',
  Z0: 'TRACK_TERRAIN_LAYOUTS',
  O0: 'createInputManager',
  D0: 'KEY_BINDINGS',
  ih: 'createGameStore',
  ko: 'createRallyWeekend',
  W0: 'createFlowController',
  R2: 'createGameUi',
  U0: 'createStageRunController',
  P0: 'createHudDom',
  Im: 'createPostProcessor',
  dd: 'createCarView',
  oy: 'createParticleFx',
  Sm: 'createWorldFxLayer',
  Wy: 'createCameraRig',
  sb: 'createTheatre',
  eb: 'createAssetStore',
  Eb: 'createAutomationApi',
  xb: 'createCreditsOverlay',
  bb: 'createFullscreenController',
  wb: 'createPerfStatsOverlay',
  Sb: 'createDynamicResolutionScaler',
};

const allIds = new Set();
function collectIds(n) {
  if (ts.isIdentifier(n)) allIds.add(n.text);
  ts.forEachChild(n, collectIds);
}
collectIds(sf);
for (const [oldN, newN] of Object.entries(RENAME_MAP)) {
  if (!allIds.has(oldN)) throw new Error('Rename source missing: ' + oldN);
  if (allIds.has(newN)) throw new Error('Rename target collides: ' + newN);
}

const renameTransformer = (context) => {
  const visit = (node) => {
    if (ts.isShorthandPropertyAssignment(node)) {
      const nn = RENAME_MAP[node.name.text];
      if (nn) {
        return ts.factory.createPropertyAssignment(ts.factory.createIdentifier(node.name.text), ts.factory.createIdentifier(nn));
      }
      return node;
    }
    if (ts.isIdentifier(node)) {
      const nn = RENAME_MAP[node.text];
      if (nn && !isNonRefIdentifier(node)) return ts.factory.createIdentifier(nn);
      return node;
    }
    return ts.visitEachChild(node, visit, context);
  };
  return (node) => visit(node);
};

// isNonRefIdentifier defined below (hoisted function declaration)
const renamedNodes = stmts.map(s => ts.transform(s, [renameTransformer]).transformed[0]);
const reprint = ts.createPrinter({ newLine: ts.NewLineKind.LineFeed });
const renamedSrc = reprint.printList(ts.ListFormat.MultiLine, ts.factory.createNodeArray(renamedNodes), sf);
const sf2 = ts.createSourceFile('renamed.js', renamedSrc, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
stmts.length = 0;
stmts.push(...sf2.statements);
sf = sf2;


const SECTIONS = [
  { name: 'threeCore', file: 'src/vendor/threeCore.ts', start: 0, end: 279 },
  { name: 'themeAssets', file: 'src/styles/themeAssets.ts', start: 280, end: 281 },
  { name: 'noteAndSettingsBase', file: 'src/data/noteAndSettingsBase.ts', start: 282, end: 300 },
  { name: 'routeMaps', file: 'src/tracks/routeMaps.ts', start: 301, end: 313 },
  { name: 'rallyCatalog', file: 'src/data/rallyCatalog.ts', start: 314, end: 327 },
  { name: 'carCatalog', file: 'src/cars/carCatalog.ts', start: 328, end: 336 },
  { name: 'codriverNotes', file: 'src/codriver/notes.ts', start: 337, end: 344 },
  { name: 'hudModule', file: 'src/hud/hudModule.ts', start: 345, end: 377 },
  { name: 'inputModule', file: 'src/input/inputModule.ts', start: 378, end: 379 },
  { name: 'driveSession', file: 'src/game/driveSession.ts', start: 380, end: 385 },
  { name: 'weekendAndFlow', file: 'src/game/weekendAndFlow.ts', start: 386, end: 390 },
  { name: 'appUi', file: 'src/ui/appUi.ts', start: 391, end: 392 },
  { name: 'damageStructure', file: 'src/physics/damageStructure.ts', start: 393, end: 414 },
  { name: 'deformHelpers', file: 'src/physics/deformHelpers.ts', start: 415, end: 441 },
  { name: 'damageModel', file: 'src/physics/damageModel.ts', start: 442, end: 445 },
  { name: 'vehicle', file: 'src/physics/vehicle.ts', start: 446, end: 454 },
  { name: 'trackDefs', file: 'src/tracks/trackDefs.ts', start: 455, end: 475 },
  { name: 'stageBuilder', file: 'src/tracks/stageBuilder.ts', start: 476, end: 479 },
  { name: 'stageWorld', file: 'src/world/stageWorld.ts', start: 480, end: 486 },
  { name: 'skyAndVegetation', file: 'src/world/skyAndVegetation.ts', start: 487, end: 526 },
  { name: 'carVisuals', file: 'src/cars/carVisuals.ts', start: 527, end: 557 },
  { name: 'cameras', file: 'src/game/cameras.ts', start: 558, end: 576 },
  { name: 'atmosphere', file: 'src/world/atmosphere.ts', start: 577, end: 589 },
  { name: 'postProcessing', file: 'src/render/postProcessing.ts', start: 590, end: 591 },
  { name: 'codriverVoice', file: 'src/codriver/voice.ts', start: 592, end: 603 },
  { name: 'replayAndLoaders', file: 'src/game/replayAndLoaders.ts', start: 604, end: 616 },
  { name: 'audioEngine', file: 'src/audio/audioEngine.ts', start: 617, end: 637 },
  { name: 'theatre', file: 'src/game/theatre.ts', start: 638, end: 642 },
  { name: 'navigatorShim', file: 'src/platform/navigatorShim.ts', start: 643, end: 645 },
  { name: 'qualityAndErrors', file: 'src/game/qualityAndErrors.ts', start: 646, end: 656 },
  { name: 'chromeAndOverlays', file: 'src/ui/chromeAndOverlays.ts', start: 657, end: 668 },
  { name: 'testApi', file: 'src/game/testApi.ts', start: 669, end: 670 },
  { name: 'bootstrap', file: 'src/bootstrap.ts', start: 671, end: 674 },
];

let expectedStart = 0;
for (const s of SECTIONS) {
  if (s.start !== expectedStart) throw new Error(`Gap before ${s.name}`);
  expectedStart = s.end + 1;
}
if (expectedStart !== stmts.length) throw new Error('Partition incomplete');

function addBindingNames(name, set) {
  if (ts.isIdentifier(name)) set.add(name.text);
  else if (ts.isObjectBindingPattern(name) || ts.isArrayBindingPattern(name)) {
    for (const el of name.elements) if (el.name) addBindingNames(el.name, set);
  }
}

function collectVarNames(node, out) {
  if (!node) return;
  if (ts.isFunctionLike(node) || ts.isClassLike(node)) return;
  if (ts.isVariableDeclarationList(node) && (node.flags & ts.NodeFlags.Var)) {
    for (const d of node.declarations) addBindingNames(d.name, out);
  }
  ts.forEachChild(node, (child) => collectVarNames(child, out));
}

function collectBlockScopedNames(node, out) {
  if (ts.isVariableStatement(node)) {
    if (!(node.declarationList.flags & ts.NodeFlags.Var)) {
      for (const d of node.declarationList.declarations) addBindingNames(d.name, out);
    }
    return;
  }
  if (ts.isFunctionDeclaration(node) || ts.isClassDeclaration(node)) {
    if (node.name) out.add(node.name.text);
  }
}

function stmtDeclInfo(st) {
  const info = { vars: new Set(), lexical: new Set(), funcs: new Set(), classes: new Set(), all: new Set() };
  if (ts.isVariableStatement(st)) {
    const isVar = !!(st.declarationList.flags & ts.NodeFlags.Var);
    for (const d of st.declarationList.declarations) {
      const s = new Set();
      addBindingNames(d.name, s);
      for (const n of s) {
        info.all.add(n);
        if (isVar) info.vars.add(n); else info.lexical.add(n);
      }
    }
    return info;
  }
  if (ts.isFunctionDeclaration(st)) {
    if (st.name) { info.funcs.add(st.name.text); info.all.add(st.name.text); }
    return info;
  }
  if (ts.isClassDeclaration(st)) {
    if (st.name) { info.classes.add(st.name.text); info.all.add(st.name.text); }
    return info;
  }
  if (ts.isBlock(st) || ts.isForStatement(st) || ts.isForInStatement(st) || ts.isForOfStatement(st)) {
    collectVarNames(st, info.vars);
    for (const n of info.vars) info.all.add(n);
  }
  return info;
}

const stmtInfos = stmts.map(stmtDeclInfo);
const stmtSection = new Array(stmts.length);
SECTIONS.forEach((sec, si) => { for (let i = sec.start; i <= sec.end; i++) stmtSection[i] = si; });

const owner = new Map();
const ownerCount = new Map();
const declSetPerSection = SECTIONS.map(() => new Set());
for (let i = 0; i < stmts.length; i++) {
  const si = stmtSection[i];
  for (const n of stmtInfos[i].all) {
    declSetPerSection[si].add(n);
    ownerCount.set(n, (ownerCount.get(n) || 0) + 1);
    if (!owner.has(n)) owner.set(n, si);
  }
}
const duplicates = [...ownerCount.entries()].filter(([, c]) => c > 1).map(([n]) => n);
console.log('Duplicate top-level declarations:', duplicates.length, duplicates.slice(0, 30));

// Scope helper shared by analysis & transform
function visitWithScopes(rootNodes, initialScope, callbacks) {
  const scopes = [new Set(initialScope)];
  const isShadowed = (name) => {
    for (let i = scopes.length - 1; i >= 0; i--) if (scopes[i].has(name)) return true;
    return false;
  };

  function rec(node) {
    if (!node) return;
    callbacks.onEnterNode?.(node, isShadowed);

    if (ts.isFunctionLike(node)) {
      const fScope = new Set();
      if (node.name && ts.isIdentifier(node.name) && (ts.isFunctionExpression(node) || ts.isFunctionDeclaration(node))) fScope.add(node.name.text);
      if (node.parameters) for (const p of node.parameters) addBindingNames(p.name, fScope);
      if (node.body) collectVarNames(node.body, fScope);
      scopes.push(fScope);
      for (const child of ts.getChildren(node)) if (ts.isNode(child)) rec(child);
      scopes.pop();
      return;
    }
    if (ts.isBlock(node)) {
      const bScope = new Set();
      for (const st of node.statements) collectBlockScopedNames(st, bScope);
      scopes.push(bScope);
      for (const child of node.statements) rec(child);
      scopes.pop();
      return;
    }
    if (ts.isClassLike(node)) {
      const cScope = new Set();
      if (node.name) cScope.add(node.name.text);
      scopes.push(cScope);
      ts.forEachChild(node, (ch) => { rec(ch); });
      scopes.pop();
      return;
    }
    if (ts.isCatchClause(node)) {
      const cScope = new Set();
      if (node.variableDeclaration) addBindingNames(node.variableDeclaration.name, cScope);
      scopes.push(cScope);
      rec(node.variableDeclaration);
      rec(node.block);
      scopes.pop();
      return;
    }
    if (ts.isForStatement(node) || ts.isForInStatement(node) || ts.isForOfStatement(node)) {
      const lScope = new Set();
      if (node.initializer && ts.isVariableDeclarationList(node.initializer) && !(node.initializer.flags & ts.NodeFlags.Var)) {
        for (const d of node.initializer.declarations) addBindingNames(d.name, lScope);
      }
      scopes.push(lScope);
      ts.forEachChild(node, (ch) => { rec(ch); });
      scopes.pop();
      return;
    }
    if (ts.isSwitchStatement(node)) {
      const sScope = new Set();
      for (const clause of node.caseBlock.clauses) {
        for (const st of clause.statements) collectBlockScopedNames(st, sScope);
      }
      scopes.push(sScope);
      ts.forEachChild(node, (ch) => { rec(ch); });
      scopes.pop();
      return;
    }

    ts.forEachChild(node, (ch) => { rec(ch); });
  }

  for (const n of rootNodes) rec(n);
  return { isShadowed };
}

// Analysis pass: crossRefs and crossAssigns
const crossRefs = new Set();
const crossAssigns = [];
const crossAssignLines = {};
for (let si = 0; si < SECTIONS.length; si++) {
  const stList = stmts.slice(SECTIONS[si].start, SECTIONS[si].end + 1);
  // Use same traversal shape (forEachChild handles tokens too; Identifier tokens are leaf nodes so fine)
  const scopes = [new Set(declSetPerSection[si])];
  const isShadowed = (name) => scopes.some(s => s.has(name));
  const visit = (node) => {
    if (ts.isIdentifier(node)) {
      const name = node.text;
      if (!isShadowed(name) && owner.has(name) && owner.get(name) !== si) {
        crossRefs.add(name);
        let p = node.parent;
        const isAsg = (ts.isBinaryExpression(p) && p.left === node && p.operatorToken.kind >= ts.SyntaxKind.FirstAssignment && p.operatorToken.kind <= ts.SyntaxKind.LastAssignment) ||
          (ts.isPrefixUnaryExpression(p) && (p.operator === ts.SyntaxKind.PlusPlusToken || p.operator === ts.SyntaxKind.MinusMinusToken)) ||
          (ts.isPostfixUnaryExpression(p) && (p.operator === ts.SyntaxKind.PlusPlusToken || p.operator === ts.SyntaxKind.MinusMinusToken));
        if (isAsg) {
          crossAssigns.push({ name, section: SECTIONS[si].name, line: sf.getLineAndCharacterOfPosition(node.getStart(sf)).line + 1 });
        }
      }
      return;
    }
    // Skip property names in analysis
    if (ts.isPropertyAccessExpression(node)) { visit(node.expression); return; }
    if (ts.isPropertyAssignment(node)) {
      if (ts.isComputedPropertyName(node.name)) visit(node.name);
      visit(node.initializer);
      return;
    }
    if (ts.isBindingElement(node)) {
      if (node.propertyName && ts.isComputedPropertyName(node.propertyName)) visit(node.propertyName);
      if (node.initializer) visit(node.initializer);
      return;
    }
    if (ts.isFunctionLike(node)) {
      const fScope = new Set();
      if (node.name && ts.isIdentifier(node.name)) fScope.add(node.name.text);
      for (const p of node.parameters) addBindingNames(p.name, fScope);
      if (node.body) collectVarNames(node.body, fScope);
      scopes.push(fScope);
      ts.forEachChild(node, visit);
      scopes.pop();
      return;
    }
    if (ts.isBlock(node)) {
      const bScope = new Set();
      for (const st of node.statements) collectBlockScopedNames(st, bScope);
      scopes.push(bScope);
      ts.forEachChild(node, visit);
      scopes.pop();
      return;
    }
    if (ts.isClassLike(node)) {
      const cScope = new Set();
      if (node.name) cScope.add(node.name.text);
      scopes.push(cScope);
      ts.forEachChild(node, visit);
      scopes.pop();
      return;
    }
    if (ts.isCatchClause(node)) {
      const cScope = new Set();
      if (node.variableDeclaration) addBindingNames(node.variableDeclaration.name, cScope);
      scopes.push(cScope);
      ts.forEachChild(node, visit);
      scopes.pop();
      return;
    }
    if (ts.isForStatement(node) || ts.isForInStatement(node) || ts.isForOfStatement(node)) {
      const lScope = new Set();
      if (node.initializer && ts.isVariableDeclarationList(node.initializer) && !(node.initializer.flags & ts.NodeFlags.Var)) {
        for (const d of node.initializer.declarations) addBindingNames(d.name, lScope);
      }
      scopes.push(lScope);
      ts.forEachChild(node, visit);
      scopes.pop();
      return;
    }
    if (ts.isSwitchStatement(node)) {
      const sScope = new Set();
      for (const clause of node.caseBlock.clauses) {
        for (const st of clause.statements) collectBlockScopedNames(st, sScope);
      }
      scopes.push(sScope);
      ts.forEachChild(node, visit);
      scopes.pop();
      return;
    }
    ts.forEachChild(node, visit);
  };
  for (const st of stList) visit(st);
}

// crossMutable: mutable var/let that are crossRefs or duplicates
const crossMutable = new Set(duplicates);
for (const name of crossRefs) {
  const stInfo = stmtInfos.find((inf, i) => owner.get(name) === stmtSection[i] && inf.all.has(name));
  let isVarOrLet = false;
  for (let i = 0; i < stmts.length; i++) {
    if (owner.get(name) === stmtSection[i] && stmtInfos[i].all.has(name)) {
      if (stmtInfos[i].vars.has(name) || stmtInfos[i].lexical.has(name)) isVarOrLet = true;
    }
  }
  if (isVarOrLet) crossMutable.add(name);
}
const nonMutableAssigns = crossAssigns.filter(a => !crossMutable.has(a.name));
console.log('owner size:', owner.size, 'crossRefs:', crossRefs.size, 'crossMutable:', crossMutable.size, 'nonMutable cross assigns:', nonMutableAssigns.length, nonMutableAssigns.slice(0, 10));

const ctxId = ts.factory.createIdentifier('__ctx');
const eqToken = () => ts.factory.createToken(ts.SyntaxKind.EqualsToken);
const makeCtxProp = (name) => ts.factory.createPropertyAccessExpression(ts.factory.createIdentifier('__ctx'), ts.factory.createIdentifier(name));

const printer = ts.createPrinter({ newLine: ts.NewLineKind.LineFeed });
const outRoot = path.join(root, 'src');

function isNonRefIdentifier(n) {
  const p = n.parent;
  if (!p) return false;
  if (ts.isPropertyAccessExpression(p) && p.name === n) return true;
  if (ts.isPropertyAssignment(p) && p.name === n) return true;
  if (ts.isPropertyDeclaration(p) && p.name === n) return true;
  if (ts.isMethodDeclaration(p) && p.name === n) return true;
  if ((ts.isGetAccessor(p) || ts.isSetAccessor(p)) && p.name === n) return true;
  if (ts.isBindingElement(p) && p.propertyName === n) return true;
  if (ts.isLabeledStatement(p) && p.label === n) return true;
  if ((ts.isBreakStatement(p) || ts.isContinueStatement(p)) && p.label === n) return true;
  if (ts.isPropertySignature(p) && p.name === n) return true;
  return false;
}

function transformNode(rootNode, si, localRootNames) {
  const transformer = (context) => {
    const scopes = [new Set(localRootNames)];
    const isShadowed = (name) => scopes.some(s => s.has(name));

    const visit = (n) => {
      if (!n) return undefined;

      if (ts.isShorthandPropertyAssignment(n)) {
        const name = n.name.text;
        if (owner.has(name) && !isShadowed(name) && (crossMutable.has(name) || owner.get(name) !== si)) {
          return ts.factory.createPropertyAssignment(ts.factory.createIdentifier(name), makeCtxProp(name));
        }
        return n;
      }

      if (ts.isIdentifier(n)) {
        const name = n.text;
        if (!owner.has(name) || isShadowed(name) || isNonRefIdentifier(n)) return n;
        if (crossMutable.has(name) || (owner.get(name) !== si && crossRefs.has(name))) {
          return makeCtxProp(name);
        }
        return n;
      }

      if (ts.isFunctionLike(n)) {
        const fScope = new Set();
        if (n.name && ts.isIdentifier(n.name)) fScope.add(n.name.text);
        for (const p of n.parameters) addBindingNames(p.name, fScope);
        if (n.body) collectVarNames(n.body, fScope);
        scopes.push(fScope);
        const r = ts.visitEachChild(n, visit, context);
        scopes.pop();
        return r;
      }
      if (ts.isBlock(n)) {
        const bScope = new Set();
        for (const st of n.statements) collectBlockScopedNames(st, bScope);
        scopes.push(bScope);
        const r = ts.visitEachChild(n, visit, context);
        scopes.pop();
        return r;
      }
      if (ts.isClassLike(n)) {
        const cScope = new Set();
        if (n.name) cScope.add(n.name.text);
        scopes.push(cScope);
        const r = ts.visitEachChild(n, visit, context);
        scopes.pop();
        return r;
      }
      if (ts.isCatchClause(n)) {
        const cScope = new Set();
        if (n.variableDeclaration) addBindingNames(n.variableDeclaration.name, cScope);
        scopes.push(cScope);
        const r = ts.visitEachChild(n, visit, context);
        scopes.pop();
        return r;
      }
      if (ts.isForStatement(n) || ts.isForInStatement(n) || ts.isForOfStatement(n)) {
        const lScope = new Set();
        if (n.initializer && ts.isVariableDeclarationList(n.initializer) && !(n.initializer.flags & ts.NodeFlags.Var)) {
          for (const d of n.initializer.declarations) addBindingNames(d.name, lScope);
        }
        scopes.push(lScope);
        const r = ts.visitEachChild(n, visit, context);
        scopes.pop();
        return r;
      }
      if (ts.isSwitchStatement(n)) {
        const sScope = new Set();
        for (const clause of n.caseBlock.clauses) for (const st of clause.statements) collectBlockScopedNames(st, sScope);
        scopes.push(sScope);
        const r = ts.visitEachChild(n, visit, context);
        scopes.pop();
        return r;
      }

      return ts.visitEachChild(n, visit, context);
    };

    return (node) => visit(node);
  };
  return ts.transform(rootNode, [transformer]).transformed[0];
}

for (let si = 0; si < SECTIONS.length; si++) {
  const sec = SECTIONS[si];
  const stList = stmts.slice(sec.start, sec.end + 1);
  const localRootNames = [...declSetPerSection[si]].filter(n => !crossMutable.has(n));
  const outStmts = [];

  for (let li = 0; li < stList.length; li++) {
    const gi = sec.start + li;
    const st = stList[li];
    const inf = stmtInfos[gi];

    if (ts.isVariableStatement(st)) {
      const isVar = !!(st.declarationList.flags & ts.NodeFlags.Var);
      let localDecls = [];
      const flushLocal = () => {
        if (localDecls.length) {
          const vds = ts.factory.updateVariableDeclarationList(st.declarationList, localDecls);
          outStmts.push(ts.factory.updateVariableStatement(st, undefined, vds));
          localDecls = [];
        }
      };
      for (const d of st.declarationList.declarations) {
        const dNames = new Set();
        addBindingNames(d.name, dNames);
        const sharedNames = [...dNames].filter(n => crossMutable.has(n));
        if (sharedNames.length && ts.isIdentifier(d.name)) {
          flushLocal();
          const initExpr = d.initializer ? transformNode(d.initializer, si, localRootNames) : undefined;
          if (initExpr) {
            outStmts.push(ts.factory.createExpressionStatement(
              ts.factory.createBinaryExpression(makeCtxProp(d.name.text), eqToken(), initExpr)
            ));
          }
          continue;
        }
        const newInit = d.initializer ? transformNode(d.initializer, si, localRootNames) : undefined;
        localDecls.push(ts.factory.updateVariableDeclaration(d, d.name, d.exclamationToken, d.type, newInit));
      }
      flushLocal();
      for (const n of [...inf.lexical].sort()) {
        if (!crossMutable.has(n) && crossRefs.has(n)) {
          outStmts.push(ts.factory.createExpressionStatement(
            ts.factory.createBinaryExpression(makeCtxProp(n), eqToken(), ts.factory.createIdentifier(n))
          ));
        }
      }
      continue;
    }

    outStmts.push(transformNode(st, si, localRootNames));
    for (const n of [...inf.funcs, ...inf.classes].sort()) {
      if (crossRefs.has(n)) {
        outStmts.push(ts.factory.createExpressionStatement(
          ts.factory.createBinaryExpression(makeCtxProp(n), eqToken(), ts.factory.createIdentifier(n))
        ));
      }
    }
  }

  const body = outStmts.map(s => printer.printNode(ts.EmitHint.Unspecified, s, sf)).join('\n');
  const fileBody = `// @ts-nocheck\nexport function init(__ctx: any): void {\n${body}\n}\n`;
  const absOut = path.join(root, sec.file);
  fs.mkdirSync(path.dirname(absOut), { recursive: true });
  fs.writeFileSync(absOut, fileBody);
}

const imports = SECTIONS.map((s, i) => `import { init as init${i} } from '../${s.file.replace(/^src\//, '').replace(/\.ts$/, '')}';`).join('\n');
const calls = SECTIONS.map((s, i) => `  init${i}(ctx); // ${s.name}`).join('\n');
const runtimeTs = `${imports}

export function createRuntimeContext(): Record<string, any> {
  const ctx: Record<string, any> = Object.create(null);
${calls}
  return ctx;
}
`;
fs.mkdirSync(path.join(root, 'src/runtime'), { recursive: true });
fs.writeFileSync(path.join(root, 'src/runtime/engineRuntime.ts'), runtimeTs);
console.log('De-bundle complete.');
