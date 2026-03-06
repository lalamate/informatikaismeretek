1. feladat
CREATE DATABASE vizilabda DEFAULT CHARACTER SET utf8 COLLATE utf8_hungarian_ci

3. feladat
SELECT bajnoksag.ev,bajnoksag.helyszin
FROM bajnoksag
WHERE bajnoksag.helyezes=1
ORDER BY bajnoksag.ev DESC

4. feladat
SELECT bajnoksag.verseny,bajnoksag.helyszin,bajnoksag.helyezes,kapitany.neve
FROM bajnoksag INNER JOIN kapitany ON kapitany.id=bajnoksag.kapitanyid
WHERE bajnoksag.ev=2008


5. feladat
SELECT kapitany.neve,(bajnoksag.ev-kapitany.szuletett) AS életkor,bajnoksag.helyszin
FROM bajnoksag INNER JOIN kapitany ON kapitany.id=bajnoksag.kapitanyid
ORDER BY kapitany.neve


6. feladat
SELECT kapitany.neve,COUNT(bajnoksag.id) AS versenyek
FROM bajnoksag INNER JOIN kapitany ON kapitany.id=bajnoksag.kapitanyid
GROUP BY kapitany.neve
ORDER BY versenyek DESC


7. feladat
SELECT DISTINCT kapitany.neve,kapitany.szuletett
FROM bajnoksag INNER JOIN kapitany ON kapitany.id=bajnoksag.kapitanyid
WHERE kapitany.neve LIKE "%Dezső%" AND bajnoksag.verseny="Olimpia"
ORDER BY kapitany.neve


8. feladat
SELECT kapitany.neve,COUNT(bajnoksag.id) AS versenyek
FROM bajnoksag INNER JOIN kapitany ON kapitany.id=bajnoksag.kapitanyid
WHERE bajnoksag.helyezes<=3
GROUP BY kapitany.neve
ORDER BY versenyek DESC


9. feladat
SELECT AVG(kapitany.meghalt-kapitany.szuletett) AS "átlagos életkor"
FROM kapitany
WHERE kapitany.meghalt!=0


10. feladat
SELECT kapitany.neve,(kapitany.meghalt-kapitany.szuletett) AS életkor
FROM kapitany
WHERE kapitany.meghalt!=0
ORDER BY életkor DESC
LIMIT 5


11. feladat
SELECT kapitany.neve,kapitany.meghalt,bajnoksag.helyszin,bajnoksag.ev
FROM bajnoksag INNER JOIN kapitany ON kapitany.id=bajnoksag.kapitanyid
WHERE bajnoksag.verseny="Olimpia" AND kapitany.meghalt=bajnoksag.ev+1



12. feladat
SELECT kapitany.neve,COUNT(bajnoksag.id)
FROM bajnoksag INNER JOIN kapitany ON kapitany.id=bajnoksag.kapitanyid
WHERE bajnoksag.helyezes>=3
GROUP BY kapitany.neve
HAVING COUNT(bajnoksag.id)>=3











