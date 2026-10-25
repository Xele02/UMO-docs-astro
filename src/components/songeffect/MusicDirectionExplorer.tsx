import React, { useMemo, useState } from "react";
import "./MusicDirectionExplorer.css";
import DivaLink from "@components/diva/DivaLink/Component";
import { DivaLinkType, pageDataDivaLinkSpec } from "@components/diva/DivaLink/helpers_client";
import { PageDataSpecBuilder, type PageDataSpecBuilderInfer } from "@components/pagedatabuilder/helpers_client";
import { CostumeLink } from "@components/costume/CostumeLink/Component";
import { ValkyrieLink } from "@components/valkyrie/ValkyrieLink/Component";
import { pageDataValkyrieLinkSpec, ValkyrieLinkType } from "@components/valkyrie/ValkyrieLink/helpers_client";
import { CostumeLinkType, pageDataCostumeLinkSpec } from "@components/costume/CostumeLink/helpers_client";
import { CostumeImageType } from "@components/costume/CostumeImage/helpers_client";

export type DirectionRule = {
  divaId?: number | string;
  costumeModelId?: number | string;
  valkyrieId?: number | string;
  pilotId?: number | string;
  positionId?: number | string;
  directionGroupId?: number | string;
};

export type MikeReplaceRule = {
  divaId?: number | string;
  costumeModelId?: number | string;
};

export type DirectionAssetEntry = {
  // MusicDirectionParam (simple format) fields
  bundleId?: number | string;
  divaId?: number | string;
  costumeModelId?: number | string;
  valkyrieId?: number | string;
  pilotId?: number | string;
  positionId?: number | string;
  directionGroupId?: number | string;
  m_bundleId?: number | string;
  m_resourceGroupId?: number | string;
  m_attachDivaId?: number | string;
  m_specialDirectionDataList?: DirectionRule[];
  m_mikeReplaceTargetDataList?: MikeReplaceRule[];
  [key: string]: unknown;
};

export type MusicDirectionJson = {
  m_basaraPositionId?: number | string;
  m_mikeReplaceTargetList?: DirectionAssetEntry[];
  m_stageLightingList?: DirectionAssetEntry[];
  m_cameraClipList?: DirectionAssetEntry[];
  m_divaClipList?: DirectionAssetEntry[];
  m_stagePrefabList?: DirectionAssetEntry[];
  m_divaPrefabList?: DirectionAssetEntry[];
  m_voiceChangerList?: DirectionAssetEntry[];
  m_movieList?: DirectionAssetEntry[];
  m_stageChangerList?: DirectionAssetEntry[];
  m_startOffsetSec?: number | string;
  m_psylliumOverride?: boolean | string;
  m_psylliumColor?: string;
  m_mikeStandOffsetRate?: number | string;
  [key: string]: unknown;
};

export type ConditionSetting = {
  divaId: number;
  costumeModelId: number;
  valkyrieId: number;
  pilotId: number;
  positionId: number;
  groupId: number;
};

type AssetCategory = { key: keyof MusicDirectionJson & string; label: string };
const CATEGORIES: AssetCategory[] = [
  { key: "m_mikeReplaceTargetList", label: "Mike replacement" },
  { key: "m_stageLightingList", label: "Stage lighting" },
  { key: "m_cameraClipList", label: "Camera clip" },
  { key: "m_divaClipList", label: "Diva clip" },
  { key: "m_stagePrefabList", label: "Stage prefab" },
  { key: "m_divaPrefabList", label: "Diva prefab" },
  { key: "m_voiceChangerList", label: "Voice changer" },
  { key: "m_movieList", label: "Special movie" },
  { key: "m_stageChangerList", label: "Stage change" },
];

