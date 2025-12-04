-- Clean up any existing seed data to avoid duplicates
DELETE FROM routes;
DELETE FROM ship_compliance WHERE ship_id LIKE 'SHIP%' AND year IN (2024, 2023);
DELETE FROM bank_entries WHERE ship_id LIKE 'SHIP%' AND year IN (2024, 2023);

-- Seed data for routes (30 routes as per spec)
INSERT INTO routes (route_id, vessel_type, fuel_type, year, ghg_intensity, fuel_consumption, distance, total_emissions, is_baseline)
VALUES
  ('ROUTE_001', 'Panamax', 'HFO', 2024, 85.2, 15000, 3500, 1278000, TRUE),
  ('ROUTE_002', 'Panamax', 'HFO', 2024, 92.5, 14800, 3400, 1368320, FALSE),
  ('ROUTE_003', 'Panamax', 'MGO', 2024, 78.4, 12500, 3500, 980000, FALSE),
  ('ROUTE_004', 'Handysize', 'HFO', 2024, 95.1, 8500, 2200, 807850, FALSE),
  ('ROUTE_005', 'Handysize', 'MGO', 2024, 80.3, 7800, 2100, 626340, FALSE),
  ('ROUTE_006', 'Handysize', 'LNG', 2024, 45.2, 9200, 2200, 416384, FALSE),
  ('ROUTE_007', 'Suezmax', 'HFO', 2024, 88.6, 22000, 5000, 1948000, FALSE),
  ('ROUTE_008', 'Suezmax', 'LSFO', 2024, 84.2, 20500, 4800, 1727640, FALSE),
  ('ROUTE_009', 'Suezmax', 'LNG', 2024, 50.5, 24000, 5000, 1212000, FALSE),
  ('ROUTE_010', 'NewGenship', 'HFO', 2024, 72.5, 18000, 4200, 1305000, FALSE),
  ('ROUTE_011', 'NewGenship', 'MGO', 2024, 65.3, 16000, 4000, 1044800, FALSE),
  ('ROUTE_012', 'NewGenship', 'LNG', 2024, 38.9, 19000, 4200, 739100, FALSE),
  ('ROUTE_013', 'Panamax', 'HFO', 2024, 98.2, 15500, 3600, 1527100, FALSE),
  ('ROUTE_014', 'Panamax', 'LSFO', 2024, 82.1, 14200, 3400, 1165622, FALSE),
  ('ROUTE_015', 'Panamax', 'LNG', 2024, 42.5, 16800, 3500, 714000, FALSE),
  ('ROUTE_016', 'Handysize', 'HFO', 2024, 91.3, 9000, 2300, 821700, FALSE),
  ('ROUTE_017', 'Handysize', 'LSFO', 2024, 76.5, 8200, 2200, 627700, FALSE),
  ('ROUTE_018', 'Handysize', 'LNG', 2024, 44.1, 8900, 2300, 392730, FALSE),
  ('ROUTE_019', 'Suezmax', 'HFO', 2024, 93.8, 23000, 5200, 2158400, FALSE),
  ('ROUTE_020', 'Suezmax', 'MGO', 2024, 79.2, 21000, 5000, 1663200, FALSE),
  ('ROUTE_021', 'Suezmax', 'LNG', 2024, 48.3, 25000, 5200, 1207500, FALSE),
  ('ROUTE_022', 'NewGenship', 'HFO', 2024, 68.9, 17500, 4100, 1205575, FALSE),
  ('ROUTE_023', 'NewGenship', 'LSFO', 2024, 63.2, 15800, 3900, 998560, FALSE),
  ('ROUTE_024', 'NewGenship', 'LNG', 2024, 40.5, 18500, 4100, 749250, FALSE),
  ('ROUTE_025', 'Panamax', 'HFO', 2024, 86.5, 15200, 3550, 1311800, FALSE),
  ('ROUTE_026', 'Handysize', 'HFO', 2024, 89.7, 8800, 2250, 789360, FALSE),
  ('ROUTE_027', 'Suezmax', 'HFO', 2024, 90.1, 22500, 5100, 2024500, FALSE),
  ('ROUTE_028', 'NewGenship', 'MGO', 2024, 62.1, 16200, 4000, 1006020, FALSE),
  ('ROUTE_029', 'Panamax', 'MGO', 2024, 79.8, 13200, 3300, 1052640, FALSE),
  ('ROUTE_030', 'Handysize', 'LNG', 2024, 43.5, 9100, 2400, 395850, FALSE);

-- Seed sample compliance data
INSERT INTO ship_compliance (ship_id, year, cb_gco2eq) VALUES
  ('SHIP001', 2024, 125.5),
  ('SHIP002', 2024, -45.3),
  ('SHIP003', 2024, 200.2),
  ('SHIP004', 2024, -150.8),
  ('SHIP005', 2024, 75.1);

-- Seed sample banking data
INSERT INTO bank_entries (ship_id, year, amount_gco2eq) VALUES
  ('SHIP001', 2024, 50.0),
  ('SHIP001', 2023, 35.5),
  ('SHIP003', 2024, 100.2),
  ('SHIP005', 2023, 40.0);
