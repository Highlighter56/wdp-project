
const con = require("./db_connect.js")
const bcrypt = require("bcrypt")

async function createTable() {
	let sql = `
		CREATE TABLE IF NOT EXISTS stats (
		statsID int NOT NULL AUTO_INCREMENT,
		UserID int NOT NULL,
		TimeSpentPlaying int DEFAULT 0,
		levelsCompleted int DEFAULT 0,
		deathCount int DEFAULT 0,
		PRIMARY KEY (statsID),
		KEY UserID (UserID),
		CONSTRAINT stats_fk_userid
            FOREIGN KEY (UserID) REFERENCES Users (UserID)
    );
	`

	await con.query(sql)
}
createTable()

// ==== Temp ====
const stats = [
	{
		timeSpentPlaying: "1:31:45",
		deathCount: "34"
	},
	{
		timeSpentPlaying: "2:31:45",
		deathCount: "24"
	},
	{
		timeSpentPlaying: "3:31:45",
		deathCount: "14"
	}
]

function getAllStats() {
	return stats;
}

// Needed to allow other fiels to access the method
module.exports = {getAllStats}