const DEFAULT_SETTING: ConditionSetting = {
  divaId: 1, costumeModelId: 0, valkyrieId: 0,
  pilotId: 0, positionId: 1, groupId: 0,
};
const n = (value: unknown): number => {
  const parsed = Number(value ?? 0);
  return Number.isFinite(parsed) ? parsed : 0;
};
const val = (value: unknown): string => value == null ? "—" : String(value);
function psylliumCssColor(value: unknown): string {
  const raw = String(value ?? "").trim().replace(/^#/, "");
  if (/^[0-9a-fA-F]{8}$/.test(raw)) return `#${raw.slice(0, 6)}`; // Unity ColorUtility commonly uses RRGGBBAA.
  if (/^[0-9a-fA-F]{6}$/.test(raw)) return `#${raw}`;
  if (/^[0-9a-fA-F]{3}$/.test(raw)) return `#${raw}`;
  return "transparent";
}

function isSimpleParam(data: MusicDirectionJson): boolean {
  const keys = CATEGORIES.flatMap(category => (data[category.key] as DirectionAssetEntry[] | undefined) ?? []);
  return keys.some(entry => Object.prototype.hasOwnProperty.call(entry, "bundleId") || Object.prototype.hasOwnProperty.call(entry, "divaId"));
}

/** Convert MusicDirectionParam entries to the common display model without changing their semantics. */
function normalizeEntries(entries: DirectionAssetEntry[], category: string, simple: boolean): DirectionAssetEntry[] {
  if (!simple) return entries;
  return entries.map(entry => ({
    ...entry,
    m_bundleId: entry.bundleId,
    m_resourceGroupId: entry.directionGroupId,
    m_attachDivaId: 0,
    m_specialDirectionDataList: category === "m_mikeReplaceTargetList" ? undefined : [{
      divaId: entry.divaId, costumeModelId: entry.costumeModelId,
      valkyrieId: entry.valkyrieId, pilotId: entry.pilotId,
      positionId: entry.positionId, directionGroupId: entry.directionGroupId,
    }],
    m_mikeReplaceTargetDataList: category === "m_mikeReplaceTargetList" ? [{ divaId: entry.divaId, costumeModelId: entry.costumeModelId }] : undefined,
  }));
}

function ruleMatchesSetting(rule: DirectionRule, setting: ConditionSetting): boolean {
  const diva = n(rule.divaId);
  let divaValid = true;
  if (diva !== 0) {
    divaValid = diva === setting.divaId;
    if (diva < 0) divaValid = diva === setting.divaId || Math.abs(diva) !== setting.divaId;
  }
  const costumeValid = n(rule.costumeModelId) <= 0 || n(rule.costumeModelId) === setting.costumeModelId;
  const valkyrieValid = n(rule.valkyrieId) <= 0 || n(rule.valkyrieId) === setting.valkyrieId;
  const pilotValid = n(rule.pilotId) <= 0 || n(rule.pilotId) === setting.pilotId;
  const positionValid = n(rule.positionId) < 1 || n(rule.positionId) === setting.positionId;
  return divaValid && costumeValid && valkyrieValid && pilotValid && positionValid;
}

/** Mirrors SpecialDirectionData.IsFulfill(List<ConditionSetting>) in the supplied C#. */
function ruleMatches(rule: DirectionRule, settings: ConditionSetting[], simple = false): boolean {
  const diva = n(rule.divaId);
  if (!simple && diva < 0 && n(rule.positionId) === 0 &&
      settings.some(setting => Math.abs(diva) === setting.divaId)) return false;
  return settings.some(setting => ruleMatchesSetting(rule, setting));
}

type RuleResult = { rule: DirectionRule; index: number; matched: boolean; evaluated: boolean };
type GroupResult = { id: number; valid: boolean; rules: RuleResult[] };
type Evaluation = {
  valid: boolean;
  matchedRules: DirectionRule[];
  groups: GroupResult[];
};

/**
 * Mirrors SpecialDirectionDataList.CheckFulfill:
 * iterate in JSON order; a failed rule invalidates its directionGroupId and
 * subsequent rules in that group are skipped; successful rules already added
 * to the result remain in the returned list if any group ends valid.
 */
function evaluateEntry(entry: DirectionAssetEntry, settings: ConditionSetting[], simple = false): Evaluation {
  const rules = entry.m_specialDirectionDataList ?? [];
  if (rules.length === 0) return { valid: false, matchedRules: [], groups: [] };

  const groupValidity = new Map<number, boolean>();
  const groupRules = new Map<number, RuleResult[]>();
  const matchedRules: DirectionRule[] = [];

  rules.forEach((rule, index) => {
    const groupId = n(rule.directionGroupId);
    if (!groupRules.has(groupId)) groupRules.set(groupId, []);
    const list = groupRules.get(groupId)!;

    if (groupValidity.has(groupId) && groupValidity.get(groupId) === false) {
      list.push({ rule, index, matched: false, evaluated: false });
      return;
    }

    const matched = ruleMatches(rule, settings, simple);
    groupValidity.set(groupId, matched);
    list.push({ rule, index, matched, evaluated: true });
    if (matched) matchedRules.push(rule);
  });

  const groups = [...groupRules.entries()].map(([id, group]) => ({
    id, valid: groupValidity.get(id) === true, rules: group,
  }));
  const valid = [...groupValidity.values()].some(Boolean);
  return { valid, matchedRules: valid ? matchedRules : [], groups };
}

type EvaluatedEntry = {
  index: number;
  entry: DirectionAssetEntry;
  evaluation: Evaluation;
  selected: boolean;
  selectionReason: string;
  resultBundleId?: number;
  resultDivaId?: number;
};

function evaluateCategory(
  entries: DirectionAssetEntry[],
  settings: ConditionSetting[],
  simple = false,
): EvaluatedEntry[] {
  const usedResourceGroups = new Set<number>();
  return entries.map((entry, index) => {
    const evaluation = evaluateEntry(entry, settings, simple);
    if (!evaluation.valid) {
      return { index, entry, evaluation, selected: false, selectionReason: "CheckFulfill returns null." };
    }
    const resourceGroupId = n(simple ? entry.directionGroupId : entry.m_resourceGroupId);
    if (usedResourceGroups.has(resourceGroupId)) {
      return {
        index, entry, evaluation, selected: false,
        selectionReason: "A previous valid entry already uses this resource group.",
      };
    }
    usedResourceGroups.add(resourceGroupId);

    let divaId = simple ? n(entry.divaId) : 0;
    const attachId = n(entry.m_attachDivaId);
    const attached = simple ? undefined : settings.find(setting => setting.divaId === attachId);
    if (attached) {
      divaId = attached.divaId;
    } else {
      for (const rule of evaluation.matchedRules) {
        if (n(rule.divaId) > 0) {
          divaId = n(rule.divaId);
          break;
        }
        if (n(rule.positionId) > 0) {
          for (const setting of settings) {
            if (n(rule.positionId) === setting.positionId) {
              divaId = setting.divaId;
              break;
            }
          }
          // In the C# loop, only the inner setting loop breaks here;
          // subsequent matched rules can still determine/override divaId.
        }
      }
    }
    return {
      index, entry, evaluation, selected: true,
      selectionReason: simple ? "First matching entry for this directionGroupId, as in MusicDirectionParam.CheckCondition." : "First valid entry in this resource group, as in CheckCondition.",
      resultBundleId: n(entry.m_bundleId), resultDivaId: divaId,
    };
  });
}

function mikeEntryMatches(entry: DirectionAssetEntry, setting: ConditionSetting): boolean {
  const rules = entry.m_mikeReplaceTargetDataList ?? [];
  // C#: an empty MikeReplaceTargetDataList returns false; otherwise AND all rules.
  return rules.length > 0 && rules.every(rule =>
    (n(rule.divaId) < 1 || n(rule.divaId) === setting.divaId) &&
    (n(rule.costumeModelId) < 1 || n(rule.costumeModelId) === setting.costumeModelId)
  );
}


function ruleConditionStatuses(rule: DirectionRule, settings: ConditionSetting[], simple = false) {
  const diva = n(rule.divaId);
  const costume = n(rule.costumeModelId);
  const valkyrie = n(rule.valkyrieId);
  const pilot = n(rule.pilotId);
  const position = n(rule.positionId);
  // For MusicDirectionParamList, a negative diva ID with no explicit position
  // is a team-wide exclusion. Do not mark it green merely because another diva
  // (different from the excluded ID) exists in the team.
  const divaMatched = diva === 0 || (!simple && diva < 0 && position === 0
    ? !settings.some(setting => setting.divaId === Math.abs(diva))
    : settings.some(setting => diva < 0
      ? (diva === setting.divaId || Math.abs(diva) !== setting.divaId)
      : diva === setting.divaId));
  return [
    { label: "Diva", value: val(rule.divaId), matched: divaMatched },
    { label: "Costume", value: val(rule.costumeModelId), matched: costume <= 0 || settings.some(setting => costume === setting.costumeModelId) },
    { label: "Valkyrie", value: val(rule.valkyrieId), matched: valkyrie <= 0 || settings.some(setting => valkyrie === setting.valkyrieId) },
    { label: "Pilot", value: val(rule.pilotId), matched: pilot <= 0 || settings.some(setting => pilot === setting.pilotId) },
    { label: "Position", value: val(rule.positionId), matched: position < 1 || settings.some(setting => position === setting.positionId) },
  ];
}

function groupByResourceGroup(items: EvaluatedEntry[]): { id: number; items: EvaluatedEntry[] }[] {
  const groups = new Map<number, EvaluatedEntry[]>();
  items.forEach(item => {
    const id = n(item.entry.m_resourceGroupId);
    if (!groups.has(id)) groups.set(id, []);
    groups.get(id)!.push(item);
  });
  return [...groups.entries()].map(([id, groupedItems]) => ({ id, items: groupedItems }));
}

type SuggestedSetup = {
  id: number;
  settings: ConditionSetting[];
  bundleKeys: string[];
  newlyCovered: number;
};

function getActivatedBundleKeys(data: MusicDirectionJson, settings: ConditionSetting[], simple: boolean): string[] {
  const keys: string[] = [];
  for (const category of CATEGORIES) {
    const raw = (data[category.key] as DirectionAssetEntry[] | undefined) ?? [];
    const entries = normalizeEntries(raw, category.key, simple);
    if (category.key === "m_mikeReplaceTargetList") {
      entries.forEach((entry, index) => {
        if (settings.some(setting => mikeEntryMatches(entry, setting))) keys.push(`${category.key}:${index}`);
      });
    } else {
      evaluateCategory(entries, settings, simple).forEach(item => {
        if (item.selected) keys.push(`${category.key}:${item.index}`);
      });
    }
  }
  return keys;
}

/** Build practical rule-driven candidates, then greedily order them by new bundle coverage. */
function suggestSetups(data: MusicDirectionJson, slotCount: number, simple: boolean): SuggestedSetup[] {
  const count = simple ? 1 : slotCount;
  const base: ConditionSetting[] = Array.from({ length: count }, (_, index) => ({
    ...DEFAULT_SETTING, divaId: index + 1, positionId: simple ? 1 : index + 1,
  }));
  const candidates = new Map<string, ConditionSetting[]>();
  const addCandidate = (candidate: ConditionSetting[]) => {
    const normalized = candidate.map((setting, index) => ({
      ...setting, positionId: simple ? 1 : setting.positionId,
      valkyrieId: candidate[0]?.valkyrieId ?? 0, pilotId: candidate[0]?.pilotId ?? 0,
    }));
    const key = JSON.stringify(normalized.map(({divaId,costumeModelId,valkyrieId,pilotId,positionId,groupId}) => ({divaId,costumeModelId,valkyrieId,pilotId,positionId,groupId})));
    candidates.set(key, normalized);
  };
  addCandidate(base);
  for (const category of CATEGORIES) {
    if (category.key === "m_mikeReplaceTargetList") continue;
    const entries = normalizeEntries((data[category.key] as DirectionAssetEntry[] | undefined) ?? [], category.key, simple);
    for (const entry of entries) {
      for (const rule of entry.m_specialDirectionDataList ?? []) {
        for (let slot = 0; slot < count; slot++) {
          const candidate = base.map(setting => ({ ...setting }));
          const diva = n(rule.divaId);
          if (diva > 0) {
            const occupant = candidate.findIndex((setting, i) => i !== slot && setting.divaId === diva);
            if (occupant >= 0) candidate[occupant].divaId = candidate[slot].divaId;
            candidate[slot].divaId = diva;
          }
          if (n(rule.costumeModelId) > 0) candidate[slot].costumeModelId = n(rule.costumeModelId);
          if (!simple && n(rule.positionId) >= 1) {
            const position = n(rule.positionId);
            const occupant = candidate.findIndex((setting, i) => i !== slot && setting.positionId === position);
            if (occupant >= 0) candidate[occupant].positionId = candidate[slot].positionId;
            candidate[slot].positionId = position;
          }
          if (n(rule.valkyrieId) > 0) candidate.forEach(setting => { setting.valkyrieId = n(rule.valkyrieId); });
          if (n(rule.pilotId) > 0) candidate.forEach(setting => { setting.pilotId = n(rule.pilotId); });
          addCandidate(candidate);
        }
      }
    }
  }
  const remaining = [...candidates.values()].map(settings => ({ settings, keys: getActivatedBundleKeys(data, settings, simple) }));
  const covered = new Set<string>();
  const selected: SuggestedSetup[] = [];
  while (remaining.length && selected.length < 8) {
    let bestIndex = -1;
    let bestNew: string[] = [];
    for (let i = 0; i < remaining.length; i++) {
      const fresh = remaining[i].keys.filter(key => !covered.has(key));
      if (fresh.length > bestNew.length) { bestIndex = i; bestNew = fresh; }
    }
    if (bestIndex < 0 || bestNew.length === 0) break;
    const best = remaining.splice(bestIndex, 1)[0];
    bestNew.forEach(key => covered.add(key));
    selected.push({ id: selected.length + 1, settings: best.settings, bundleKeys: best.keys, newlyCovered: bestNew.length });
  }
  return selected;
}

export const pageDataMusicDirectionSpec = new PageDataSpecBuilder()
  .addBuilder(pageDataDivaLinkSpec)
  .addBuilder(pageDataCostumeLinkSpec)
  .addBuilder(pageDataValkyrieLinkSpec)
  .addFlag("MusicDirectionExplorerFlag")
type PageDataMusicDirection = PageDataSpecBuilderInfer<typeof pageDataMusicDirectionSpec>

export type MusicDirectionExplorerProps = {
  /** Maximum number of divas in the composition. Supported values: 1, 2, 3, or 5. Defaults to 5. */
  maxDivas?: 1 | 2 | 3 | 5;
  /** Parsed JSON object, e.g. the object returned by JSON.parse(). */
  data: MusicDirectionJson;
  /** Optional initial composition. Defaults to one diva in position 1. */
  initialSettings?: ConditionSetting[];
  /** Optional heading displayed above the explorer. */
  title?: string;
  pageData: PageDataMusicDirection;
};

export default function MusicDirectionExplorer({
  data,
  initialSettings,
  maxDivas = 5,
  title = "Music Direction — JSON Explorer",
  pageData,
}: MusicDirectionExplorerProps) {
  const simpleFormat = useMemo(() => isSimpleParam(data), [data]);
  const effectiveMaxDivas = simpleFormat ? 1 : maxDivas;
  const [settings, setSettings] = useState<ConditionSetting[]>(() => {
    const source = initialSettings?.length ? initialSettings.slice(0, effectiveMaxDivas) : [{ ...DEFAULT_SETTING }];
    const sharedValkyrieId = source[0]?.valkyrieId ?? 0;
    const sharedPilotId = source[0]?.pilotId ?? 0;
    return source.map((setting, index) => ({
      ...setting,
      positionId: simpleFormat ? 1 : ([1, 2, 3, 4, 5].includes(setting.positionId) ? setting.positionId : index + 1),
      valkyrieId: sharedValkyrieId,
      pilotId: sharedPilotId,
    }));
  });
  const [selectedCategory, setSelectedCategory] = useState<string>("m_cameraClipList");
  const [showRaw, setShowRaw] = useState(false);
  const [showCompositionEditor, setShowCompositionEditor] = useState(false);
  const [showCompactOverview, setShowCompactOverview] = useState(true);
  const suggestedSetups = useMemo(() => suggestSetups(data, effectiveMaxDivas, simpleFormat), [data, effectiveMaxDivas, simpleFormat]);

  const rawEntries = (data[selectedCategory] as DirectionAssetEntry[] | undefined) ?? [];
  const displayEntries = useMemo(() => normalizeEntries(rawEntries, selectedCategory, simpleFormat), [rawEntries, selectedCategory, simpleFormat]);
  const evaluated = useMemo(
    () => selectedCategory === "m_mikeReplaceTargetList"
      ? [] : evaluateCategory(displayEntries, settings, simpleFormat),
    [displayEntries, selectedCategory, settings, simpleFormat],
  );
  const activeMikeCount = selectedCategory === "m_mikeReplaceTargetList"
    ? displayEntries.filter(entry => settings.some(setting => mikeEntryMatches(entry, setting))).length : 0;
  const compactOverview = useMemo(() => CATEGORIES.map(category => {
    const source = (data[category.key] as DirectionAssetEntry[] | undefined) ?? [];
    const normalized = normalizeEntries(source, category.key, simpleFormat);
    if (category.key === "m_mikeReplaceTargetList") {
      return { ...category, groups: [{ id: 0, items: normalized.map((entry, index) => ({
        entry, index, selected: settings.some(setting => mikeEntryMatches(entry, setting)), valid: settings.some(setting => mikeEntryMatches(entry, setting)), evaluation: undefined as Evaluation | undefined,
      })) }] };
    }
    const items = evaluateCategory(normalized, settings, simpleFormat).map(item => ({
      entry: item.entry, index: item.index, selected: item.selected, valid: item.evaluation.valid, evaluation: item.evaluation,
    }));
    const groups = new Map<number, typeof items>();
    items.forEach(item => {
      const groupId = n(simpleFormat ? item.entry.directionGroupId : item.entry.m_resourceGroupId);
      if (!groups.has(groupId)) groups.set(groupId, []);
      groups.get(groupId)!.push(item);
    });
    return { ...category, groups: [...groups.entries()].map(([id, groupedItems]) => ({ id, items: groupedItems })) };
  }), [data, settings, simpleFormat]);
  const validCount = evaluated.filter(item => item.evaluation.valid).length;
  const selectedCount = evaluated.filter(item => item.selected).length;

  function updateSetting(index: number, key: keyof ConditionSetting, value: number) {
    setSettings(previous => previous.map((setting, i) => i === index ? { ...setting, [key]: value } : setting));
  }
  function addSetting() {
    setSettings(previous => {
      if (simpleFormat || previous.length >= effectiveMaxDivas) return previous;
      const usedPositions = new Set(previous.map(setting => setting.positionId));
      const nextPosition = [1, 2, 3, 4, 5].find(position => !usedPositions.has(position)) ?? previous.length + 1;
      const usedDivaIds = new Set(previous.map(setting => setting.divaId));
      const nextDivaId = Array.from({ length: 9 }, (_, i) => i + 1).find(divaId => !usedDivaIds.has(divaId)) ?? 1;
      const sharedValkyrieId = previous[0]?.valkyrieId ?? 0;
      const sharedPilotId = previous[0]?.pilotId ?? 0;
      return [...previous, {
        divaId: nextDivaId, costumeModelId: 0, valkyrieId: sharedValkyrieId,
        pilotId: sharedPilotId, positionId: nextPosition, groupId: 0,
      }];
    });
  }
  function updateSharedPair(key: "valkyrieId" | "pilotId", value: number) {
    setSettings(previous => previous.map(setting => ({ ...setting, [key]: value })));
  }
  function updateDivaId(index: number, divaId: number) {
    setSettings(previous => {
      const currentDivaId = previous[index]?.divaId;
      if (currentDivaId === undefined || currentDivaId === divaId) return previous;
      const occupantIndex = previous.findIndex((setting, i) => i !== index && setting.divaId === divaId);

      // Diva IDs stay unique: selecting an occupied ID swaps the two divas' IDs.
      return previous.map((setting, i) => {
        if (i === index) return { ...setting, divaId };
        if (i === occupantIndex) return { ...setting, divaId: currentDivaId };
        return setting;
      });
    });
  }
  function updatePosition(index: number, positionId: number) {
    if (simpleFormat) return;
    setSettings(previous => {
      const currentPosition = previous[index]?.positionId;
      if (currentPosition === undefined || currentPosition === positionId) return previous;
      const occupantIndex = previous.findIndex((setting, i) => i !== index && setting.positionId === positionId);

      // Positions stay unique: selecting an occupied position swaps the two divas.
      return previous.map((setting, i) => {
        if (i === index) return { ...setting, positionId };
        if (i === occupantIndex) return { ...setting, positionId: currentPosition };
        return setting;
      });
    });
  }
  function removeSetting(index: number) {
    setSettings(previous => previous.length > 1 ? previous.filter((_, i) => i !== index) : previous);
  }

  return (
    <section className="not-content mde">
      <header className="mde__header">
        <h2>{title}</h2>
        <p>Inspect rules and simulate resource selection using the supplied JSON object.</p>
      </header>

      <section className="mde__panel mde__metadataPanel">
        <div className="mde__topline"><h3>Metadata</h3></div>
        <dl className="mde__metadataGrid">
          <div><dt>Basara position</dt><dd>{val(data.m_basaraPositionId)}</dd></div>
          <div><dt>Start offset</dt><dd>{val(data.m_startOffsetSec)} s</dd></div>
          <div><dt>Psyllium override</dt><dd>{val(data.m_psylliumOverride)}</dd></div>
          <div><dt>Psyllium color</dt><dd className="mde__colorValue"><span className="mde__colorSwatch" style={{ backgroundColor: psylliumCssColor(data.m_psylliumColor) }} aria-label={`Psyllium color ${val(data.m_psylliumColor)}`} /> <code>{val(data.m_psylliumColor)}</code></dd></div>
          <div><dt>Mike stand offset</dt><dd>{val(data.m_mikeStandOffsetRate)}</dd></div>
        </dl>
      </section>

      <section className="mde__panel mde__composition">
        <div className="mde__topline">
          <div><h3>Composition</h3><p className="mde__muted">{simpleFormat ? "Single-diva setup · Position 1" : `${settings.length} slot${settings.length === 1 ? "" : "s"} configured`}</p></div>
          <button type="button" aria-expanded={showCompositionEditor} onClick={() => setShowCompositionEditor(value => !value)}>{showCompositionEditor ? "Hide setup" : "Edit setup"} {showCompositionEditor ? "▲" : "▼"}</button>
        </div>
        <div className="mde__compositionSummary">
          {[...settings].sort((a, b) => a.positionId - b.positionId).map((setting, index) => <div className="mde__compositionSlot" key={`${setting.positionId}-${index}`}>
            <strong>{simpleFormat ? "Diva setup · Position 1" : `Position ${setting.positionId}`}</strong>
            <span>Diva {setting.divaId} · Costume {setting.costumeModelId}<div className="inline_item_image3">{setting.divaId != 0 ? <DivaLink divaId={setting.divaId} type={DivaLinkType.Image} pageData={pageData}/> : ""}{setting.divaId != 0 && setting.costumeModelId != 0 ? <CostumeLink pageData={pageData} divaId={setting.divaId} divaCosId={setting.costumeModelId} type={CostumeLinkType.Image} innerType={CostumeImageType.Item} /> : ""}</div></span>
            <span className="mde__muted">Direction group {setting.groupId}</span>
          </div>)}
          <div className="mde__compositionSlot mde__sharedPairSummary">
            <strong>Shared Valkyrie / Pilot</strong>
            <span>Valkyrie {settings[0]?.valkyrieId ?? 0} · Pilot {settings[0]?.pilotId ?? 0}{settings[0]?.valkyrieId != 0 ? <ValkyrieLink pageData={pageData} id={settings[0]?.valkyrieId} type={ValkyrieLinkType.Image} /> : ""}</span>
            <span className="mde__muted">One pair for the whole composition</span>
          </div>
        </div>
        <div className="mde__suggestedSetups">
          <div className="mde__topline"><div><h4>Suggested setups</h4><p className="mde__muted">Greedy coverage: the first setup activates the most bundles; each following setup prioritizes bundles not covered by earlier suggestions.</p></div></div>
          {suggestedSetups.length === 0 ? <p className="mde__muted">No activating setup could be inferred from the rules in this JSON.</p> : <div className="mde__presetList">
            {suggestedSetups.map((preset, index) => <article className="mde__preset" key={preset.id}>
              <div className="mde__presetInfo"><strong>{`Sample Team #${index + 1}`}</strong><span>{preset.bundleKeys.length} activated bundle{preset.bundleKeys.length === 1 ? "" : "s"}</span><span className="mde__muted">+{preset.newlyCovered} newly covered</span></div>
              <div className="mde__presetDivas">{preset.settings.map(setting => <span key={`${setting.divaId}-${setting.positionId}`}>Pos. {setting.positionId}: Diva {setting.divaId} · Costume {setting.costumeModelId}</span>)}</div>
              <button type="button" onClick={() => { setSettings(preset.settings.map(setting => ({ ...setting }))); }}>Apply setup</button>
            </article>)}
          </div>}
        </div>
        {showCompositionEditor && <div className="mde__editor">
          <div className="mde__topline"><p className="mde__muted">{simpleFormat ? "MusicDirectionParam uses exactly one diva setup at position 1, with one shared Valkyrie/Pilot pair." : `Up to ${maxDivas} divas. Each diva has one costume and a unique position from 1 to 5. Valkyrie/Pilot is shared by the whole composition.`}</p><div className="mde__actions">{!simpleFormat && <button type="button" onClick={addSetting} disabled={settings.length >= effectiveMaxDivas}>＋ Add a diva ({settings.length}/{effectiveMaxDivas})</button>}<button type="button" onClick={() => setSettings([{ ...DEFAULT_SETTING, positionId: 1 }])}>Reset</button></div></div>
          <div className="mde__sharedPairEditor">
            <strong>Shared Valkyrie / Pilot</strong>
            <div className="mde__fields">
              {([["valkyrieId", "Valkyrie ID"], ["pilotId", "Pilot ID"]] as ["valkyrieId" | "pilotId", string][]).map(([key, label]) => <label className="mde__field" key={key}><span>{label}</span><input type="number" value={settings[0]?.[key] ?? 0} onChange={event => updateSharedPair(key, Number(event.currentTarget.value))} /></label>)}
            </div>
          </div>
          {settings.map((setting, index) => <div className="mde__setting" key={index}>
            <div className="mde__topline"><strong>{simpleFormat ? "Diva setup" : `Diva ${index + 1}`}</strong>{!simpleFormat && <button type="button" onClick={() => removeSetting(index)} disabled={settings.length === 1}>Remove</button>}</div>
            <div className="mde__fields">
              <label className="mde__field"><span>Diva ID (1–9)</span><select value={setting.divaId} onChange={event => updateDivaId(index, Number(event.currentTarget.value))}>{Array.from({ length: 9 }, (_, i) => i + 1).map(divaId => <option key={divaId} value={divaId}>Diva {divaId}</option>)}</select></label>
              <label className="mde__field"><span>Costume ID</span><input type="number" value={setting.costumeModelId} onChange={event => updateSetting(index, "costumeModelId", Number(event.currentTarget.value))} /></label>
              {simpleFormat ? <label className="mde__field"><span>Position</span><input type="number" value={1} readOnly disabled /></label> : <label className="mde__field"><span>Position (1–5)</span><select value={setting.positionId} onChange={event => updatePosition(index, Number(event.currentTarget.value))}>{[1, 2, 3, 4, 5].map(position => <option key={position} value={position}>Position {position}</option>)}</select></label>}
              <label className="mde__field"><span>Direction group ID</span><input type="number" value={setting.groupId} onChange={event => updateSetting(index, "groupId", Number(event.currentTarget.value))} /></label>
            </div>
          </div>)}
        </div>}
      </section>
      <section className="mde__panel mde__resultsPanel" aria-label="Asset selection results">
        <div className="mde__viewSwitch">
          <div><h3>{showCompactOverview ? "Quick selection overview" : "Detailed rules"}</h3><p className="mde__muted">{showCompactOverview ? "Green = selected · Red = not selected. Hover or focus a bundle to inspect its rules." : "Detailed evaluation of rules and final selection."}</p></div>
          <button type="button" aria-pressed={!showCompactOverview} onClick={() => setShowCompactOverview(value => !value)}>{showCompactOverview ? "Show detailed view" : "Show compact view"}</button>
        </div>
        {showCompactOverview && <div className="mde__quickOverview" aria-label="Compact asset selection overview">
        <div className="mde__quickRows">
          {compactOverview.map(category => {
            const count = category.groups.reduce((sum, group) => sum + group.items.length, 0);
            return <div className="mde__quickRow" key={category.key}>
              <div className="mde__quickType"><strong>{category.label}</strong></div>
              <div className="mde__quickGroups">
                {count === 0 ? <span className="mde__quickEmpty">No bundles</span> : category.groups.map(group => <div className="mde__quickGroup" key={group.id}>
                  <div className="mde__bundleTiles">
                    {group.items.map(item => {
                      const rules = item.evaluation?.groups ?? [];
                      const tooltipId = `mde-bundle-${category.key}-${group.id}-${item.index}`;
                      return <div className={`mde__bundleTile ${item.selected ? "is-selected" : "is-not-selected"}`} key={`${item.index}-${val(item.entry.m_bundleId)}`} tabIndex={0} aria-describedby={tooltipId}>
                        <span className="mde__bundleId">{val(item.entry.m_bundleId ?? item.entry.bundleId ?? item.index)}</span>
                        <div className="mde__bundleTooltip" id={tooltipId} role="tooltip">
                          <strong>Bundle {val(item.entry.m_bundleId ?? item.entry.bundleId ?? item.index)}</strong>
                          <p className={item.valid ? "is-ok-text" : "is-no-text"}>{category.key === "m_mikeReplaceTargetList" ? (item.valid ? "Mike replacement conditions match" : "Mike replacement conditions do not match") : item.valid ? "Rules: at least one direction group is valid" : "Rules: no valid direction group"}</p>
                          {rules.length === 0 && category.key !== "m_mikeReplaceTargetList" ? <p>No rules available.</p> : rules.map(ruleGroup => <div className="mde__tooltipGroup" key={ruleGroup.id}>
                            <div className="mde__tooltipGroupHead"><b>Direction group {ruleGroup.id}</b><span className={ruleGroup.valid ? "is-ok-text" : "is-no-text"}>{ruleGroup.valid ? "Valid" : "Invalid"}</span></div>
                            {ruleGroup.rules.map(result => <div className="mde__tooltipRule" key={result.index}>
                              <b>Rule {result.index + 1}</b> — {result.evaluated ? (result.matched ? "Matches" : "Does not match") : "Skipped (group already invalid)"}
                              <div className="mde__tooltipConditions">{ruleConditionStatuses(result.rule, settings, simpleFormat).filter(condition => n(condition.value) !== 0).map(condition => <span key={condition.label} className={condition.matched ? "is-ok-text" : "is-no-text"}>{condition.label}: {condition.value}</span>)}</div>
                            </div>)}
                          </div>)}
                          {category.key === "m_mikeReplaceTargetList" && <p className="mde__muted">Conditions are combined with AND.</p>}
                          {category.key !== "m_mikeReplaceTargetList" && <p className="mde__muted">{item.selected ? "This bundle is selected by the current setup." : item.valid ? "Rules match, but another bundle wins this group." : "Inspect the red conditions to see what does not match."}</p>}
                        </div>
                      </div>;
                    })}
                  </div>
                </div>)}
              </div>
            </div>;
          })}
        </div>
        </div>}

      {!showCompactOverview && <div className="mde__layout mde__detailView">
          <div className="mde__assetPicker">
            <label htmlFor="mde-asset-type">Asset type</label>
            <select id="mde-asset-type" value={selectedCategory} onChange={event => { setSelectedCategory(event.currentTarget.value); setShowRaw(false); }}>
              {CATEGORIES.map(category => {
                const entries = (data[category.key] as DirectionAssetEntry[] | undefined) ?? [];
                const active = category.key === "m_mikeReplaceTargetList" ? entries.filter(entry => settings.some(setting => mikeEntryMatches(entry, setting))).length : evaluateCategory(entries, settings).filter(item => item.evaluation.valid).length;
                return <option key={category.key} value={category.key}>{category.label} ({active}/{entries.length} valid)</option>;
              })}
            </select>
          </div>
          <div className="mde__topline">
            <div>
              <h3>{CATEGORIES.find(category => category.key === selectedCategory)?.label}</h3>
              <p className="mde__muted mde__code">{selectedCategory}</p>
            </div>
            <span className="mde__pill">{rawEntries.length} entries</span>
          </div>

          <div className="mde__stats">
            <div><strong>{rawEntries.length}</strong><span>Entries</span></div>
            <div><strong>{selectedCategory === "m_mikeReplaceTargetList" ? activeMikeCount : validCount}</strong>
              <span>{selectedCategory === "m_mikeReplaceTargetList" ? "Valid mike lists" : "CheckFulfill valid"}</span></div>
            <div><strong>{selectedCategory === "m_mikeReplaceTargetList" ? "—" : selectedCount}</strong>
              <span>{selectedCategory === "m_mikeReplaceTargetList" ? "Selection not applicable" : "Selected resources"}</span></div>
          </div>

          <div className="mde__notice">
            <strong>C# logic ({simpleFormat ? "MusicDirectionParam" : "MusicDirectionParamList"}):</strong> {simpleFormat ? "Each entry is matched against the composition. The first matching entry for each directionGroupId is selected; group ID 0 is a shared group." : "Rules are evaluated in JSON order. A failed rule invalidates its direction group, and subsequent rules in that group are skipped. If at least one group remains valid, matching rules accumulated so far are returned. Then the first valid entry in each resource group is selected."}
          </div>
          {selectedCategory !== "m_mikeReplaceTargetList" && <div className="mde__resultBundle"><strong>C# result bundle IDs</strong><span>{selectedCount ? evaluated.filter(item => item.selected).map(item => item.resultBundleId ?? 0).join(", ") : "0 (no matching resource; C# fallback)"}</span></div>}

          {rawEntries.length === 0 ? <div className="mde__empty">This list is empty in the JSON.</div> : (
            <div className="mde__entries">
              {selectedCategory === "m_mikeReplaceTargetList"
                ? displayEntries.map((entry, index) => {
                  const rules = entry.m_mikeReplaceTargetDataList ?? [];
                  const matched = settings.some(setting => mikeEntryMatches(entry, setting));
                  return <article className="mde__entry" key={index}>
                    <div className="mde__entryHead"><strong>Entry #{index + 1}</strong>
                      <span className={`mde__pill ${matched ? "is-ok" : "is-no"}`}>{matched ? "Valid list" : "Invalid list"}</span></div>
                    <p className="mde__muted">AND: every condition in this list must match the same diva.</p>
                    {rules.length === 0 ? <p>Empty list: the C# implementation returns false.</p> : rules.map((rule, ruleIndex) => {
                      const perSetting = settings.map(setting => ({
                        setting,
                        matched: (n(rule.divaId) < 1 || n(rule.divaId) === setting.divaId) &&
                          (n(rule.costumeModelId) < 1 || n(rule.costumeModelId) === setting.costumeModelId),
                      }));
                      const ok = perSetting.some(result => result.matched);
                      return <div className="mde__rule" key={ruleIndex}>
                        <div><strong>Condition {ruleIndex + 1}</strong>
                          <div className="mde__conditionList">
                            {n(rule.divaId) !== 0 && <span className={`mde__condition ${(n(rule.divaId) < 1 || settings.some(setting => n(rule.divaId) === setting.divaId)) ? "is-ok" : "is-no"}`}><span>Diva</span> {val(rule.divaId)}</span>}
                            {n(rule.costumeModelId) !== 0 && <span className={`mde__condition ${(n(rule.costumeModelId) < 1 || settings.some(setting => n(rule.costumeModelId) === setting.costumeModelId)) ? "is-ok" : "is-no"}`}><span>Costume</span> {val(rule.costumeModelId)}</span>}
                          </div></div>
                        <span className={`mde__pill ${ok ? "is-ok" : "is-no"}`}>{ok ? "Matches a diva" : "Does not match"}</span>
                      </div>;
                    })}
                  </article>;
                })
                : groupByResourceGroup(evaluated).map(resourceGroup => <section className="mde__resourceGroup" key={resourceGroup.id}>
                  <div className="mde__resourceGroupHead"><strong>{simpleFormat ? "Direction group" : "Resource group"} {resourceGroup.id}</strong><span className="mde__pill">{resourceGroup.items.length} candidate{resourceGroup.items.length === 1 ? "" : "s"}</span></div>
                  {resourceGroup.items.map(item => <article className={`mde__entry ${item.selected ? "is-selected" : "is-not-selected"}`} key={item.index}>
                  <div className="mde__entryHead">
                    <div><strong>Entry #{item.index + 1}</strong>
                      <p className="mde__muted">Bundle {val(item.entry.m_bundleId)} · {simpleFormat ? "Direction group" : "Resource group"} {val(simpleFormat ? item.entry.directionGroupId : item.entry.m_resourceGroupId)}{!simpleFormat && <> · Attached diva {val(item.entry.m_attachDivaId)}</>}</p></div>
                    <span className={`mde__pill ${item.evaluation.valid ? "is-ok" : "is-no"}`}>
                      {item.evaluation.valid ? "CheckFulfill: list returned" : "CheckFulfill: null"}
                    </span>
                  </div>
                  {(item.evaluation.groups.length === 0) ? <p className="mde__muted">No rules: CheckFulfill returns null.</p> :
                    item.evaluation.groups.map(group => <section className={`mde__group ${group.valid ? "is-valid" : "is-invalid"}`} key={group.id}>
                      <div className="mde__entryHead"><strong>Direction group {group.id}</strong>
                        <span className={`mde__pill ${group.valid ? "is-ok" : "is-no"}`}>{group.valid ? "Group valid" : "Group invalid"}</span></div>
                      {group.rules.map(result => <div className="mde__rule" key={result.index}>
                        <div><strong>Rule {result.index + 1}</strong>
                          <div className="mde__conditionList">
                            {ruleConditionStatuses(result.rule, settings, simpleFormat).filter(condition => n(condition.value) !== 0).map(condition => <span key={condition.label} className={`mde__condition ${condition.matched ? "is-ok" : "is-no"}`} title={`${condition.label} ${condition.value}: ${condition.matched ? "condition matches the setup" : "condition does not match the setup"}`}><span>{condition.label}</span> {condition.value}</span>)}
                          </div></div>
                        <span className={`mde__pill ${!result.evaluated ? "is-warn" : result.matched ? "is-ok" : "is-no"}`}>
                          {!result.evaluated ? "Not evaluated (group already invalid)" : result.matched ? "Matches" : "Does not match"}
                        </span>
                      </div>)}
                    </section>)}
                  <div className="mde__selection">
                    <div className="mde__entryHead"><strong>Final selection</strong>
                      <span className={`mde__pill ${item.selected ? "is-ok" : "is-no"}`}>{item.selected ? "Selected" : "Not selected"}</span></div>
                    <p>{item.selectionReason}</p>
                    {item.selected && <div className="mde__tags">Result bundle: {item.resultBundleId} · Result diva: {item.resultDivaId}</div>}
                    {item.evaluation.valid && <p className="mde__muted">Returned matches: {item.evaluation.matchedRules.length}</p>}
                  </div>
                </article>)}
                </section>)}
            </div>
          )}

          <div className="mde__rawToggle">
            <button type="button" onClick={() => setShowRaw(value => !value)}>
              {showRaw ? "Hide raw JSON" : "Show raw JSON"}
            </button>
          </div>
          {showRaw && <pre className="mde__raw">{JSON.stringify(rawEntries, null, 2)}</pre>}
      </div>}
      </section>
    </section>
  );
}
