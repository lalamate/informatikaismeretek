  CREATE TABLE `ar` (
  `id` int(3) NOT NULL,
  `sutiid` int(3) DEFAULT NULL,
  `ertek` int(5) DEFAULT NULL,
  `egyseg` varchar(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

CREATE TABLE `suti` (
  `id` int(3) NOT NULL,
  `nev` varchar(40) DEFAULT NULL,
  `tipus` varchar(18) DEFAULT NULL,
  `dijazott` int(2) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

CREATE TABLE `tartalom` (
  `id` int(2) NOT NULL,
  `sutiid` int(3) DEFAULT NULL,
  `mentes` varchar(2) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8;


ALTER TABLE `ar`
  ADD PRIMARY KEY (`id`);

ALTER TABLE `suti`
  ADD PRIMARY KEY (`id`);

ALTER TABLE `tartalom`
  ADD PRIMARY KEY (`id`);
COMMIT;