import React, { useState, useEffect, useMemo } from "react";
import {
  AppState,
  UserProfile,
  WorkPreset,
  ShiftType,
  PrimeSettings,
  NotationSettings,
  WorkRegime,
  SundayRange,
  AgentStatus,
  AppConfig,
  DayEntry,
  ViewMode,
  SyndicateSite,
  UnionScore,
} from "../types";
import {
  COLORS,
  OAT_DATA_2026,
  DEFAULT_PRESETS,
  DEFAULT_CONFIG,
} from "../constants";

interface SettingsProps {
  state: AppState;
  onUpdateUser: (user: UserProfile) => void;
  onUpdatePresets: (presets: WorkPreset[]) => void;
  onUpdateEntries: (entries: DayEntry[]) => void;
  onUpdatePrimeSettings: (settings: PrimeSettings) => void;
  onUpdateNotationSettings: (settings: NotationSettings) => void;
  onUpdateConfig: (config: AppConfig) => void;
}

const getHolidays = (year: number) => {
  const holidays: Set<string> = new Set([
    `${year}-01-01`,
    `${year}-05-01`,
    `${year}-05-08`,
    `${year}-07-14`,
    `${year}-08-15`,
    `${year}-11-01`,
    `${year}-11-11`,
    `${year}-12-25`,
  ]);
  const a = year % 19,
    b = Math.floor(year / 100),
    c = year % 100;
  const d = Math.floor(b / 4),
    e = b % 4,
    f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3),
    h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4),
    k = c % 4,
    l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const n = h + l - 7 * m + 114,
    month = Math.floor(n / 31),
    day = (n % 31) + 1;
  const easter = new Date(year, month - 1, day);
  const add = (d: Date) => holidays.add(d.toISOString().split("T")[0]);
  const em = new Date(easter);
  em.setDate(easter.getDate() + 1);
  add(em);
  const as = new Date(easter);
  as.setDate(easter.getDate() + 39);
  add(as);
  const pe = new Date(easter);
  pe.setDate(easter.getDate() + 50);
  add(pe);
  return holidays;
};

