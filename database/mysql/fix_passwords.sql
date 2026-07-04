-- UrbanRF — Perbaiki password_hash untuk DB MySQL yang sudah terlanjur diimport.
-- Jalankan: mysql -u root -p urbanrf < database/mysql/fix_passwords.sql
USE urbanrf;
UPDATE users SET password_hash = '$2b$12$YZmsbH2ObMYzfSdEkrweVuhgnaZ79QuUn4n24yxRp4J.EmQgk6DcW' WHERE username = 'admin';
UPDATE users SET password_hash = '$2b$12$1a37h8D6X7owITaZiRDJT.hUAOiAxnPRt5EsSiuYkDPzbWDAYWaDa' WHERE username = 'peneliti';
UPDATE users SET password_hash = '$2b$12$2Oplg8JffXhKfx1KqqFFweqvb1.9cEDGGYcsidg6ZMIL5HDhUgdU6' WHERE username NOT IN ('admin','peneliti');
