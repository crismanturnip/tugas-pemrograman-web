INSERT INTO mahasiswa (nim, nama)
VALUES ('124140118', 'Crisman Panorangi Turnip');

INSERT INTO krs (mahasiswa_id, matkul_id, semester)
VALUES
  ((SELECT id FROM mahasiswa WHERE nim = '124140118'), 1, 3),
  ((SELECT id FROM mahasiswa WHERE nim = '124140118'), 2, 3),
  ((SELECT id FROM mahasiswa WHERE nim = '124140118'), 3, 3);

SELECT mahasiswa.nim, mahasiswa.nama,
       matkul.kode, matkul.nama AS mata_kuliah,
       matkul.sks, krs.semester
FROM krs
JOIN mahasiswa ON krs.mahasiswa_id = mahasiswa.id
JOIN matkul ON krs.matkul_id = matkul.id
WHERE krs.semester = 3
ORDER BY mahasiswa.nim, matkul.kode;

SELECT mahasiswa.nim, mahasiswa.nama,
       SUM(matkul.sks) AS total_sks
FROM mahasiswa
JOIN krs ON mahasiswa.id = krs.mahasiswa_id
JOIN matkul ON krs.matkul_id = matkul.id
GROUP BY mahasiswa.id, mahasiswa.nim, mahasiswa.nama
HAVING SUM(matkul.sks) > 6
ORDER BY mahasiswa.nim;