// StoreInsights.jsx
import React, { useMemo, useState, useCallback, useEffect } from "react";
import {
  Container, Row, Col, Button, ButtonGroup, InputGroup,
  Form, Dropdown, Table, ButtonToolbar
} from "react-bootstrap";
import {
  FaSearch, FaChevronDown, FaChevronRight, FaDownload, FaFilter,
  FaArrowUp, FaArrowDown
} from "react-icons/fa";
import "./Home.css";
import HeroHeader from "../components/Header";
import StatsCards from "../components/StatsCards";

/* ---------- Helpers (unchanged UI) ---------- */
const fmt = (n) => Number(n || 0).toLocaleString("en-IN");
const perfLabel = (v) => (v >= 85 ? "Excellent" : v >= 70 ? "Good" : v >= 50 ? "Average" : "Poor");

/* === FIXED: Sheets config + tiny fetcher === */
const SHEET_ID = "1EWhSL3ayUj5wMQVf8Y5hb7gif0Wx1CK6eTxuDCyo4lw";
const RANGE = "API!A1:O";
const API_KEY = import.meta?.env?.VITE_GOOGLE_API_KEY; // Fixed: Removed process.env
const num = (v) => (v === "" || v == null ? 0 : Number(String(v).replace(/[,₹]/g, "")));

