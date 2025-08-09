// StoreInsights.jsx
import React, { useMemo, useState, useCallback } from "react";
import {
  Container, Row, Col, Button, ButtonGroup, InputGroup,
  Form, Dropdown, Table
} from "react-bootstrap";
import {
  FaSearch, FaChevronDown, FaChevronRight, FaDownload, FaFilter, FaArrowUp, FaArrowDown
} from "react-icons/fa";
import "./Home.css";
import HeroHeader from "../components/Header";
import StatsCards from "../components/StatsCards";

/* ---------- Helpers ---------- */
const fmt = (n) => Number(n || 0).toLocaleString("en-IN");
const perfLabel = (v) => (v >= 85 ? "Excellent" : v >= 70 ? "Good" : v >= 50 ? "Average" : "Poor");

/* ---------- Sample data (replace with API) ---------- */
const ROWS = [
  { id:1, store:"Thrissur",       brand:"Suitor Guy", revenue:1115673, qty:470, targetAchieved:479, targetPlanned:475, targetAmount:1026679, targetTrend:-1, targetDelta:75,  walkins:380, bills:325, conversion:86.1, rating:86.1 },
  { id:2, store:"Palakkad",       brand:"Suitor Guy", revenue:845673,  qty:470, targetAchieved:479, targetPlanned:475, targetAmount:1026679, targetTrend:-1, targetDelta:75,  walkins:380, bills:325, conversion:86.1, rating:86.1 },
  { id:3, store:"Edappal",        brand:"Suitor Guy", revenue:845673,  qty:470, targetAchieved:479, targetPlanned:475, targetAmount:1026679, targetTrend:-1, targetDelta:75,  walkins:380, bills:325, conversion:86.1, rating:86.1 },
  { id:4, store:"Vadakara",       brand:"Suitor Guy", revenue:845673,  qty:411, targetAchieved:479, targetPlanned:475, targetAmount:1026679, targetTrend:-1, targetDelta:75,  walkins:373, bills:358, conversion:54.1, rating:86.1 },
  { id:5, store:"Kalpetta",       brand:"Suitor Guy", revenue:845673,  qty:411, targetAchieved:479, targetPlanned:475, targetAmount:1026679, targetTrend:-1, targetDelta:75,  walkins:373, bills:358, conversion:54.1, rating:86.1 },
  { id:6, store:"Kannur",         brand:"Suitor Guy", revenue:845673,  qty:354, targetAchieved:479, targetPlanned:475, targetAmount:1026679, targetTrend:-1, targetDelta:75,  walkins:356, bills:311, conversion:53.7, rating:86.1 },
  { id:7, store:"Trivandrum",     brand:"Suitor Guy", revenue:845673,  qty:354, targetAchieved:479, targetPlanned:475, targetAmount:1026679, targetTrend:-1, targetDelta:75,  walkins:356, bills:311, conversion:53.7, rating:86.1 },
  { id:8, store:"Edappally",      brand:"Zorucci",    revenue:845673,  qty:384, targetAchieved:479, targetPlanned:475, targetAmount:1026679, targetTrend:-1, targetDelta:75,  walkins:301, bills:256, conversion:76.1, rating:86.1 },
  { id:9,  store:"Kottakkal",     brand:"Zorucci",    revenue:845673,  qty:384, targetAchieved:479, targetPlanned:475, targetAmount:1026679, targetTrend:-1, targetDelta:75,  walkins:301, bills:256, conversion:76.1, rating:86.1 },
  { id:10, store:"Perinthalmanna",brand:"Zorucci",    revenue:845673,  qty:259, targetAchieved:479, targetPlanned:475, targetAmount:1026679, targetTrend:-1, targetDelta:75,  walkins:256, bills:244, conversion:92.4, rating:86.1 },
  { id:11, store:"Manjeri",       brand:"Zorucci",    revenue:845673,  qty:332, targetAchieved:479, targetPlanned:475, targetAmount:1026679, targetTrend:-1, targetDelta:75,  walkins:304, bills:298, conversion:94.1, rating:86.1 },
];