const Settings: React.FC<SettingsProps> = ({
  state,
  onUpdateUser,
  onUpdatePresets,
  onUpdateEntries,
  onUpdateConfig,
}) => {
  const [isInIframe, setIsInIframe] = useState<boolean>(false);

  useEffect(() => {
    try {
      setIsInIframe(window.self !== window.top);
    } catch (e) {
      setIsInIframe(true);
    }
  }, []);



  const user = state.user;
  const [editingPreset, setEditingPreset] =
    useState<Partial<WorkPreset> | null>(null);
  const [showCaExplanation, setShowCaExplanation] = useState(false);

  const PRESET_COLOR_OPTIONS = [
    { label: "Rouge CGT", value: "bg-red-50 text-red-600 border-red-200" },
    {
      label: "Bleu Travail",
      value: "bg-blue-100 text-blue-700 border-blue-200",
    },
    { label: "Nuit", value: "bg-gray-800 text-white border-gray-900" },
    {
      label: "Violet RTT",
      value: "bg-purple-100 text-purple-700 border-purple-200",
    },
    { label: "Vert CA", value: "bg-green-100 text-green-700 border-green-200" },
    { label: "Teal", value: "bg-teal-100 text-teal-700 border-teal-200" },
    { label: "Ambre", value: "bg-amber-100 text-amber-700 border-amber-200" },
    { label: "Rose", value: "bg-pink-100 text-pink-700 border-pink-200" },
    {
      label: "Indigo",
      value: "bg-indigo-100 text-indigo-700 border-indigo-200",
    },
    { label: "Cyan", value: "bg-cyan-100 text-cyan-700 border-cyan-200" },
    {
      label: "Orange",
      value: "bg-orange-100 text-orange-700 border-orange-200",
    },
    { label: "Gris", value: "bg-gray-100 text-gray-700 border-gray-200" },
  ];

  const workedSunFedCount = useMemo(() => {
    const year = 2026;
    const holidays = getHolidays(year);
    const entriesByDate = state.entries.filter((e) =>
      e.date.startsWith(year.toString()),
    );

    let count = 0;
    entriesByDate.forEach((e) => {
      const p = state.presets.find((pre) => pre.id === e.presetId);
      if (!p) return;

      const d = new Date(e.date);
      const isWeekend = d.getDay() === 0 || d.getDay() === 6;
      const isHoliday = holidays.has(e.date);

      if (
        (p.type === ShiftType.WORK || p.type === ShiftType.NIGHT) &&
        (isWeekend || isHoliday)
      ) {
        count++;
      }
    });
    return count;
  }, [state.entries, state.presets]);

  const estimatedOat = useMemo(() => {
    if (!user) return 0;
    const isNight = user.workRegime === "Nuit";
    const dynamicSundayRange = user.sundayRange || "0-9";
    const pctKey = (user.timePercentage || 100) as
      | 100
      | 90
      | 80
      | 75
      | 70
      | 60
      | 50;

    // Utilisation de la valeur manuellement sélectionnée pour l'OAT
    const caKey = (user.oatCaDays || 25).toString();

    let oatBase = 1596;

    try {
      if (isNight) {
        const tableNuit = OAT_DATA_2026.NUIT as any;
        oatBase = tableNuit[caKey]?.[pctKey] || 1469;
      } else {
        const tableJour = OAT_DATA_2026.JOUR as any;
        const rangeTable = tableJour[dynamicSundayRange] || tableJour["0-9"];
        oatBase = rangeTable[caKey]?.[pctKey] || 1596;
      }
    } catch (e) {
      console.error(e);
    }

    return oatBase;
  }, [user]);

  if (!user) return null;

  const getOatValuationDefault = (duration: number) => {
    if (duration === 9 || duration === 12) return duration;
    if (duration === 0) return 0;
    return 7.0;
  };

  const getTteDefault = (p: WorkPreset) => {
    const globalP = state.config.globalPresets?.find(gp => gp.id === p.id);
    if (globalP && globalP.tteValue !== undefined) return globalP.tteValue;
    if (
      [
        ShiftType.WORK,
        ShiftType.FORMATION,
        ShiftType.ABSENCE,
        ShiftType.SYNDICAL,
        ShiftType.AT,
      ].includes(p.type)
    ) {
      return getOatValuationDefault(p.durationHours);
    } else if (p.type === ShiftType.CONGE_FAMILY) {
      return 7.0;
    } else if (p.type === ShiftType.NIGHT) {
      return p.durationHours + 0.76;
    } else if (
      [
        ShiftType.RTT,
        ShiftType.GREVE,
        ShiftType.GREVE_ASSIGNE,
        ShiftType.MALADIE,
        ShiftType.MATERNITE,
        ShiftType.RCA_PREV,
      ].includes(p.type)
    ) {
      return 7.0;
    }
    return 0;
  };

  const getRttDefaultValue = (p: WorkPreset) => {
    const globalP = state.config.globalPresets?.find(gp => gp.id === p.id);
    if (globalP && globalP.rttValue !== undefined) return globalP.rttValue;
    const type = p.type;
    const durationHours = p.durationHours;
    const isRttType = [
      ShiftType.WORK,
      ShiftType.NIGHT,
      ShiftType.FORMATION,
      ShiftType.SYNDICAL,
      ShiftType.RCA_PREV,
      ShiftType.GREVE_ASSIGNE,
    ].includes(type);
    if (!isRttType) return 0;
    const configRtt = state.config.rttConfig?.find(rc => rc.duration === durationHours);
    if (configRtt) return configRtt.rtt;
    if (durationHours >= 12 || durationHours === 9) return 0;
    if (durationHours === 10) return 0.7;
    return Math.round(Math.max(0, durationHours - 7.0) * 100) / 100;
  };

  useEffect(() => {
    if (editingPreset && editingPreset.startTime && editingPreset.endTime) {
      const [startH, startM] = editingPreset.startTime.split(":").map(Number);
      const [endH, endM] = editingPreset.endTime.split(":").map(Number);
      let diffMs = endH * 60 + endM - (startH * 60 + startM);
      if (diffMs < 0) diffMs += 24 * 60;
      const duration = parseFloat((diffMs / 60).toFixed(2));
      if (editingPreset.durationHours !== duration) {
        setEditingPreset((prev) =>
          prev ? { ...prev, durationHours: duration } : null,
        );
      }
    }
  }, [editingPreset?.startTime, editingPreset?.endTime]);

  const handleSavePreset = () => {
    if (!editingPreset || !editingPreset.label || !editingPreset.shortLabel) {
      alert("Pense à remplir au moins le nom et le libellé court.");
      return;
    }
    let newPresets;
    if (editingPreset.id) {
      newPresets = state.presets.map((p) =>
        p.id === editingPreset.id ? (editingPreset as WorkPreset) : p,
      );
    } else {
      const newP = {
        ...editingPreset,
        id: Date.now().toString(),
        color: editingPreset.color || COLORS.WORK,
        type: editingPreset.type || ShiftType.WORK,
        startTime: editingPreset.startTime || "08:30",
        endTime: editingPreset.endTime || "16:00",
        durationHours: editingPreset.durationHours || 7.5,
      } as WorkPreset;
      newPresets = [newP, ...state.presets];
    }
    onUpdatePresets(newPresets);
    setEditingPreset(null);
  };

  const handleDeletePreset = (id: string) => {
    if (confirm("Supprimer cet horaire ?")) {
      onUpdatePresets(state.presets.filter((p) => p.id !== id));
    }
  };

  const handleResetDefaults = () => {
    if (
      confirm(
        "Rétablir les réglages d'origine ? Tes personnalisations sur les horaires existants seront effacées, mais tes horaires créés seront conservés.",
      )
    ) {
      const defaultIds = new Set(DEFAULT_PRESETS.map((p) => p.id));
      const customPresets = state.presets.filter((p) => !defaultIds.has(p.id));
      onUpdatePresets([...DEFAULT_PRESETS, ...customPresets]);
    }
  };

  const handleClearYearPlanning = () => {
    const currentYearStr = new Date().getFullYear().toString();
    if (
      confirm(
        `⚠️ ATTENTION ⚠️\n\nVeux-tu vraiment effacer TOUT ton planning de l'année ${currentYearStr} ? Cette action est irréversible.`,
      )
    ) {
      const filteredEntries = state.entries.filter(
        (e) => !e.date.startsWith(currentYearStr),
      );
      onUpdateEntries(filteredEntries);
      alert("Planning de l'année effacé avec succès.");
    }
  };


  const [globalSaveStatus, setGlobalSaveStatus] = useState<string | null>(null);
  
  const handleGlobalSave = async () => {
    setGlobalSaveStatus("Sauvegarde en cours...");
    try {
      const res = await fetch('/api/config', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: "", config: state.config })
      });
      if (res.ok) {
        setGlobalSaveStatus("Sauvegardé globalement avec succès !");
        setTimeout(() => setGlobalSaveStatus(null), 3000);
      } else {
        setGlobalSaveStatus("Erreur : Mot de passe backend manquant ou invalide.");
      }
    } catch (e) {
      setGlobalSaveStatus("Erreur réseau de sauvegarde globale.");
    }
  };


  const isWorkTypeSimple = (type: ShiftType) => {
    return [ShiftType.WORK, ShiftType.NIGHT].includes(type);
  };

  const isProtectedType = (type: ShiftType) => {
    return [
      ShiftType.CA,
      ShiftType.RCA_PREV,
      ShiftType.RTT,
      ShiftType.RH,
      ShiftType.RC,
      ShiftType.RP,
      ShiftType.MALADIE,
      ShiftType.MATERNITE,
      ShiftType.CONGE_FAMILY,
      ShiftType.ABSENCE,
      ShiftType.FORMATION,
      ShiftType.FE,
      ShiftType.GREVE,
      ShiftType.GREVE_ASSIGNE,
      ShiftType.RS,
      ShiftType.SYNDICAL,
      ShiftType.AT,
    ].includes(type);
  };

  const showPersonalTimeWarning = () => {
    alert(
      `La direction impose des horaires en 8h d'amplitude horaire faisant des semaines de 40h... Un vrai recul social.\n\nDans cette appli, les 18min de faux "temps personnel" seront créditées au Temps de Travail Effectif pour que vous puissiez les comptabiliser chaque année et faire valoir vos droits sur ces heures. Vous pouvez collectivement décider aussi de respecter l'accord local du ${state.config.institutionName || "CH Béthune/Beuvry"} et ne travailler que 7h42 d'amplitude.`,
    );
  };

  return (
    <div className="space-y-6 animate-fadeIn pb-10">
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 p-6 space-y-4">
        <div className="flex justify-between items-center mb-2">
          <div className="flex items-center gap-3">
            <i className="fa-solid fa-id-card text-[#E30613]"></i>
            <span className="font-black text-sm uppercase">
              Ton Profil Agent
            </span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase mb-1 ml-1">
              Ton Nom de famille
            </label>
            <input
              type="text"
              value={user.lastName || ""}
              onChange={(e) =>
                onUpdateUser({ ...user, lastName: e.target.value })
              }
              className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl p-4 text-sm font-bold focus:ring-2 focus:ring-[#E30613] outline-none"
              placeholder="Nom"
            />
          </div>
          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase mb-1 ml-1">
              Ton Prénom / Pseudo
            </label>
            <input
              type="text"
              value={user.pseudo}
              onChange={(e) =>
                onUpdateUser({ ...user, pseudo: e.target.value })
              }
              className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl p-4 text-sm font-bold focus:ring-2 focus:ring-[#E30613] outline-none"
              placeholder="Prénom"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase mb-1 ml-1">
              Ton Pôle
            </label>
            <input
              type="text"
              value={user.pole || ""}
              onChange={(e) => onUpdateUser({ ...user, pole: e.target.value })}
              className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl p-4 text-sm font-bold focus:ring-2 focus:ring-[#E30613] outline-none"
              placeholder="Pôle"
            />
          </div>
          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase mb-1 ml-1">
              Ton Service
            </label>
            <input
              type="text"
              value={user.service || ""}
              onChange={(e) =>
                onUpdateUser({ ...user, service: e.target.value })
              }
              className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl p-4 text-sm font-bold focus:ring-2 focus:ring-[#E30613] outline-none"
              placeholder="Service"
            />
          </div>
        </div>
        <div className="space-y-1">
          <label className="block text-[10px] font-black text-gray-400 uppercase mb-1 ml-1">
            Ta Profession / Métier
          </label>
          <input
            type="text"
            value={user.profession}
            onChange={(e) =>
              onUpdateUser({ ...user, profession: e.target.value })
            }
            className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl p-4 text-sm font-bold focus:ring-2 focus:ring-[#E30613] outline-none"
            placeholder="Ex: IDE, ASH, Agent administratif..."
          />
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 p-6 space-y-6">
        <div className="flex items-center gap-3 mb-2">
          <i className="fa-solid fa-scale-balanced text-[#E30613]"></i>
          <span className="font-black text-sm uppercase">
            Tes Réglages OAT & Compteurs
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase mb-1 ml-1">
              Régime horaire
            </label>
            <select
              value={user.workRegime}
              onChange={(e) =>
                onUpdateUser({
                  ...user,
                  workRegime: e.target.value as WorkRegime,
                })
              }
              className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl p-4 text-sm font-bold outline-none"
            >
              <option value="Jour">Jour</option>
              <option value="Nuit">Nuit</option>
              <option value="Mixte">Mixte</option>
            </select>
          </div>
          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase mb-1 ml-1">
              Temps travail (%)
            </label>
            <input
              type="number"
              value={user.timePercentage}
              onChange={(e) =>
                onUpdateUser({
                  ...user,
                  timePercentage: Number(e.target.value),
                })
              }
              className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl p-4 text-sm font-bold outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase mb-1 ml-1">
              Amplitude Habituelle
            </label>
            <select
              value={user.habitualAmplitude}
              onChange={(e) =>
                onUpdateUser({
                  ...user,
                  habitualAmplitude: Number(e.target.value),
                })
              }
              className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl p-4 text-sm font-bold outline-none"
            >
              <option value={7}>7h</option>
              <option value={7.5}>7h30 (7.5h)</option>
              <option value={8}>8h</option>
              <option value={9}>9h</option>
              <option value={10}>10h</option>
              <option value={12}>12h</option>
            </select>
          </div>
          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase mb-1 ml-1">
              nombre de Dim/fériés travaillés
            </label>
            <select
              value={user.sundayRange}
              onChange={(e) =>
                onUpdateUser({
                  ...user,
                  sundayRange: e.target.value as SundayRange,
                })
              }
              className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl p-4 text-sm font-bold outline-none focus:ring-2 focus:ring-[#E30613]"
            >
              <option value="0-9">Moins de 10</option>
              <option value="10-18">Entre 10 et 18</option>
              <option value="19+">Plus de 19</option>
            </select>
            <p className="text-[8px] text-gray-400 mt-1 ml-1 font-bold italic">
              ton compteur Dim/férié selon ta saisie actuelle :{" "}
              {workedSunFedCount} jours
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase mb-1 ml-1">
              Nombre de CA (Base OAT)
            </label>
            <select
              value={user.oatCaDays || 25}
              onChange={(e) =>
                onUpdateUser({ ...user, oatCaDays: Number(e.target.value) })
              }
              className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl p-4 text-sm font-bold outline-none focus:ring-2 focus:ring-[#E30613]"
            >
              <option value={25}>25 jours</option>
              <option value={26}>26 jours</option>
              <option value={27}>27 jours</option>
              <option value={28}>28 jours</option>
            </select>
            <button
              onClick={() => setShowCaExplanation(true)}
              className="text-[9px] font-black text-[#E30613] uppercase tracking-widest mt-2 ml-1 flex items-center gap-1 hover:underline"
            >
              <i className="fa-solid fa-circle-info"></i> Comment obtenir 28j de
              CA ?
            </button>
          </div>
          <div>
            <label className="block text-[10px] font-black text-gray-400 uppercase mb-1 ml-1">
              Jours de Garde Enfant (GE)
            </label>
            <select
              value={user.geTarget || 6}
              onChange={(e) =>
                onUpdateUser({ ...user, geTarget: Number(e.target.value) })
              }
              className="w-full bg-gray-50 border-2 border-gray-100 rounded-2xl p-4 text-sm font-bold outline-none focus:ring-2 focus:ring-[#E30613]"
            >
              <option value={6}>6 jours (Nouveau décret 2026)</option>
              <option value={12}>12 jours (Parent isolé)</option>
            </select>
            <p className="text-[8px] text-gray-400 mt-1 ml-1 font-bold italic leading-tight">
              Plafond à 6 jours pour tous. 12 jours uniquement pour les parents isolés (sur justificatif).
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-4">
            <label className="block text-[10px] font-black text-gray-400 uppercase mb-1 ml-1 leading-tight">
              Temps d'habillage :
            </label>
            <div className="relative">
              <input
                type="number"
                value={user.dressingTimeMinutes || ""}
                onChange={(e) =>
                  onUpdateUser({
                    ...user,
                    dressingTimeMinutes:
                      e.target.value === ""
                        ? undefined
                        : Number(e.target.value),
                  })
                }
                placeholder="Ex: 15"
                className="w-full bg-gray-50 border-2 border-gray-100 p-4 rounded-2xl text-lg font-black outline-none focus:ring-2 focus:ring-[#E30613] text-center"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[8px] font-black text-gray-300 uppercase tracking-widest">
                Min
              </span>
            </div>
          </div>
          <div className="space-y-4">
            <label className="block text-[10px] font-black text-gray-400 uppercase mb-1 ml-1 leading-tight">
              Temps de trajet (Aller) :
            </label>
            <div className="relative">
              <input
                type="number"
                value={user.travelTimeMinutes || ""}
                onChange={(e) =>
                  onUpdateUser({
                    ...user,
                    travelTimeMinutes:
                      e.target.value === ""
                        ? undefined
                        : Number(e.target.value),
                  })
                }
                placeholder="Ex: 30"
                className="w-full bg-gray-50 border-2 border-gray-100 p-4 rounded-2xl text-lg font-black outline-none focus:ring-2 focus:ring-[#E30613] text-center"
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-[8px] font-black text-gray-300 uppercase tracking-widest">
                Min
              </span>
            </div>
          </div>
        </div>

        <div className="flex justify-center pt-2">
          <div className="p-4 bg-red-50 rounded-2xl border border-red-100 shadow-sm text-center w-full max-w-[200px]">
            <span className="text-[9px] font-black text-red-700 uppercase tracking-widest leading-none mb-1 block">
              OAT Cible Estimée
            </span>
            <span className="text-xl font-black text-red-900">
              {Math.round(estimatedOat)}h
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-[2.5rem] shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <i className="fa-solid fa-clock text-[#E30613]"></i>
            <span className="font-black text-sm uppercase">
              Mes Horaires de travail
            </span>
          </div>
          <button
            onClick={() =>
              setEditingPreset({
                label: "",
                shortLabel: "",
                startTime: "07:00",
                endTime: "14:42",
                durationHours: 7.7,
                type: ShiftType.WORK,
                color: COLORS.WORK,
                rttValue: 0.7,
              })
            }
            className="w-10 h-10 bg-red-50 text-[#E30613] rounded-full flex items-center justify-center active:scale-90 transition-transform shadow-sm"
          >
            <i className="fa-solid fa-plus"></i>
          </button>
        </div>
        <div className="p-4 space-y-2">
          {state.presets
            .filter(
              (p) => state.config.advancedMode || isWorkTypeSimple(p.type),
            )
            .map((p) => {
              const isProtected = isProtectedType(p.type);
              const isPersonalTimeShift = p.id === "40";
              return (
                <div
                  key={p.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100 group"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 flex items-center justify-center rounded-xl font-black text-xs ${p.color} border border-current/10 shadow-sm shrink-0`}
                    >
                      {p.shortLabel}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <div className="text-sm font-black text-gray-800">
                          {p.label}
                        </div>
                        {isPersonalTimeShift && (
                          <button
                            onClick={showPersonalTimeWarning}
                            className="w-5 h-5 bg-blue-500 text-white rounded-full flex items-center justify-center text-[10px] font-black shadow-sm active:scale-90 transition-transform"
                          >
                            ?
                          </button>
                        )}
                        {state.config.advancedMode && (
                          <span className="text-[7px] font-black bg-gray-200 text-gray-500 px-1 rounded uppercase tracking-tighter">
                            {p.type}
                          </span>
                        )}
                      </div>
                      <div className="text-[10px] font-bold text-gray-400 uppercase">
                        {p.startTime} - {p.endTime} ({p.durationHours}h)
                      </div>
                    </div>
                  </div>
                  {(!isProtected || state.config.advancedMode) && (
                    <div className="flex gap-1">
                      <button
                        onClick={() => setEditingPreset(p)}
                        className="p-2 text-blue-500 active:scale-90"
                      >
                        <i className="fa-solid fa-pen"></i>
                      </button>
                      <button
                        onClick={() => handleDeletePreset(p.id)}
                        className="p-2 text-red-400 active:scale-90"
                      >
                        <i className="fa-solid fa-trash-can"></i>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
        </div>
      </div>

      <div className="bg-gradient-to-br from-gray-900 to-black p-8 rounded-[3rem] shadow-xl text-white space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-yellow-400 rounded-xl flex items-center justify-center text-gray-900">
              <i className="fa-solid fa-microchip"></i>
            </div>
            <div>
              <h3 className="font-black text-sm uppercase tracking-widest">
                Mode Expert
              </h3>
              <p className="text-[8px] text-gray-500 font-bold uppercase">
                Tes réglages valorisations (Repos & Admin inclus)
              </p>
            </div>
          </div>
          <button
            onClick={() =>
              onUpdateConfig({
                ...state.config,
                advancedMode: !state.config.advancedMode,
              })
            }
            className={`w-14 h-7 rounded-full transition-colors relative ${state.config.advancedMode ? "bg-[#E30613]" : "bg-gray-700"}`}
          >
            <div
              className={`absolute top-1 w-5 h-5 bg-white rounded-full transition-all ${state.config.advancedMode ? "left-8" : "left-1"}`}
            ></div>
          </button>
        </div>

        {state.config.advancedMode && (
          <div className="animate-fadeIn space-y-6">
            <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-[10px] leading-relaxed italic text-gray-400 text-center">
              Configure ici la ventilation de chaque position : ce qui va dans
              ton compteur de travail (TTE) et ce qui va dans ton compteur RTT.
            </div>

            <div className="space-y-3">
              {state.presets.map((p) => {
                const defTte = getTteDefault(p);
                const defRtt = getRttDefaultValue(p);
                return (
                  <div key={p.id} className="bg-white/5 border border-white/10 p-4 rounded-2xl space-y-3">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-2">
                        <span className={`w-8 h-8 flex items-center justify-center rounded-lg font-black text-[9px] ${p.color} border border-current/10 shadow-sm`}>
                          {p.shortLabel}
                        </span>
                        <div className="flex flex-col">
                          <span className="font-black text-xs">{p.label}</span>
                          <span className="text-[9px] font-bold text-gray-500">
                            {p.type === ShiftType.WORK ? `${p.startTime} - ${p.endTime}` : p.type.toUpperCase()}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/5">
                      <div>
                        <label className="text-[9px] font-bold text-gray-400 uppercase mb-1 block">TTE (H. Centièmes)</label>
                        <div className="relative">
                          <input
                            type="number"
                            step="0.1"
                            value={p.tteValue !== undefined ? p.tteValue : ""}
                            placeholder={`${defTte}h`}
                            onChange={(e) => {
                              const val = e.target.value === "" ? undefined : parseFloat(e.target.value);
                              onUpdatePresets(state.presets.map((pre) => pre.id === p.id ? { ...pre, tteValue: val } : pre));
                            }}
                            className="w-full bg-black/40 border border-white/10 p-2 rounded-lg text-xs font-black outline-none focus:border-[#E30613] pr-5"
                          />
                          <span className="absolute right-1 top-1/2 -translate-y-1/2 text-[8px] font-black opacity-30">H</span>
                        </div>
                      </div>
                      <div>
                        <label className="text-[9px] font-bold text-gray-400 uppercase mb-1 block">Décompte Repos/RTT</label>
                        <div className="relative">
                          <input
                            type="number"
                            step="0.1"
                            value={p.rttValue !== undefined ? p.rttValue : ""}
                            placeholder={`${defRtt}h`}
                            onChange={(e) => {
                              const val = e.target.value === "" ? undefined : parseFloat(e.target.value);
                              onUpdatePresets(state.presets.map((pre) => pre.id === p.id ? { ...pre, rttValue: val } : pre));
                            }}
                            className="w-full bg-black/40 border border-white/10 p-2 rounded-lg text-xs font-black outline-none focus:border-[#E30613] pr-5"
                          />
                          <span className="absolute right-1 top-1/2 -translate-y-1/2 text-[8px] font-black opacity-30">H</span>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      <div className="bg-red-50 p-6 rounded-[2.5rem] border border-red-100 shadow-sm mt-8 space-y-4">
        <h3 className="font-black text-sm uppercase tracking-widest text-[#E30613] flex items-center gap-2">
          <i className="fa-solid fa-triangle-exclamation"></i>
          Zone de Danger
        </h3>
        <p className="text-[10px] text-red-700 font-bold leading-relaxed">
          Attention, ces actions sont irréversibles et effaceront tes données.
        </p>
        <div className="space-y-3">
          <button
            onClick={handleResetDefaults}
            className="w-full bg-white border border-red-200 text-[#E30613] py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-sm active:scale-95"
          >
            Rétablir les horaires d'origine
          </button>
          <button
            onClick={handleClearYearPlanning}
            className="w-full bg-[#E30613] text-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest shadow-lg active:scale-95"
          >
            Effacer tout le planning de l'année
          </button>
        </div>
      </div>

    {editingPreset && (
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50 animate-fadeIn">
        <div className="bg-gray-50 w-full max-w-sm rounded-[3rem] shadow-2xl p-6 space-y-6 max-h-[90vh] overflow-y-auto custom-scrollbar">
          <div className="flex items-center justify-between border-b pb-4">
            <h3 className="font-black text-sm uppercase tracking-widest text-gray-800">
              {state.presets.some((p) => p.id === editingPreset.id) ? "Modifier l'horaire" : "Nouvel horaire"}
            </h3>
            <button
              onClick={() => setEditingPreset(null)}
              className="w-8 h-8 flex items-center justify-center bg-gray-100 rounded-full text-gray-500 active:scale-90"
            >
              <i className="fa-solid fa-xmark"></i>
            </button>
          </div>

          <div className="space-y-5">
            <div>
              <label className="text-[10px] font-black uppercase text-gray-400 tracking-wider mb-2 block">
                Type de position
              </label>
              <select
                value={editingPreset.type}
                onChange={(e) => setEditingPreset({ ...editingPreset, type: e.target.value as ShiftType })}
                className="w-full bg-white border border-gray-200 p-4 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#E30613]"
              >
                <option value={ShiftType.WORK}>Travail</option>
                <option value={ShiftType.NIGHT}>Nuit</option>
                <option value={ShiftType.RH}>Repos (RH)</option>
                <option value={ShiftType.CA}>Congé Annuel (CA)</option>
                <option value={ShiftType.RTT}>RTT</option>
                <option value={ShiftType.MALADIE}>Maladie</option>
                <option value={ShiftType.MATERNITE}>Maternité</option>
                <option value={ShiftType.FORMATION}>Formation</option>
                <option value={ShiftType.FORMATION_SYNDICALE}>Formation Syndicale</option>
                <option value={ShiftType.SYNDICAL}>Temps Syndical</option>
                <option value={ShiftType.ABSENCE}>Absence autorisée</option>
                <option value={ShiftType.AT}>Accident de Travail</option>
                <option value={ShiftType.GREVE}>Grève (retenue 1/30ème)</option>
                <option value={ShiftType.GREVE_ASSIGNE}>Grève Assigné</option>
                <option value={ShiftType.RCA_PREV}>RCA Prévisionnel</option>
                <option value={ShiftType.CONGE_FAMILY}>Congé Événement Familial</option>
                <option value={ShiftType.CET}>Congé CET</option>
                <option value={ShiftType.CH}>Congé Hors Délai (CH)</option>
              </select>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[10px] font-black uppercase text-gray-400 tracking-wider mb-2 block">
                  Libellé
                </label>
                <input
                  type="text"
                  value={editingPreset.label}
                  onChange={(e) => setEditingPreset({ ...editingPreset, label: e.target.value })}
                  placeholder="Ex: Matin"
                  className="w-full bg-white border border-gray-200 p-4 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#E30613]"
                />
              </div>
              <div>
                <label className="text-[10px] font-black uppercase text-gray-400 tracking-wider mb-2 block">
                  Code
                </label>
                <input
                  type="text"
                  value={editingPreset.shortLabel}
                  onChange={(e) => setEditingPreset({ ...editingPreset, shortLabel: e.target.value })}
                  placeholder="Ex: M"
                  className="w-full bg-white border border-gray-200 p-4 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#E30613]"
                />
              </div>
            </div>

            {(editingPreset.type === ShiftType.WORK || editingPreset.type === ShiftType.NIGHT) && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] font-black uppercase text-gray-400 tracking-wider mb-2 block">
                    Début
                  </label>
                  <input
                    type="time"
                    value={editingPreset.startTime}
                    onChange={(e) => setEditingPreset({ ...editingPreset, startTime: e.target.value })}
                    className="w-full bg-white border border-gray-200 p-4 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#E30613]"
                  />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase text-gray-400 tracking-wider mb-2 block">
                    Fin
                  </label>
                  <input
                    type="time"
                    value={editingPreset.endTime}
                    onChange={(e) => setEditingPreset({ ...editingPreset, endTime: e.target.value })}
                    className="w-full bg-white border border-gray-200 p-4 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-[#E30613]"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="text-[10px] font-black uppercase text-gray-400 tracking-wider mb-2 block">
                Couleur
              </label>
              <div className="flex flex-wrap gap-2">
                {[
                  "bg-blue-100 text-blue-700",
                  "bg-green-100 text-green-700",
                  "bg-yellow-100 text-yellow-700",
                  "bg-red-100 text-red-700",
                  "bg-purple-100 text-purple-700",
                  "bg-pink-100 text-pink-700",
                  "bg-indigo-100 text-indigo-700",
                  "bg-teal-100 text-teal-700",
                  "bg-orange-100 text-orange-700",
                  "bg-gray-100 text-gray-700",
                  "bg-slate-800 text-white",
                ].map((color) => (
                  <button
                    key={color}
                    onClick={() => setEditingPreset({ ...editingPreset, color })}
                    className={`w-8 h-8 rounded-full ${color} ${
                      editingPreset.color === color
                        ? "ring-2 ring-offset-2 ring-gray-800"
                        : "opacity-60 hover:opacity-100"
                    } transition-all`}
                  />
                ))}
              </div>
            </div>
            
            {state.config.advancedMode && (
              <div className="bg-purple-50 p-4 rounded-2xl border border-purple-100 space-y-4">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-purple-800 flex items-center gap-2">
                  <i className="fa-solid fa-microchip"></i> Mode Expert (Surcharge)
                </h4>
                <div className="space-y-3">
                  <div>
                    <label className="text-[9px] font-bold text-purple-600 uppercase mb-1 block">TTE Forcé (H. Centièmes)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={editingPreset.tteValue !== undefined ? editingPreset.tteValue : ""}
                      onChange={(e) => {
                        const val = e.target.value === "" ? undefined : parseFloat(e.target.value);
                        setEditingPreset({ ...editingPreset, tteValue: val });
                      }}
                      placeholder={getTteDefault(editingPreset as WorkPreset).toString()}
                      className="w-full bg-white border border-purple-200 p-4 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-purple-400"
                    />
                    <p className="text-[7px] text-purple-400 font-bold italic leading-relaxed mt-1">
                      Laisse vide pour utiliser le calcul automatique du CHU.
                    </p>
                  </div>
                  <div>
                    <label className="text-[9px] font-bold text-purple-600 uppercase mb-1 block">Décompte Repos/RTT (H. Centièmes)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={editingPreset.rttValue !== undefined ? editingPreset.rttValue : ""}
                      onChange={(e) => {
                        const val = e.target.value === "" ? undefined : parseFloat(e.target.value);
                        setEditingPreset({ ...editingPreset, rttValue: val });
                      }}
                      placeholder={getRttDefaultValue(editingPreset as WorkPreset).toString()}
                      className="w-full bg-white border border-purple-200 p-4 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-purple-400"
                    />
                    <p className="text-[7px] text-purple-400 font-bold italic leading-relaxed mt-1">
                      Valeur qui sera ajoutée à ton compteur RTT.
                    </p>
                  </div>
                </div>
              </div>
            )}

            <button
              onClick={handleSavePreset}
              className="w-full bg-[#E30613] text-white py-5 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg active:scale-95"
            >
              Sauvegarder l'horaire
            </button>
            <button
              onClick={() => setEditingPreset(null)}
              className="w-full bg-gray-200 text-gray-700 py-4 rounded-2xl font-bold text-[10px] uppercase tracking-widest active:scale-95"
            >
              Annuler
            </button>
          </div>
        </div>
      </div>
    )}
  </div>
);
};

export default Settings;
