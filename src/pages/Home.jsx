// StoreInsights.jsx
import React, { useMemo, useState } from "react";
import {
  Container, Row, Col, Button, ButtonGroup, InputGroup,
  Form, Dropdown, Table, Badge
} from "react-bootstrap";
import {
  FaSearch, FaChevronDown, FaChevronUp,
  FaArrowUp, FaArrowDown, FaDownload, FaFilter
} from "react-icons/fa";
import HeroHeader from "../components/Header";
import StatsCards from "../components/StatsCards";

// ------- Mini theme (inline styles) -------
const colors = {
  pageBg: "#0b0b0b",
  card: "#121314",
  border: "rgba(255,255,255,0.08)",
  text: "#eaeaea",
  sub: "rgba(255,255,255,0.65)",
  faint: "rgba(255,255,255,0.45)",
  good: "#22c55e",
  avg: "#f59e0b",
  poor: "#ef4444",
  chip: "rgba(255,255,255,0.06)",
};

// badge helper
const perfBadge = (score) => {
  const txt = score >= 80 ? "Excellent"
    : score >= 65 ? "Good"
    : score >= 45 ? "Average"
    : "Poor";
  const bg =
    txt === "Excellent" ? "#10b981" :
    txt === "Good" ? "#22c55e" :
    txt === "Average" ? "#f59e0b" : "#ef4444";
  return <Badge style={{ background: bg }}>{txt}</Badge>;
};

// trend chip
const Trend = ({ v = 0 }) => {
  const up = v >= 0;
  return (
    <span
      style={{
        display: "inline-flex",
        gap: 6,
        alignItems: "center",
        fontSize: 12,
        padding: "2px 8px",
        borderRadius: 6,
        background: colors.chip,
        border: `1px solid ${colors.border}`,
        color: colors.text,
      }}
    >
      {up ? <FaArrowUp size={12} /> : <FaArrowDown size={12} />}
      <span>{Math.abs(v).toFixed(1)}%</span>
      <span style={{ color: colors.faint }}>vs LY</span>
    </span>
  );
};

// sample rows (replace with API data)
const SAMPLE = [
  {
    id: 1, store: "Kottayam", revenue: 864653, qty: 470, target: 471,
    walkins: 365, bills: 325, conv: 86.1, rpu: 92.7, trend: 5.4,
    manager: "Athul KR", phone: "+91 773593 2674", city: "Kottayam",
    positive: 92.4, saleSheet: 56.1, saleGrowth: 9.8
  },
  {
    id: 2, store: "Ernakulam", revenue: 764123, qty: 420, target: 470,
    walkins: 355, bills: 285, conv: 68.7, rpu: 88.9, trend: -3.1,
    manager: "Anas MJ", phone: "+91 88475 23450", city: "Kochi",
    positive: 88.1, saleSheet: 52.7, saleGrowth: 6.2
  },
  {
    id: 3, store: "Trivandrum", revenue: 598540, qty: 364, target: 390,
    walkins: 330, bills: 211, conv: 53.7, rpu: 81.2, trend: -5.7,
    manager: "Sujith MS", phone: "+91 98470 12345", city: "TVM",
    positive: 76.2, saleSheet: 49.1, saleGrowth: -1.3
  },
];