export default function StoreInsights() {
  const [query, setQuery] = useState("");
  const [storeFilter, setStoreFilter] = useState("All Stores");
  const [perfFilter, setPerfFilter] = useState("All Performance");
  const [month, setMonth] = useState("2025-07");
  const [expanded, setExpanded] = useState(() => new Set());

  const storeOptions = useMemo(
    () => ["All Stores", ...Array.from(new Set(ROWS.map((r) => r.store)))],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ROWS.filter((r) => {
      const textMatch = !q || r.store.toLowerCase().includes(q) || (r.brand || "").toLowerCase().includes(q);
      const label = perfLabel(Number(r.conversion || 0));
      const perfMatch = perfFilter === "All Performance" || label === perfFilter;
      const storeMatch = storeFilter === "All Stores" || r.store === storeFilter;
      return textMatch && perfMatch && storeMatch;
    });
  }, [query, storeFilter, perfFilter]);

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
                <Button type="button" className="sp-tab sp-tab--active">OVERVIEW</Button>
                <Button type="button" className="sp-tab">STORE INSIGHTS</Button>
              </ButtonGroup>
            </Col>
          </Row>

          {/* Toolbar */}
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
              <Form.Control
                type="month"
                value={month}
                onChange={(e) => setMonth(e.target.value)}
                className="sp-month"
                aria-label="Select Month"
              />
            </Col>

            <Col xs="auto" className="ms-auto">
              <Button type="button" className="sp-btn">
                <FaFilter style={{ marginRight: 6 }} />
                Filters
              </Button>
              <Button type="button" className="sp-btn ms-2">
                <FaDownload style={{ marginRight: 6 }} />
                Export
              </Button>
            </Col>
          </Row>

          {/* Card */}
          <div className="sp-card">
            <div className="sp-card-head">
              <div className="sp-title">Store Performance</div>
              <div className="sp-sub">
                {new Date(`${month}-01`).toLocaleString("en-IN", { month: "long", year: "numeric" })} • {filtered.length} stores
              </div>
            </div>

            <div className="sp-table-wrap">
              {/* viewport makes only the table body scroll; header stays sticky via CSS */}
              <div className="sp-table-viewport">
                <Table hover variant="dark" borderless size="sm" className="sp-table">
                  <thead>
                    <tr>
                      <th style={{ width: 36 }} />
                      <th>Store</th>
                      <th>Revenue</th>
                      <th>Quantity</th>
                      <th>Target Achieved</th>
                      <th>Walk-ins</th>
                      <th>Total Bills</th>
                      <th>Conversion %</th>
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

                            {/* Store + brand line */}
                            <td>
                              <div className="sp-store-title">{r.store}</div>
                              <div className={`sp-store-brand ${(r.brand || "").toLowerCase() === "zorucci" ? "zr" : "sg"}`}>
                                {r.brand}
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
                            <td>{r.qty}</td>

                            {/* Target Achieved (screenshot style) */}
                            <td>
                              <div className="sp-target-main">{achieved}</div>
                              <div className={`sp-target-sub ${isUp ? "up" : "down"}`}>
                                <span>Target : {planned}</span>
                                {isUp ? (
                                  <FaArrowUp className="arrow-up tiny" />
                                ) : (
                                  <FaArrowDown className="arrow-down tiny" />
                                )}
                              </div>
                            </td>

                            {/* Walk-ins & Bills */}
                            <td>{r.walkins}</td>
                            <td>{r.bills}</td>

                            {/* Conversion colored */}
                            <td className={conversion >= 90 ? "t-green" : conversion < 60 ? "t-red" : ""}>
                              {conversion.toFixed(1)}%
                            </td>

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
                              <td colSpan={9}>
                                <div className="sp-expand">
                                  <Row className="g-3">
                                    <Col md={4}>
                                      <div className="sp-sec-title">Store Details</div>
                                      <div className="sp-kv"><span>Brand</span><b>{r.brand}</b></div>
                                      <div className="sp-kv"><span>Contact</span><b>—</b></div>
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
                                      <div className="sp-sec-title">Sale</div>
                                      <div className="sp-kv"><span>Target</span><b>₹{fmt(r.targetAmount)}</b></div>
                                      <div className="sp-kv">
                                        <span>Sheet Achieved</span>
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
