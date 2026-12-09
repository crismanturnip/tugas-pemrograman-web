-- Tambahkan mahasiswa
INSERT INTO mahasiswa (nim, nama)
VALUES ('124140118', 'Crisman Panorangi Turnip');

-- Ambil tiga mata kuliah
INSERT INTO krs (mahasiswa_id, matkul_id, semester)
VALUES
  ((SELECT id FROM mahasiswa WHERE nim = '124140118'), 1, 3),
  ((SELECT id FROM mahasiswa WHERE nim = '124140118'), 2, 3),
  ((SELECT id FROM mahasiswa WHERE nim = '124140118'), 3, 3);