export default function StoreInsights() {
  const [query, setQuery] = useState("");
  const [storeFilter, setStoreFilter] = useState("All Stores");
  const [perfFilter, setPerfFilter] = useState("All Performance");
  const [expanded, setExpanded] = useState(new Set()); // row ids

  const filtered = useMemo(() => {
    return SAMPLE.filter((r) => {
      const q = query.trim().toLowerCase();
      const matchQ =
        !q ||
        r.store.toLowerCase().includes(q) ||
        r.manager.toLowerCase().includes(q);
      const perfScore = r.conv; // use conversion as performance proxy
      const perfBucket =
        perfScore >= 80 ? "Excellent" :
        perfScore >= 65 ? "Good" :
        perfScore >= 45 ? "Average" : "Poor";
      const matchPerf =
        perfFilter === "All Performance" || perfFilter === perfBucket;
      const matchStore =
        storeFilter === "All Stores" || storeFilter === r.store;
      return matchQ && matchPerf && matchStore;
    });
  }, [query, storeFilter, perfFilter]);

  const toggleRow = (id) => {
    const next = new Set(expanded);
    next.has(id) ? next.delete(id) : next.add(id);
    setExpanded(next);
  };

  // helpers
  const fmt = (n) =>
    n.toLocaleString("en-IN", { maximumFractionDigits: 0 });

  const headerChip = (label) => (
    <span style={{ fontSize: 12, color: colors.faint }}>{label}</span>
  );

  return (
   <>
   <HeroHeader/>
   <StatsCards/>
      <div style={{ background: colors.pageBg, minHeight: "100vh", paddingBottom: 24 }}>
        <Container fluid style={{ padding: 12 }}>
          {/* Top Tabs */}
          <Row className="mb-3">
            <Col>
              <ButtonGroup>
                <Button
                  style={{
                    background: colors.card,
                    border: `1px solid ${colors.border}`,
                    color: colors.text,
                  }}
                  size="sm"
                  active
                >
                  OVERVIEW
                </Button>
                <Button
                  style={{
                    background: colors.card,
                    border: `1px solid ${colors.border}`,
                    color: colors.text,
                  }}
                  size="sm"
                >
                  STORE INSIGHTS
                </Button>
              </ButtonGroup>
            </Col>
          </Row>
  
          {/* Toolbar */}
          <Row
            className="g-2 mb-3"
            style={{
              background: colors.card,
              border: `1px solid ${colors.border}`,
              borderRadius: 12,
              padding: 12,
              color: colors.text,
            }}
          >
            <Col xs={12} md={4}>
              <InputGroup>
                <InputGroup.Text
                  style={{
                    background: "transparent",
                    color: colors.sub,
                    border: `1px solid ${colors.border}`,
                    borderRight: "none",
                  }}
                >
                  <FaSearch />
                </InputGroup.Text>
                <Form.Control
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search Store, Names, Managers…"
                  style={{
                    background: "transparent",
                    color: colors.text,
                    border: `1px solid ${colors.border}`,
                    borderLeft: "none",
                  }}
                />
              </InputGroup>
            </Col>
  
            <Col xs={12} md="auto">
              <Dropdown onSelect={(k) => setStoreFilter(k || "All Stores")}>
                <Dropdown.Toggle
                  size="sm"
                  style={{
                    background: colors.card,
                    border: `1px solid ${colors.border}`,
                    color: colors.text,
                  }}
                >
                  {storeFilter}
                </Dropdown.Toggle>
                <Dropdown.Menu variant="dark">
                  <Dropdown.Item eventKey="All Stores">All Stores</Dropdown.Item>
                  {SAMPLE.map((r) => (
                    <Dropdown.Item key={r.id} eventKey={r.store}>
                      {r.store}
                    </Dropdown.Item>
                  ))}
                </Dropdown.Menu>
              </Dropdown>
            </Col>
  
            <Col xs={12} md="auto">
              <Dropdown onSelect={(k) => setPerfFilter(k || "All Performance")}>
                <Dropdown.Toggle
                  size="sm"
                  style={{
                    background: colors.card,
                    border: `1px solid ${colors.border}`,
                    color: colors.text,
                  }}
                >
                  {perfFilter}
                </Dropdown.Toggle>
                <Dropdown.Menu variant="dark">
                  {["All Performance", "Excellent", "Good", "Average", "Poor"].map(
                    (p) => (
                      <Dropdown.Item key={p} eventKey={p}>
                        {p}
                      </Dropdown.Item>
                    )
                  )}
                </Dropdown.Menu>
              </Dropdown>
            </Col>
  
            <Col xs={12} md="auto">
              <Form.Control
                type="month"
                defaultValue="2025-07"
                style={{
                  background: colors.card,
                  color: colors.text,
                  border: `1px solid ${colors.border}`,
                }}
                size="sm"
              />
            </Col>
  
            <Col xs="auto" className="ms-auto">
              <Button
                size="sm"
                style={{
                  background: colors.card,
                  border: `1px solid ${colors.border}`,
                  color: colors.text,
                  marginRight: 8,
                }}
              >
                <FaFilter style={{ marginRight: 6 }} />
                Filters
              </Button>
              <Button
                size="sm"
                style={{
                  background: colors.card,
                  border: `1px solid ${colors.border}`,
                  color: colors.text,
                }}
              >
                <FaDownload style={{ marginRight: 6 }} />
                Export
              </Button>
            </Col>
          </Row>
  
          {/* Table Card */}
          <div
            style={{
              background: colors.card,
              border: `1px solid ${colors.border}`,
              borderRadius: 12,
              overflow: "hidden",
            }}
          >
            <div
              style={{
                padding: 12,
                borderBottom: `1px solid ${colors.border}`,
                color: colors.text,
              }}
            >
              <div style={{ fontWeight: 600 }}>Store Performance</div>
              <div style={{ fontSize: 12, color: colors.faint }}>
                {headerChip("July 2025")} • {headerChip(`${filtered.length} stores`)}
              </div>
            </div>
  
            <div style={{ padding: 8 }}>
              <Table responsive hover variant="dark" borderless size="sm">
                <thead style={{ color: colors.sub }}>
                  <tr>
                    <th style={{ width: 36 }}></th>
                    <th>Store</th>
                    <th>Revenue</th>
                    <th>Quantity</th>
                    <th>Target Achieved</th>
                    <th>Walk-ins</th>
                    <th>Total Bills</th>
                    <th>Conversion</th>
                    <th>RPU</th>
                    <th>Trend</th>
                    <th>Performance</th>
                  </tr>
                </thead>
                <tbody style={{ color: colors.text }}>
                  {filtered.map((r) => {
                    const open = expanded.has(r.id);
                    return (
                      <React.Fragment key={r.id}>
                        <tr
                          style={{ cursor: "pointer" }}
                          onClick={() => toggleRow(r.id)}
                        >
                          <td style={{ color: colors.faint }}>
                            {open ? <FaChevronUp /> : <FaChevronDown />}
                          </td>
                          <td>
                            <div style={{ fontWeight: 600 }}>{r.store}</div>
                            <div style={{ fontSize: 12, color: colors.faint }}>
                              Manager: {r.manager}
                            </div>
                          </td>
                          <td>₹{fmt(r.revenue)}</td>
                          <td>{r.qty}</td>
                          <td>{r.target}</td>
                          <td>{r.walkins}</td>
                          <td>{r.bills}</td>
                          <td>{r.conv.toFixed(1)}%</td>
                          <td>{r.rpu.toFixed(1)}%</td>
                          <td>
                            <Trend v={r.trend} />
                          </td>
                          <td>{perfBadge(r.conv)}</td>
                        </tr>
  
                        {open && (
                          <tr>
                            <td />
                            <td colSpan={10}>
                              {/* Expanded panel */}
                              <div
                                style={{
                                  margin: "6px 0 12px 0",
                                  padding: 12,
                                  borderRadius: 10,
                                  border: `1px solid ${colors.border}`,
                                  background: "#0f1011",
                                }}
                              >
                                <Row className="g-3">
                                  <Col md={4}>
                                    <div style={{ color: colors.sub, marginBottom: 6 }}>
                                      Store Details
                                    </div>
                                    <div style={{ fontSize: 13 }}>
                                      <div>
                                        <span style={{ color: colors.faint }}>City:</span>{" "}
                                        {r.city}
                                      </div>
                                      <div>
                                        <span style={{ color: colors.faint }}>Manager:</span>{" "}
                                        {r.manager}
                                      </div>
                                      <div>
                                        <span style={{ color: colors.faint }}>Contact:</span>{" "}
                                        {r.phone}
                                      </div>
                                    </div>
                                  </Col>
  
                                  <Col md={4}>
                                    <div style={{ color: colors.sub, marginBottom: 6 }}>
                                      Performance Metric
                                    </div>
                                    <div style={{ fontSize: 13 }}>
                                      <div>Avg Deal Size: ₹{fmt(Math.round(r.revenue / Math.max(1, r.bills)))}</div>
                                      <div>Avg Daily Walk-ins: {Math.round(r.walkins / 30)}</div>
                                      <div>Conversion Rate: {r.conv.toFixed(1)}%</div>
                                      <div>RPU: {r.rpu.toFixed(1)}%</div>
                                    </div>
                                  </Col>
  
                                  <Col md={4}>
                                    <div style={{ color: colors.sub, marginBottom: 6 }}>
                                      Sales
                                    </div>
                                    <div style={{ fontSize: 13 }}>
                                      <div>Sheet: {r.saleSheet}%</div>
                                      <div>Sale Growth: {r.saleGrowth}%</div>
                                      <div>Positive Reviews: {r.positive}%</div>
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
        </Container>
      </div>
   </>
  );
}