async function fetchSheetRows() {
  // Add check for API key
  if (!API_KEY) {
    console.warn('Google Sheets API key not found in environment variables');
    return [];
  }
  
  try {
    const url =
      `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${encodeURIComponent(RANGE)}?key=${API_KEY}`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Sheets API ${res.status}: ${res.statusText}`);
    const data = await res.json();
    const values = data.values || [];
    if (!values.length) return [];

    const [header, ...rows] = values;
    const H = header.map(h => (h || "").trim());

    return rows
      .map(r => Object.fromEntries(H.map((k, i) => [k, r[i] ?? ""])))
      .map((r, i) => ({
        id: i + 1,
        store: r["Store"],
        manager: r["Manager"],
        brand: r["Brand"],
        revenue: num(r["Revenue"]),
        qty: num(r["Qty"]),
        yoy: num(r["YoY"]),
        walkins: num(r["Walkins"]),
        bills: num(r["Bills"]),
        conversion: num(r["Conversion %"]),
        abs: num(r["ABS"]),
        rating: num(r["Rating"]),
        targetAmount: num(r["Target Amount"]),
        targetPlanned: num(r["Target Planned"]),
        targetAchieved: num(r["Target Achieved"]),
        targetTrend: num(r["Target Trend"]),
      }))
      .filter(x => x.store && x.store.toUpperCase() !== "TOTAL");
  } catch (error) {
    console.error('Error fetching sheet data:', error);
    return [];
  }
}

/* ---------- Demo data kept as fallback ---------- */
const ROWS = [
  { id:1, store:"Kottayam", manager:"Sudheesh", brand:"Suitor Guy", revenue:1465273, qty:470, yoy:56, walkins:323, bills:300, conversion:86.1, abs:1.95, rating:86.1, targetAmount:1026679, targetPlanned:475, targetAchieved:479, targetTrend:-1 },
  { id:2, store:"Perumbavoor", manager:"Sufiar Dev", brand:"Suitor Guy", revenue:1465273, qty:479, yoy:56, walkins:323, bills:300, conversion:84.9, abs:1.42, rating:86.1, targetAmount:1026479, targetPlanned:475, targetAchieved:479, targetTrend:-1 },
  { id:3, store:"Edappally", manager:"Sufiar Dev", brand:"Suitor Guy", revenue:1465273, qty:470, yoy:56, walkins:323, bills:300, conversion:86.8, abs:1.26, rating:86.1, targetAmount:1026679, targetPlanned:475, targetAchieved:479, targetTrend:-1 },
  { id:4, store:"Chavakkad", manager:"Sufiar Dev", brand:"Suitor Guy", revenue:1464712, qty:470, yoy:59, walkins:300, bills:320, conversion:86.1, abs:1.4, rating:86.1, targetAmount:1019876, targetPlanned:475, targetAchieved:479, targetTrend:-1 },
  { id:5, store:"Thrissur", manager:"Sufiar Dev", brand:"Suitor Guy", revenue:1465273, qty:470, yoy:56, walkins:323, bills:300, conversion:84.1, abs:2.1, rating:86.1, targetAmount:1026679, targetPlanned:475, targetAchieved:479, targetTrend:-1 },
  { id:6, store:"Palakkad", manager:"Suitor Guy", brand:"Suitor Guy", revenue:1465273, qty:470, yoy:56, walkins:323, bills:300, conversion:84.7, abs:1.2, rating:86.1, targetAmount:1026679, targetPlanned:475, targetAchieved:479, targetTrend:-1 },
  { id:7, store:"Edappal", manager:"Suitor Guy", brand:"Suitor Guy", revenue:1465273, qty:464, yoy:56, walkins:323, bills:300, conversion:84.3, abs:2.6, rating:86.1, targetAmount:1026679, targetPlanned:475, targetAchieved:479, targetTrend:-1 },
  { id:8, store:"Vadakara", manager:"Suitor Guy", brand:"Suitor Guy", revenue:1465273, qty:459, yoy:56, walkins:323, bills:300, conversion:84.9, abs:2.8, rating:86.1, targetAmount:1026679, targetPlanned:475, targetAchieved:479, targetTrend:-1 },
  { id:9, store:"Kottakkal", manager:"Zorucci", brand:"Zorucci", revenue:1465273, qty:459, yoy:56, walkins:323, bills:300, conversion:84.9, abs:2.6, rating:86.1, targetAmount:1026679, targetPlanned:475, targetAchieved:479, targetTrend:-1 },
  { id:10, store:"Perinthalmanna", manager:"Zorucci", brand:"Zorucci", revenue:1465273, qty:459, yoy:56, walkins:323, bills:300, conversion:84.3, abs:2.3, rating:86.1, targetAmount:1026679, targetPlanned:475, targetAchieved:479, targetTrend:-1 },
  { id:11, store:"Manjeri", manager:"Zorucci", brand:"Zorucci", revenue:1465273, qty:459, yoy:56, walkins:323, bills:300, conversion:84.6, abs:2.8, rating:86.1, targetAmount:1026679, targetPlanned:475, targetAchieved:479, targetTrend:-1 },
  { id:12, store:"Kozhikode", manager:"Vishnu", brand:"Suitor Guy", revenue:1465273, qty:447, yoy:56, walkins:312, bills:290, conversion:84.2, abs:2.0, rating:86.1, targetAmount:1026679, targetPlanned:475, targetAchieved:479, targetTrend:-1 },
  { id:13, store:"Kalpetta", manager:"Vishnu", brand:"Suitor Guy", revenue:1465273, qty:447, yoy:56, walkins:312, bills:290, conversion:84.2, abs:2.1, rating:86.1, targetAmount:1026679, targetPlanned:475, targetAchieved:479, targetTrend:-1 },
  { id:14, store:"Kannur", manager:"Vishnu", brand:"Suitor Guy", revenue:1465273, qty:439, yoy:56, walkins:312, bills:290, conversion:82.7, abs:2.6, rating:86.1, targetAmount:1026679, targetPlanned:475, targetAchieved:479, targetTrend:-1 },
  { id:15, store:"Trivandrum", manager:"Vishnu", brand:"Suitor Guy", revenue:1465273, qty:439, yoy:56, walkins:312, bills:290, conversion:81.5, abs:2.2, rating:86.1, targetAmount:1026679, targetPlanned:475, targetAchieved:479, targetTrend:-1 },
  { id:16, store:"Edappally", manager:"Zorucci", brand:"Zorucci", revenue:1464272, qty:439, yoy:56, walkins:312, bills:290, conversion:84.3, abs:2.8, rating:86.1, targetAmount:1026679, targetPlanned:475, targetAchieved:479, targetTrend:1 },
  { id:17, store:"Kottakkal", manager:"Zorucci", brand:"Zorucci", revenue:1464272, qty:439, yoy:56, walkins:312, bills:290, conversion:84.9, abs:2.6, rating:86.1, targetAmount:1026679, targetPlanned:475, targetAchieved:479, targetTrend:1 },
  { id:18, store:"Perinthalmanna", manager:"Zorucci", brand:"Zorucci", revenue:1464272, qty:439, yoy:56, walkins:312, bills:290, conversion:64.3, abs:2.6, rating:86.1, targetAmount:1026679, targetPlanned:475, targetAchieved:459, targetTrend:-1 },
  { id:19, store:"Manjeri", manager:"Zorucci", brand:"Zorucci", revenue:1464272, qty:439, yoy:56, walkins:312, bills:290, conversion:64.2, abs:2.8, rating:86.1, targetAmount:1026679, targetPlanned:475, targetAchieved:439, targetTrend:-1 },
];

export default function StoreInsights() {
  /* === Live rows state; default to demo data === */
  const [rows, setRows] = useState(ROWS);
  const [loading, setLoading] = useState(false);

  const [query, setQuery] = useState("");
  const [storeFilter, setStoreFilter] = useState("All Stores");
  const [perfFilter, setPerfFilter] = useState("All Performance");
  const [month, setMonth] = useState("2025-07");
  const [expanded, setExpanded] = useState(() => new Set());
  const [compare, setCompare] = useState("Target");

  /* === Fetch data on component mount === */
  useEffect(() => {
    let cancelled = false;
    
    (async () => {
      setLoading(true);
      try {
        const liveData = await fetchSheetRows();
        if (!cancelled && liveData.length > 0) {
          setRows(liveData);
          console.log('✅ Successfully loaded data from Google Sheets');
        } else if (!cancelled) {
          console.log('📋 Using fallback demo data');
        }
      } catch (error) {
        if (!cancelled) {
          console.warn('⚠️ Failed to load Google Sheets data, using demo data:', error);
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    })();

    return () => { 
      cancelled = true; 
    };
  }, []);

  const storeOptions = useMemo(
    () => ["All Stores", ...Array.from(new Set(rows.map((r) => r.store)))],
    [rows]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return rows.filter((r) => {
      const textMatch =
        !q ||
        (r.store || "").toLowerCase().includes(q) ||
        (r.manager || "").toLowerCase().includes(q) ||
        (r.brand || "").toLowerCase().includes(q);
      const label = perfLabel(Number(r.conversion || 0));
      const perfMatch = perfFilter === "All Performance" || label === perfFilter;
      const storeMatch = storeFilter === "All Stores" || r.store === storeFilter;
      return textMatch && perfMatch && storeMatch;
    });
  }, [rows, query, storeFilter, perfFilter]);

  const toggleRow = useCallback((id) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }, []);

  return (
    <>
      <HeroHeader />
      <StatsCards />

      <div style={{ background: "#0b0b0b", minHeight: "100vh" }}>
        <Container fluid className="sp-wrap">

          {/* Tabs */}
          <Row className="mb-2">
            <Col>
              <ButtonGroup size="sm" aria-label="Primary tabs">
                <Button type="button" className="sp-tab">OVERVIEW</Button>
                <Button type="button" className="sp-tab sp-tab--active">STORE INSIGHTS</Button>
              </ButtonGroup>
            </Col>
          </Row>

          {/* Toolbar row */}
          <Row className="g-2 sp-toolbar" role="region" aria-label="Filters">
            <Col xs={12} md={4}>
              <InputGroup className="sp-input">
                <InputGroup.Text className="sp-input-pre">
                  <FaSearch />
                </InputGroup.Text>
                <Form.Control
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Store Names, Managers…"
                  className="sp-input-control"
                  aria-label="Search"
                />
              </InputGroup>
            </Col>

            <Col xs="auto">
              <Dropdown onSelect={(k) => setStoreFilter(k || "All Stores")}>
                <Dropdown.Toggle className="sp-dd">{storeFilter}</Dropdown.Toggle>
                <Dropdown.Menu variant="dark" className="sp-dd-menu">
                  {storeOptions.map((name) => (
                    <Dropdown.Item key={name} eventKey={name}>
                      {name}
                    </Dropdown.Item>
                  ))}
                </Dropdown.Menu>
              </Dropdown>
            </Col>

            <Col xs="auto">
              <Dropdown onSelect={(k) => setPerfFilter(k || "All Performance")}>
                <Dropdown.Toggle className="sp-dd">{perfFilter}</Dropdown.Toggle>
                <Dropdown.Menu variant="dark" className="sp-dd-menu">
                  {["All Performance", "Excellent", "Good", "Average", "Poor"].map((p) => (
                    <Dropdown.Item key={p} eventKey={p}>
                      {p}
                    </Dropdown.Item>
                  ))}
                </Dropdown.Menu>
              </Dropdown>
            </Col>

            <Col xs="auto">
              <Dropdown onSelect={(k) => setCompare(k || "Target")}>
                <Dropdown.Toggle className="sp-dd">Compare with <b className="sp-dd-bold">{compare}</b></Dropdown.Toggle>
                <Dropdown.Menu variant="dark" className="sp-dd-menu">
                  {["Target", "Last Month", "LTM", "Forecast"].map((p) => (
                    <Dropdown.Item key={p} eventKey={p}>
                      {p}
                    </Dropdown.Item>
                  ))}
                </Dropdown.Menu>
              </Dropdown>
            </Col>

            <Col xs="auto">
              <Form.Control
                type="month"
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="sp-month"
                aria-label="Select Month"
              />
            </Col>

            <Col xs="auto" className="ms-auto">
              <ButtonToolbar>
                <Button type="button" className="sp-btn">
                  <FaFilter style={{ marginRight: 6 }} />
                  Filters
                </Button>
                <Button type="button" className="sp-btn ms-2">
                  <FaDownload style={{ marginRight: 6 }} />
                  Export
                </Button>
              </ButtonToolbar>
            </Col>
          </Row>

          {/* Card */}
          <div className="sp-card">
            <div className="sp-card-head">
              <div className="sp-title">
                Store Performance
                {loading && <span style={{ marginLeft: 10, fontSize: '0.8em', opacity: 0.7 }}>Loading...</span>}
              </div>
              <div className="sp-sub">
                {new Date(`${month}-01`).toLocaleString("en-IN", { month: "long", year: "numeric" })} • {filtered.length} stores
              </div>
            </div>

            <div className="sp-table-wrap">
              <div className="sp-table-viewport">
                <Table hover variant="dark" borderless size="sm" className="sp-table">
                  <thead>
                    <tr>
                      <th style={{ width: 36 }} />
                      <th>Store</th>
                      <th>Revenue</th>
                      <th>Quantity</th>
                      <th>YoY Growth</th>
                      <th>Walk-ins</th>
                      <th>Total Bills</th>
                      <th>Conversion %</th>
                      <th>ABS</th>
                      <th>Rating</th>
                      <th>Performance</th>
                    </tr>
                  </thead>

                  <tbody>
                    {filtered.map((r, i) => {
                      const open = expanded.has(r.id);
                      const label = perfLabel(Number(r.conversion || 0));
                      const conversion = Number(r.conversion || 0);
                      const rating = Number(r.rating || 0);
                      const achieved = Number(r.targetAchieved || 0);
                      const planned = Number(r.targetPlanned || 0);
                      const isUp = achieved >= planned;

                      return (
                        <React.Fragment key={r.id}>
                          <tr
                            className={`sp-row ${i % 2 ? "sp-row--alt" : ""}`}
                            onClick={() => toggleRow(r.id)}
                            role="button"
                            aria-expanded={open}
                          >
                            <td className="sp-chevron">
                              {open ? <FaChevronDown /> : <FaChevronRight />}
                            </td>

                            {/* Store + manager + brand line */}
                            <td>
                              <div className="sp-store-title">{r.store}</div>
                              <div className="sp-store-sub">
                                <span className={`sp-badge ${(r.brand || "").toLowerCase() === "zorucci" ? "is-zr" : "is-sg"}`}>{r.brand}</span>
                                <span className="sp-sep">•</span>
                                <span className="sp-manager">{r.manager}</span>
                              </div>
                            </td>

                            {/* Revenue + target line with trend arrow */}
                            <td>
                              <div className="sp-revenue-main">₹{fmt(r.revenue)}</div>
                              <div className="sp-revenue-sub">
                                Target: ₹{fmt(r.targetAmount)}
                                {Number(r.targetTrend || 0) >= 0 ? (
                                  <FaArrowUp className="arrow-up" />
                                ) : (
                                  <FaArrowDown className="arrow-down" />
                                )}
                              </div>
                            </td>

                            {/* Quantity */}
                            <td>
                              <div className="sp-qty-main">{r.qty}</div>
                              <div className={`sp-qty-sub ${isUp ? "up" : "down"}`}>
                                <span>Target: {planned}</span>
                                {isUp ? <FaArrowUp className="arrow-up tiny" /> : <FaArrowDown className="arrow-down tiny" />}
                              </div>
                            </td>

                            {/* YoY Growth */}
                            <td>
                              <div className="sp-yoy-main">{r.yoy}%</div>
                              <div className="sp-yoy-sub">Target: 45%</div>
                            </td>

                            {/* Walk-ins & Bills */}
                            <td>
                              <div className="sp-walkins">{r.walkins}</div>
                              <div className="sp-walkins-sub">LTM: 11%</div>
                            </td>

                            <td>
                              <div className="sp-bills">{r.bills}</div>
                              <div className="sp-bills-sub">LTM: 30%</div>
                            </td>

                            {/* Conversion colored */}
                            <td className={conversion >= 90 ? "t-green" : conversion < 60 ? "t-red" : ""}>
                              {conversion.toFixed(1)}%
                            </td>

                            {/* ABS */}
                            <td>{Number(r.abs || 0).toFixed(2)}</td>

                            {/* Rating */}
                            <td>{rating.toFixed(1)}%</td>

                            {/* Performance pill */}
                            <td>
                              <span className={`sp-pill sp-${label.toLowerCase()}`}>{label}</span>
                            </td>
                          </tr>

                          {open && (
                            <tr className="sp-expand-row">
                              <td />
                              <td colSpan={10}>
                                <div className="sp-expand">
                                  <Row className="g-3">
                                    <Col md={4}>
                                      <div className="sp-sec-title">Store Details</div>
                                      <div className="sp-kv"><span>Brand</span><b>{r.brand}</b></div>
                                      <div className="sp-kv"><span>Manager</span><b>{r.manager}</b></div>
                                    </Col>

                                    <Col md={4}>
                                      <div className="sp-sec-title">Performance Metrics</div>
                                      <div className="sp-kv">
                                        <span>Avg Deal Size</span>
                                        <b>₹{fmt(Math.round((r.revenue || 0) / Math.max(1, r.bills || 0)))}</b>
                                      </div>
                                      <div className="sp-kv">
                                        <span>Avg Daily Walk-ins</span>
                                        <b>{Math.round((r.walkins || 0) / 30)}</b>
                                      </div>
                                      <div className="sp-kv"><span>Conversion</span><b>{conversion.toFixed(1)}%</b></div>
                                      <div className="sp-kv"><span>Rating</span><b>{rating.toFixed(1)}%</b></div>
                                    </Col>

                                    <Col md={4}>
                                      <div className="sp-sec-title">Sales</div>
                                      <div className="sp-kv"><span>Target</span><b>₹{fmt(r.targetAmount)}</b></div>
                                      <div className="sp-kv">
                                        <span>Achievement</span>
                                        <b>
                                          {Math.min(100, Math.round(((r.revenue || 0) / Math.max(1, r.targetAmount || 0)) * 100))}%
                                        </b>
                                      </div>
                                      <div className="sp-kv">
                                        <span>Status</span>
                                        <b className={`sp-${label.toLowerCase()}`}>{label}</b>
                                      </div>
                                    </Col>
                                  </Row>
                                </div>
                              </td>
                            </tr>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </tbody>
                </Table>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </>
  );
}
