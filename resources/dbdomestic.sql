CREATE TABLE rfid (
    id CHAR(36) PRIMARY KEY,
    uuid_card VARCHAR(20),
    created_at DATETIME
) ENGINE=InnoDB;

CREATE TABLE user (
    id CHAR(36) PRIMARY KEY,
    name VARCHAR(150),
    created_at DATETIME,
    rfid_id CHAR(36) UNIQUE,
    FOREIGN KEY (rfid_id) REFERENCES rfid(id)
) ENGINE=InnoDB;
