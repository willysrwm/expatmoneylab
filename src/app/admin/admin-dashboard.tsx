"use client";

import { useCallback, useEffect, useState } from "react";

// ── Tableau de bord privé du propriétaire du site ────────────────────────────
// Tout repose sur LEADS_ADMIN_KEY : sans la bonne clé, aucune donnée n'est
// renvoyée par les endpoints. La clé est gardée uniquement dans ce navigateur
// (localStorage) et jamais envoyée ailleurs qu'aux endpoints protégés.

type Lead = { email: string; source: string; createdAt: string; welcomeSent?: string };

type LeadsResponse = {
  ok: boolean;
  provider?: string;
  count?: number;
  brevo?: string | null;
  error?: string;
  leads?: Lead[];
};

type PreviewResponse = {
  ok: boolean;
  recipients?: number;
  provider?: string;
  subject?: string;
  preview?: string;
  error?: string;
};

type SendResponse = {
  ok: boolean;
  sent?: number;
  failed?: number;
  recipients?: number;
  errors?: { email: string; error: string }[];
  note?: string;
  error?: string;
};

const KEY_STORAGE = "expat-admin-key";

function formatDate(iso: string): string {
  if (!iso) return "—";
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleString("fr-FR", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
}

export function AdminDashboard() {
  const [key, setKey] = useState("");
  const [connected, setConnected] = useState(false);

  // Abonnés
  const [leads, setLeads] = useState<Lead[]>([]);
  const [provider, setProvider] = useState("");
  const [leadsError, setLeadsError] = useState("");
  const [loadingLeads, setLoadingLeads] = useState(false);

  // Kit de démarrage : diagnostic + renvoi manuel
  const [testEmail, setTestEmail] = useState("");
  const [testResult, setTestResult] = useState<{ ok: boolean; text: string } | null>(null);
  const [kitBusy, setKitBusy] = useState(false);
  const [resendError, setResendError] = useState("");
  const [subject, setSubject] = useState("Your monthly Expat Money update");
  const [intro, setIntro] = useState(
    "Here is your short monthly update — new guides, fee changes that matter, and eligibility rules worth knowing. No spam, unsubscribe anytime."
  );
  // 3 articles par numéro (la promesse faite aux abonnés) : 3 guides réels
  // pré-remplis, remplaçables librement. Si un champ est vidé, l'article
  // correspondant disparaît — l'envoi automatique du cron garde toujours ses
  // 3 guides en rotation.
  const [item1Title, setItem1Title] = useState("Guide — Send money home for less, from any country");
  const [item1Url, setItem1Url] = useState("https://www.expatmoneylab.com/guides/send-money-home-low-fees-any-country");
  const [item2Title, setItem2Title] = useState("Guide — Your First Credit Card as a Newcomer (US, UK & EU)");
  const [item2Url, setItem2Url] = useState("https://www.expatmoneylab.com/guides/first-credit-card-newcomer-no-credit-history");
  const [item3Title, setItem3Title] = useState("Guide — Build a US Credit Score From Zero: the 5-Step Ladder");
  const [item3Url, setItem3Url] = useState("https://www.expatmoneylab.com/guides/us-credit-score-from-zero-newcomer-guide");
  const [preview, setPreview] = useState<PreviewResponse | null>(null);
  const [sendResult, setSendResult] = useState<SendResponse | null>(null);
  const [sending, setSending] = useState(false);
  const [newsletterError, setNewsletterError] = useState("");

  useEffect(() => {
    const saved = typeof window !== "undefined" ? window.localStorage.getItem(KEY_STORAGE) : null;
    if (saved) {
      setKey(saved);
      setConnected(true);
    }
  }, []);

  const fetchLeads = useCallback(
    async (k: string) => {
      setLoadingLeads(true);
      setLeadsError("");
      try {
        const res = await fetch(`/api/leads?key=${encodeURIComponent(k)}`);
        const data = (await res.json()) as LeadsResponse;
        if (!res.ok || !data.ok) {
          setLeadsError(data.error ?? "Clé refusée.");
          setLeads([]);
          if (res.status === 403) {
            // clé invalide → déconnexion propre
            window.localStorage.removeItem(KEY_STORAGE);
            setConnected(false);
          }
          return;
        }
        setLeads(data.leads ?? []);
        setProvider(data.provider ?? "");
      } catch {
        setLeadsError("Impossible de contacter le serveur.");
      } finally {
        setLoadingLeads(false);
      }
    },
    []
  );

  useEffect(() => {
    if (connected && key) fetchLeads(key);
  }, [connected, key, fetchLeads]);

  const connect = () => {
    const trimmed = key.trim();
    if (!trimmed) return;
    window.localStorage.setItem(KEY_STORAGE, trimmed);
    setKey(trimmed);
    setConnected(true);
  };

  const disconnect = () => {
    window.localStorage.removeItem(KEY_STORAGE);
    setConnected(false);
    setKey("");
    setLeads([]);
    setPreview(null);
    setSendResult(null);
  };

  /** Envoie le kit de démarrage à une adresse (panneau de test ou « Renvoyer »). */
  const sendKit = async (email: string, fromPanel: boolean) => {
    const target = email.trim().toLowerCase();
    if (!target) return;
    setKitBusy(true);
    if (fromPanel) setTestResult(null);
    else setResendError("");
    try {
      const res = await fetch("/api/newsletter/test-welcome", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ key, email: target }),
      });
      const data = (await res.json()) as { ok: boolean; message?: string; error?: string; detail?: string };
      if (!res.ok || !data.ok) {
        const text = [data.error, data.detail].filter(Boolean).join(" ") || "Échec de l'envoi.";
        if (fromPanel) setTestResult({ ok: false, text });
        else setResendError(text);
        if (res.status === 403) {
          window.localStorage.removeItem(KEY_STORAGE);
          setConnected(false);
        }
        return;
      }
      if (fromPanel) {
        setTestResult({ ok: true, text: data.message ?? `Email envoyé à ${target}.` });
      } else {
        // succès : le badge de la ligne passe à « Envoyé »
        setLeads((prev) =>
          prev.map((l) => (l.email === target ? { ...l, welcomeSent: new Date().toISOString() } : l))
        );
      }
    } catch {
      const text = "Impossible de contacter le serveur.";
      if (fromPanel) setTestResult({ ok: false, text });
      else setResendError(text);
    } finally {
      setKitBusy(false);
    }
  };

  const refreshPreview = async () => {
    setNewsletterError("");
    setPreview(null);
    try {
      // POST sans confirm → aperçu du contenu EXACT de ce formulaire (3
      // liens), pas du contenu automatique : ce que vous voyez est ce qui
      // partirait avec « Envoyer maintenant ».
      const res = await fetch("/api/newsletter/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          key,
          subject,
          intro,
          items: [
            { title: item1Title, url: item1Url },
            { title: item2Title, url: item2Url },
            { title: item3Title, url: item3Url },
          ].filter((i) => i.title.trim()),
        }),
      });
      const data = (await res.json()) as PreviewResponse;
      if (!res.ok || !data.ok) {
        setNewsletterError(data.error ?? "Aperçu indisponible.");
        return;
      }
      setPreview(data);
    } catch {
      setNewsletterError("Impossible de contacter le serveur.");
    }
  };

  const send = async () => {
    if (!window.confirm(`Envoyer la newsletter à ${preview?.recipients ?? "?"} abonné(s) maintenant ?`)) return;
    setSending(true);
    setNewsletterError("");
    setSendResult(null);
    try {
      const res = await fetch("/api/newsletter/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          key,
          confirm: true,
          subject,
          intro,
          items: [
            { title: item1Title, url: item1Url },
            { title: item2Title, url: item2Url },
            { title: item3Title, url: item3Url },
          ].filter((i) => i.title.trim()),
        }),
      });
      const data = (await res.json()) as SendResponse;
      if (!res.ok || !data.ok) {
        setNewsletterError(data.error ?? "Envoi refusé.");
        return;
      }
      setSendResult(data);
    } catch {
      setNewsletterError("Impossible de contacter le serveur.");
    } finally {
      setSending(false);
    }
  };

  // ── Écran de connexion ──
  if (!connected) {
    return (
      <main className="mx-auto flex min-h-screen max-w-md items-center px-4">
        <div className="w-full rounded-2xl border bg-white p-6 shadow-sm">
          <p className="mb-1 text-xs font-bold tracking-widest text-teal-700">EXPAT MONEY LAB</p>
          <h1 className="mb-4 text-xl font-bold text-slate-900">Tableau de bord admin</h1>
          <label htmlFor="admin-key" className="mb-1 block text-sm font-medium text-slate-700">
            Clé admin (LEADS_ADMIN_KEY)
          </label>
          <input
            id="admin-key"
            type="password"
            value={key}
            onChange={(e) => setKey(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && connect()}
            placeholder="Votre clé secrète"
            className="mb-3 h-11 w-full rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-teal-600"
          />
          <button
            onClick={connect}
            className="h-11 w-full rounded-lg bg-teal-700 text-sm font-semibold text-white transition hover:bg-teal-800"
          >
            Se connecter
          </button>
          <p className="mt-3 text-xs text-slate-500">
            La clé est définie dans Vercel → Settings → Environment Variables (LEADS_ADMIN_KEY).
          </p>
        </div>
      </main>
    );
  }

  // ── Tableau de bord ──
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-4 py-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs font-bold tracking-widest text-teal-700">EXPAT MONEY LAB</p>
          <h1 className="text-2xl font-bold text-slate-900">Tableau de bord admin</h1>
        </div>
        <button
          onClick={disconnect}
          className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Déconnexion
        </button>
      </div>

      {/* ── Abonnés ── */}
      <section className="mb-8 rounded-2xl border bg-white p-6 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-lg font-bold text-slate-900">
            Abonnés newsletter{" "}
            <span className="ml-1 rounded-full bg-teal-50 px-2.5 py-0.5 text-sm font-semibold text-teal-700">
              {leads.length}
            </span>
          </h2>
          <div className="flex gap-2">
            <button
              onClick={() => fetchLeads(key)}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              {loadingLeads ? "Chargement…" : "Rafraîchir"}
            </button>
            <a
              href={`/api/leads?key=${encodeURIComponent(key)}&format=csv`}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Export CSV
            </a>
          </div>
        </div>

        {provider && (
          <p className="mb-3 text-xs text-slate-500">
            Source des données : <code className="rounded bg-slate-100 px-1.5 py-0.5">{provider}</code>
            {provider.includes("brevo") && (
              <>
                {" "}· les contacts complets sont aussi dans{" "}
                <a
                  href="https://app.brevo.com/contact/list"
                  target="_blank"
                  rel="noreferrer"
                  className="text-teal-700 underline"
                >
                  Brevo → Contacts
                </a>
              </>
            )}
          </p>
        )}

        {resendError && (
          <p className="mb-3 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
            Renvoi impossible — {resendError}
          </p>
        )}

        {leadsError ? (
          <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{leadsError}</p>
        ) : leads.length === 0 ? (
          <p className="rounded-lg bg-slate-50 px-4 py-3 text-sm text-slate-600">
            Aucun abonné pour le moment. Dès qu&apos;un visiteur s&apos;inscrit, son email apparaît ici.
          </p>
        ) : (
          <div className="overflow-x-auto rounded-lg border">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-2.5 font-semibold">Email</th>
                  <th className="px-4 py-2.5 font-semibold">Source</th>
                  <th className="px-4 py-2.5 font-semibold">Inscrit le</th>
                  <th className="px-4 py-2.5 font-semibold">Kit</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead, i) => (
                  <tr key={`${lead.email}-${i}`} className="border-t border-slate-100">
                    <td className="px-4 py-2.5 font-medium text-slate-900">{lead.email}</td>
                    <td className="px-4 py-2.5 text-slate-600">{lead.source}</td>
                    <td className="px-4 py-2.5 text-slate-600">{formatDate(lead.createdAt)}</td>
                    <td className="px-4 py-2.5">
                      <div className="flex items-center gap-2">
                        <span
                          className={
                            lead.welcomeSent
                              ? "rounded-full bg-teal-50 px-2 py-0.5 text-xs font-medium text-teal-700"
                              : "rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-500"
                          }
                        >
                          {lead.welcomeSent ? "Envoyé" : "À renvoyer"}
                        </span>
                        <button
                          onClick={() => sendKit(lead.email, false)}
                          disabled={kitBusy}
                          className="text-xs font-medium text-teal-700 underline underline-offset-2 hover:text-teal-900 disabled:opacity-40"
                        >
                          Renvoyer
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* ── Email de test (diagnostic Brevo) ── */}
      <section className="mb-8 rounded-2xl border bg-white p-6 shadow-sm">
        <h2 className="mb-1 text-lg font-bold text-slate-900">Email de test (diagnostic Brevo)</h2>
        <p className="mb-4 text-sm text-slate-600">
          Envoie le kit de démarrage à n&apos;importe quelle adresse et affiche la réponse exacte de
          Brevo — pratique pour vérifier l&apos;expéditeur et la configuration sans attendre une
          inscription réelle. Si l&apos;envoi échoue, la cause apparaît ci-dessous.
        </p>
        <div className="flex flex-col gap-2 sm:flex-row">
          <label htmlFor="kit-test-email" className="sr-only">
            Adresse de test
          </label>
          <input
            id="kit-test-email"
            type="email"
            value={testEmail}
            onChange={(e) => setTestEmail(e.target.value)}
            placeholder="votre-adresse@exemple.com"
            className="h-11 flex-1 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-teal-600"
          />
          <button
            onClick={() => sendKit(testEmail, true)}
            disabled={kitBusy || !testEmail.trim()}
            className="h-11 rounded-lg bg-teal-700 px-4 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {kitBusy ? "Envoi en cours…" : "Envoyer le kit de test"}
          </button>
        </div>
        {testResult && (
          <p
            className={`mt-3 rounded-lg px-4 py-3 text-sm ${
              testResult.ok ? "bg-teal-50 text-teal-800" : "bg-red-50 text-red-700"
            }`}
          >
            {testResult.text}
          </p>
        )}
      </section>

      {/* ── Newsletter mensuelle ── */}
      <section className="rounded-2xl border bg-white p-6 shadow-sm">
        <h2 className="mb-1 text-lg font-bold text-slate-900">Newsletter mensuelle</h2>
        <p className="mb-4 text-sm text-slate-600">
          « Une brève mise à jour mensuelle : nouveaux guides, changements de tarifs importants et critères
          d&apos;admissibilité à connaître. Zéro spam, désabonnement possible à tout moment. »
          <br />
          <strong>Chaque numéro contient 3 articles</strong> (3 liens ci-dessous) — c&apos;est la promesse
          faite aux abonnés ; le lien « Browse all guides » s&apos;ajoute automatiquement à la fin.
          <br />
          <span className="text-xs text-slate-500">
            Garde-fou serveur : si moins de 3 articles sont fournis, le serveur complète automatiquement
            depuis la rotation du mois (aucun doublon) — la promesse « 3 articles » est toujours respectée.
          </span>
        </p>
        <p className="mb-4 rounded-lg border border-teal-200 bg-teal-50 p-3 text-xs leading-relaxed text-slate-700">
          <strong>Envoi automatique :</strong> un cron Vercel envoie aussi une mise à jour le 1er de chaque
          mois à 07:00 UTC (3 guides en rotation + lien « Browse all guides » — toujours 3 articles), dès que
          la variable d&apos;environnement <code className="rounded bg-white px-1">CRON_SECRET</code> existe dans
          Vercel — sans elle, seule cette page déclenche des envois. Prévisualiser le contenu automatique :{" "}
          <code className="rounded bg-white px-1">/api/newsletter/send?mode=auto&amp;preview=1</code> (en-tête{" "}
          <code className="rounded bg-white px-1">Authorization: Bearer VOTRE_CLE</code>).
        </p>

        <div className="mb-4 grid gap-3 sm:grid-cols-2">
          <label className="block text-sm">
            <span className="mb-1 block font-medium text-slate-700">Objet de l&apos;email</span>
            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-teal-600"
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium text-slate-700">Introduction</span>
            <input
              value={intro}
              onChange={(e) => setIntro(e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-teal-600"
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium text-slate-700">Lien 1 — titre</span>
            <input
              value={item1Title}
              onChange={(e) => setItem1Title(e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-teal-600"
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium text-slate-700">Lien 1 — URL</span>
            <input
              value={item1Url}
              onChange={(e) => setItem1Url(e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-teal-600"
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium text-slate-700">Lien 2 — titre (article 2)</span>
            <input
              value={item2Title}
              onChange={(e) => setItem2Title(e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-teal-600"
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium text-slate-700">Lien 2 — URL</span>
            <input
              value={item2Url}
              onChange={(e) => setItem2Url(e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-teal-600"
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium text-slate-700">Lien 3 — titre (article 3)</span>
            <input
              value={item3Title}
              onChange={(e) => setItem3Title(e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-teal-600"
            />
          </label>
          <label className="block text-sm">
            <span className="mb-1 block font-medium text-slate-700">Lien 3 — URL</span>
            <input
              value={item3Url}
              onChange={(e) => setItem3Url(e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-300 px-3 text-sm outline-none focus:border-teal-600"
            />
          </label>
        </div>

        <div className="mb-4 flex flex-wrap gap-2">
          <button
            onClick={refreshPreview}
            className="rounded-lg border border-teal-700 px-4 py-2 text-sm font-semibold text-teal-700 hover:bg-teal-50"
          >
            Aperçu
          </button>
          <button
            onClick={send}
            disabled={sending || !preview}
            className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-semibold text-white transition hover:bg-teal-800 disabled:cursor-not-allowed disabled:opacity-40"
          >
            {sending ? "Envoi en cours…" : `Envoyer maintenant${preview ? ` à ${preview.recipients} abonné(s)` : ""}`}
          </button>
        </div>

        {newsletterError && <p className="mb-3 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{newsletterError}</p>}

        {sendResult && (
          <div className="mb-3 rounded-lg bg-slate-50 px-4 py-3 text-sm text-slate-700">
            <p className="font-semibold text-teal-700">
              Envoi terminé : {sendResult.sent} envoyé(s), {sendResult.failed} échec(s) sur {sendResult.recipients}.
            </p>
            {sendResult.note && <p className="mt-1 text-xs text-slate-500">{sendResult.note}</p>}
            {sendResult.errors && sendResult.errors.length > 0 && (
              <ul className="mt-1 list-disc pl-5 text-xs text-red-600">
                {sendResult.errors.map((e) => (
                  <li key={e.email}>
                    {e.email} — {e.error}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {preview?.preview && (
          <div>
            <p className="mb-2 text-xs text-slate-500">
              Aperçu (destinataires : {preview.recipients}, source : {preview.provider}) — rien n&apos;est envoyé à cette étape.
            </p>
            <iframe
              title="Aperçu de la newsletter"
              srcDoc={preview.preview}
              className="h-[560px] w-full rounded-lg border"
            />
          </div>
        )}
      </section>
    </main>
  );
}
