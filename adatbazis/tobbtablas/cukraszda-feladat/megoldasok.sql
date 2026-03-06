1. feladat
CREATE DATABASE cukraszda DEFAULT CHARACTER SET utf8 COLLATE utf8_hungarian_ci
3. feladat
ALTER TABLE `tartalom` ADD INDEX( `sutiid`);
ALTER TABLE `ar` ADD INDEX( `sutiid`);
4. feladat

5. feladat
INSERT INTO `suti` (`id`, `nev`, `tipus`, `dijazott`) VALUES ('1234', 'Mákos', 'bejgli', '0');
6. feladat
SELECT suti.nev,suti.tipus,ar.ertek
FROM ar INNER JOIN suti ON suti.id=ar.sutiid 
INNER JOIN tartalom ON suti.id=tartalom.sutiid
WHERE tartalom.mentes="L" AND (suti.tipus="pite" OR suti.tipus="tortaszelet")
ORDER BY suti.tipus,suti.nev
7. feladat
SELECT suti.nev,suti.tipus
FROM suti
WHERE suti.nev LIKE "%geszteny%"
GROUP BY suti.nev
ORDER BY suti.nev
8. feladat
SELECT suti.nev,6*ar.ertek AS fizetendő
FROM ar INNER JOIN suti ON suti.id=ar.sutiid 
INNER JOIN tartalom ON suti.id=tartalom.sutiid
WHERE (tartalom.mentes="L" OR tartalom.mentes="Te") AND ar.egyseg="24 szeletes"
ORDER BY fizetendő DESC


9. feladat
SELECT suti.tipus,AVG(ar.ertek) AS atlagar,COUNT(ar.egyseg) AS sutiszam
FROM ar INNER JOIN suti ON suti.id=ar.sutiid 
GROUP BY suti.tipus
HAVING sutiszam<=10

10. feladat
SELECT suti.nev,ar.ertek,ar.egyseg,tartalom.mentes,suti.tipus
FROM ar INNER JOIN suti ON suti.id=ar.sutiid 
INNER JOIN tartalom ON suti.id=tartalom.sutiid
WHERE suti.tipus NOT LIKE "%torta%"
ORDER by ar.ertek DESC
LIMIT 10

