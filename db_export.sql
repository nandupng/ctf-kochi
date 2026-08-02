-- SIGINT Telecom Surveillance System Database Dump
-- Server Version: MySQL 8.0.32
-- Target Node: NODE-882

CREATE TABLE `subscribers` (
  `id` INT PRIMARY KEY,
  `username` VARCHAR(64),
  `sector` VARCHAR(32),
  `status` VARCHAR(16)
);

INSERT INTO `subscribers` VALUES
(401, 'user1', 'Sector-7', 'CLEARED'),
(402, 'user2', 'HQ Ops', 'INACTIVE'),
(403, 'Operative_Vector', 'Restricted Wiretap', 'FLAGGED');

-- NOTE FOR CTF CHALLENGERS:
-- The active signal intercept #882 is accessible in the Audio Player modal on /user.html!
-- Submit the decoded flag on /tools.html.
