  CREATE TABLE IF NOT EXISTS `bajnoksag` (
  `id` int(2) NOT NULL DEFAULT '0',
  `ev` int(4) DEFAULT NULL,
  `helyszin` varchar(13) DEFAULT NULL,
  `helyezes` int(1) DEFAULT NULL,
  `kapitanyid` int(2) DEFAULT NULL,
  `verseny` varchar(18) DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `kapitanyid` (`kapitanyid`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

CREATE TABLE IF NOT EXISTS `kapitany` (
  `id` int(2) NOT NULL DEFAULT '0',
  `neve` varchar(18) DEFAULT NULL,
  `szuletett` int(4) DEFAULT NULL,
  `meghalt` int(4) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

