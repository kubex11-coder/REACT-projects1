import { useCallback, useMemo } from "react";
import { FaPlus, FaTrash } from "react-icons/fa";
import SectionPage from "../section/SectionPage";
import EditableText from "../../components/EditableText";
import { scoreTier } from "../../components/scoreTier";
import { usePlanMeta } from "../../plans/PlansContext";
import "./historypage.css";

const PLAN_ID = "history";
const ORDER_KEY = "order";
const RING_RADIUS = 40;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;

// Skóre zadané ručně: číslo 0–100 (čárka i procento se tolerují), jinak null.
function parseScore(text) {
  const n = Number(String(text || "").replace("%", "").replace(",", ".").trim());
  if (!text || Number.isNaN(n)) return null;
  return Math.min(100, Math.max(0, n));
}

function HistoryRow({ id, meta, update, onRemove }) {
  const field = (name) => meta[`row:${id}:${name}`] || "";
  const set = (name) => (text) => update(`row:${id}:${name}`, text || null);
  const reset = (name) => () => update(`row:${id}:${name}`, null);
  const percent = parseScore(field("score"));
  const tier = scoreTier(percent ?? 0, percent === null ? 0 : 1);

  const editable = (name, placeholder) => (
    <EditableText
      value={field(name)}
      original=""
      placeholder={placeholder}
      onSave={set(name)}
      onReset={reset(name)}
    />
  );

  return (
    <li className={`history__row history__row--${tier}`}>
      <div className="history__ring">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle className="history__ring-bg" cx="50" cy="50" r={RING_RADIUS} />
          <circle
            className="history__ring-fill"
            cx="50"
            cy="50"
            r={RING_RADIUS}
            strokeDasharray={`${((percent ?? 0) / 100) * RING_LENGTH} ${RING_LENGTH}`}
          />
        </svg>
        <span className="history__ring-value">{percent === null ? "–" : `${percent} %`}</span>
      </div>
      <div className="history__fields">
        <div className="history__field history__field--period">
          <span className="history__label">Období:</span>
          {editable("period", "doplň období")}
        </div>
        <div className="history__field history__field--full">
          <span className="history__label">Skóre:</span>
          {editable("score", "doplň skóre v %")}
        </div>
        <div className="history__field">
          <span className="history__label">Startovní váha:</span>
          {editable("start", "doplň váhu")}
        </div>
        <div className="history__field">
          <span className="history__label">Konečná váha:</span>
          {editable("end", "doplň váhu")}
        </div>
      </div>
      <button
        type="button"
        className="history__remove"
        title="Smazat řádek"
        aria-label="Smazat řádek"
        onClick={onRemove}
      >
        <FaTrash />
      </button>
    </li>
  );
}

function HistoryPage() {
  const [meta, update] = usePlanMeta(PLAN_ID);

  const order = useMemo(() => {
    try {
      const parsed = JSON.parse(meta[ORDER_KEY]);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }, [meta]);

  // Nový řádek jde vždy nahoru, aby nejnovější byl první.
  const add = useCallback(() => {
    const id = Date.now().toString(36);
    update(ORDER_KEY, JSON.stringify([id, ...order]));
  }, [order, update]);

  const remove = useCallback(
    (id) => {
      if (!window.confirm("Smazat celý řádek?")) return;
      ["score", "period", "start", "end"].forEach((name) => {
        if (meta[`row:${id}:${name}`] !== undefined) update(`row:${id}:${name}`, null);
      });
      update(ORDER_KEY, JSON.stringify(order.filter((x) => x !== id)));
    },
    [meta, order, update]
  );

  return (
    <SectionPage title="HISTORIE VÝSLEDKŮ">
      <button type="button" className="history__add" onClick={add}>
        <FaPlus /> Přidat řádek
      </button>
      <ul className="history">
        {order.map((id) => (
          <HistoryRow
            key={id}
            id={id}
            meta={meta}
            update={update}
            onRemove={() => remove(id)}
          />
        ))}
      </ul>
    </SectionPage>
  );
}

export default HistoryPage;
